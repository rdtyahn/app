import os
import re
import uuid
import logging
from datetime import datetime
from pathlib import Path
from typing import List, Optional

from fastapi import FastAPI, APIRouter, Depends, HTTPException
from fastapi.security import OAuth2PasswordRequestForm
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, EmailStr

from auth import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_admin,
)
from seed_data import CATEGORIES, CATEGORY_SLUGS, SEED_PRODUCTS

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

mongo_url = os.environ["MONGO_URL"]
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ["DB_NAME"]]

app = FastAPI(title="Apex Trading & Supply API")
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


# ----------------------- Models -----------------------
class Spec(BaseModel):
    label: str
    value: str


class ProductBase(BaseModel):
    title: str
    category: str
    sku: Optional[str] = ""
    short_description: Optional[str] = ""
    description: Optional[str] = ""
    specs: List[Spec] = []
    stock_status: str = "in_stock"  # in_stock | out_of_stock | made_to_order
    featured: bool = False
    images: List[str] = []


class ProductCreate(ProductBase):
    pass


class Product(ProductBase):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    slug: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


class QuoteRequestCreate(BaseModel):
    product_id: Optional[str] = None
    product_title: Optional[str] = None
    name: str
    company: Optional[str] = ""
    email: EmailStr
    phone: Optional[str] = ""
    quantity: Optional[str] = ""
    message: Optional[str] = ""


class QuoteRequest(QuoteRequestCreate):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    status: str = "new"
    created_at: datetime = Field(default_factory=datetime.utcnow)


class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = ""
    company: Optional[str] = ""
    subject: Optional[str] = ""
    message: str


class ContactInquiry(ContactCreate):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=datetime.utcnow)


class LoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


# ----------------------- Helpers -----------------------
def slugify(text: str) -> str:
    base = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return f"{base}-{uuid.uuid4().hex[:6]}"


def clean(doc: dict) -> dict:
    doc.pop("_id", None)
    return doc


# ----------------------- Public: Categories -----------------------
@api_router.get("/")
async def root():
    return {"message": "Apex Trading & Supply API"}


@api_router.get("/categories")
async def get_categories():
    result = []
    for cat in CATEGORIES:
        count = await db.products.count_documents({"category": cat["slug"]})
        result.append({**cat, "product_count": count})
    return result


# ----------------------- Public: Products -----------------------
@api_router.get("/products", response_model=List[Product])
async def list_products(
    category: Optional[str] = None,
    search: Optional[str] = None,
    featured: Optional[bool] = None,
):
    query: dict = {}
    if category:
        query["category"] = category
    if featured is not None:
        query["featured"] = featured
    if search:
        query["$or"] = [
            {"title": {"$regex": search, "$options": "i"}},
            {"short_description": {"$regex": search, "$options": "i"}},
            {"description": {"$regex": search, "$options": "i"}},
            {"sku": {"$regex": search, "$options": "i"}},
        ]
    docs = await db.products.find(query).sort("created_at", -1).to_list(1000)
    return [Product(**clean(d)) for d in docs]


@api_router.get("/products/{slug}", response_model=Product)
async def get_product(slug: str):
    doc = await db.products.find_one({"slug": slug})
    if not doc:
        doc = await db.products.find_one({"id": slug})
    if not doc:
        raise HTTPException(status_code=404, detail="Product not found")
    return Product(**clean(doc))


# ----------------------- Public: Quote & Contact -----------------------
@api_router.post("/quotes", response_model=QuoteRequest)
async def create_quote(payload: QuoteRequestCreate):
    quote = QuoteRequest(**payload.dict())
    await db.quotes.insert_one(quote.dict())
    return quote


@api_router.post("/contact", response_model=ContactInquiry)
async def create_contact(payload: ContactCreate):
    inquiry = ContactInquiry(**payload.dict())
    await db.contacts.insert_one(inquiry.dict())
    return inquiry


# ----------------------- Admin: Auth -----------------------
@api_router.post("/admin/login", response_model=LoginResponse)
async def admin_login(form_data: OAuth2PasswordRequestForm = Depends()):
    admin = await db.admins.find_one({"username": form_data.username})
    if not admin or not verify_password(form_data.password, admin["password"]):
        raise HTTPException(status_code=401, detail="Invalid username or password")
    token = create_access_token({"sub": form_data.username})
    return LoginResponse(access_token=token)


@api_router.get("/admin/me")
async def admin_me(admin: str = Depends(get_current_admin)):
    return {"username": admin}


# ----------------------- Admin: Products CRUD -----------------------
@api_router.post("/admin/products", response_model=Product)
async def create_product(payload: ProductCreate, admin: str = Depends(get_current_admin)):
    if payload.category not in CATEGORY_SLUGS:
        raise HTTPException(status_code=400, detail="Invalid category")
    product = Product(slug=slugify(payload.title), **payload.dict())
    await db.products.insert_one(product.dict())
    return product


@api_router.put("/admin/products/{product_id}", response_model=Product)
async def update_product(
    product_id: str, payload: ProductCreate, admin: str = Depends(get_current_admin)
):
    existing = await db.products.find_one({"id": product_id})
    if not existing:
        raise HTTPException(status_code=404, detail="Product not found")
    if payload.category not in CATEGORY_SLUGS:
        raise HTTPException(status_code=400, detail="Invalid category")
    update = payload.dict()
    update["updated_at"] = datetime.utcnow()
    await db.products.update_one({"id": product_id}, {"$set": update})
    doc = await db.products.find_one({"id": product_id})
    return Product(**clean(doc))


@api_router.delete("/admin/products/{product_id}")
async def delete_product(product_id: str, admin: str = Depends(get_current_admin)):
    result = await db.products.delete_one({"id": product_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Product not found")
    return {"success": True}


@api_router.get("/admin/products", response_model=List[Product])
async def admin_list_products(admin: str = Depends(get_current_admin)):
    docs = await db.products.find().sort("created_at", -1).to_list(1000)
    return [Product(**clean(d)) for d in docs]


# ----------------------- Admin: Quotes & Contacts -----------------------
@api_router.get("/admin/quotes", response_model=List[QuoteRequest])
async def admin_list_quotes(admin: str = Depends(get_current_admin)):
    docs = await db.quotes.find().sort("created_at", -1).to_list(1000)
    return [QuoteRequest(**clean(d)) for d in docs]


@api_router.patch("/admin/quotes/{quote_id}")
async def update_quote_status(
    quote_id: str, status: str, admin: str = Depends(get_current_admin)
):
    await db.quotes.update_one({"id": quote_id}, {"$set": {"status": status}})
    return {"success": True}


@api_router.delete("/admin/quotes/{quote_id}")
async def delete_quote(quote_id: str, admin: str = Depends(get_current_admin)):
    await db.quotes.delete_one({"id": quote_id})
    return {"success": True}


@api_router.get("/admin/contacts", response_model=List[ContactInquiry])
async def admin_list_contacts(admin: str = Depends(get_current_admin)):
    docs = await db.contacts.find().sort("created_at", -1).to_list(1000)
    return [ContactInquiry(**clean(d)) for d in docs]


@api_router.delete("/admin/contacts/{contact_id}")
async def delete_contact(contact_id: str, admin: str = Depends(get_current_admin)):
    await db.contacts.delete_one({"id": contact_id})
    return {"success": True}


@api_router.get("/admin/stats")
async def admin_stats(admin: str = Depends(get_current_admin)):
    products = await db.products.count_documents({})
    quotes = await db.quotes.count_documents({})
    new_quotes = await db.quotes.count_documents({"status": "new"})
    contacts = await db.contacts.count_documents({})
    by_category = {}
    for slug in CATEGORY_SLUGS:
        by_category[slug] = await db.products.count_documents({"category": slug})
    return {
        "products": products,
        "quotes": quotes,
        "new_quotes": new_quotes,
        "contacts": contacts,
        "by_category": by_category,
    }


# ----------------------- Startup: Seed -----------------------
@app.on_event("startup")
async def seed_database():
    admin_user = os.environ.get("ADMIN_USERNAME", "admin")
    admin_pass = os.environ.get("ADMIN_PASSWORD", "admin123")
    existing_admin = await db.admins.find_one({"username": admin_user})
    if not existing_admin:
        await db.admins.insert_one(
            {"username": admin_user, "password": hash_password(admin_pass)}
        )
        logger.info("Seeded admin user")

    count = await db.products.count_documents({})
    if count == 0:
        for p in SEED_PRODUCTS:
            product = Product(slug=slugify(p["title"]), **p)
            await db.products.insert_one(product.dict())
        logger.info("Seeded %d products", len(SEED_PRODUCTS))


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
