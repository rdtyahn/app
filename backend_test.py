#!/usr/bin/env python3
"""
Comprehensive backend API test suite for Apex Trading & Supply B2B platform.
Tests all public and protected endpoints with proper authentication.
"""

import requests
import json
from typing import Optional

# Base URL from frontend/.env
BASE_URL = "https://truem-site.preview.emergentagent.com/api"

# Admin credentials
ADMIN_USERNAME = "admin"
ADMIN_PASSWORD = "admin123"

# Test state
access_token: Optional[str] = None
created_product_id: Optional[str] = None
created_quote_id: Optional[str] = None
created_contact_id: Optional[str] = None
test_product_slug: Optional[str] = None

# Color codes for output
GREEN = "\033[92m"
RED = "\033[91m"
YELLOW = "\033[93m"
BLUE = "\033[94m"
RESET = "\033[0m"

def log_test(name: str):
    print(f"\n{BLUE}[TEST]{RESET} {name}")

def log_pass(msg: str):
    print(f"  {GREEN}✓{RESET} {msg}")

def log_fail(msg: str):
    print(f"  {RED}✗{RESET} {msg}")

def log_info(msg: str):
    print(f"  {YELLOW}ℹ{RESET} {msg}")


# ==================== PUBLIC ENDPOINTS ====================

def test_health_endpoint():
    """Test GET /api/ returns health message"""
    log_test("GET /api/ - Health check")
    try:
        resp = requests.get(f"{BASE_URL}/", timeout=10)
        if resp.status_code == 200:
            data = resp.json()
            if "message" in data:
                log_pass(f"Health endpoint working: {data['message']}")
                return True
            else:
                log_fail(f"Missing 'message' field in response: {data}")
                return False
        else:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_categories_endpoint():
    """Test GET /api/categories returns 4 categories with product_count"""
    log_test("GET /api/categories - List categories with product counts")
    try:
        resp = requests.get(f"{BASE_URL}/categories", timeout=10)
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if not isinstance(data, list):
            log_fail(f"Expected list, got {type(data)}")
            return False
        
        if len(data) != 4:
            log_fail(f"Expected 4 categories, got {len(data)}")
            return False
        
        expected_slugs = {"food-ingredient", "kitchen-supply", "construction", "trading-wholesale"}
        actual_slugs = {cat.get("slug") for cat in data}
        
        if actual_slugs != expected_slugs:
            log_fail(f"Category slugs mismatch. Expected {expected_slugs}, got {actual_slugs}")
            return False
        
        for cat in data:
            if "product_count" not in cat:
                log_fail(f"Category {cat.get('slug')} missing product_count")
                return False
            log_info(f"{cat['name']}: {cat['product_count']} products")
        
        log_pass("All 4 categories returned with product_count")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_products_list():
    """Test GET /api/products returns list of products"""
    global test_product_slug
    log_test("GET /api/products - List all products")
    try:
        resp = requests.get(f"{BASE_URL}/products", timeout=10)
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if not isinstance(data, list):
            log_fail(f"Expected list, got {type(data)}")
            return False
        
        if len(data) < 11:
            log_fail(f"Expected at least 11 seeded products, got {len(data)}")
            return False
        
        # Store a product slug for later tests
        if data:
            test_product_slug = data[0].get("slug")
            log_info(f"Stored test product slug: {test_product_slug}")
        
        log_pass(f"Products list returned with {len(data)} products")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_products_filter_by_category():
    """Test GET /api/products?category=construction filters correctly"""
    log_test("GET /api/products?category=construction - Filter by category")
    try:
        resp = requests.get(f"{BASE_URL}/products", params={"category": "construction"}, timeout=10)
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if not isinstance(data, list):
            log_fail(f"Expected list, got {type(data)}")
            return False
        
        # Verify all products are construction category
        for product in data:
            if product.get("category") != "construction":
                log_fail(f"Product {product.get('title')} has category {product.get('category')}, expected construction")
                return False
        
        log_pass(f"Category filter working: {len(data)} construction products")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_products_search():
    """Test GET /api/products?search=rice filters by text"""
    log_test("GET /api/products?search=rice - Search products")
    try:
        resp = requests.get(f"{BASE_URL}/products", params={"search": "rice"}, timeout=10)
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if not isinstance(data, list):
            log_fail(f"Expected list, got {type(data)}")
            return False
        
        if len(data) == 0:
            log_fail("Search returned no results for 'rice'")
            return False
        
        # Verify at least one product contains 'rice' in title or description
        found = False
        for product in data:
            title = product.get("title", "").lower()
            desc = product.get("description", "").lower()
            short_desc = product.get("short_description", "").lower()
            if "rice" in title or "rice" in desc or "rice" in short_desc:
                found = True
                break
        
        if not found:
            log_fail("No products contain 'rice' in title or description")
            return False
        
        log_pass(f"Search working: {len(data)} products found for 'rice'")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_products_featured():
    """Test GET /api/products?featured=true returns only featured products"""
    log_test("GET /api/products?featured=true - Filter featured products")
    try:
        resp = requests.get(f"{BASE_URL}/products", params={"featured": "true"}, timeout=10)
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if not isinstance(data, list):
            log_fail(f"Expected list, got {type(data)}")
            return False
        
        # Verify all products are featured
        for product in data:
            if not product.get("featured"):
                log_fail(f"Product {product.get('title')} is not featured")
                return False
        
        log_pass(f"Featured filter working: {len(data)} featured products")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_product_detail_by_slug():
    """Test GET /api/products/{slug} returns single product"""
    log_test(f"GET /api/products/{{slug}} - Get product by slug")
    if not test_product_slug:
        log_fail("No test product slug available")
        return False
    
    try:
        resp = requests.get(f"{BASE_URL}/products/{test_product_slug}", timeout=10)
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if not isinstance(data, dict):
            log_fail(f"Expected dict, got {type(data)}")
            return False
        
        if data.get("slug") != test_product_slug:
            log_fail(f"Slug mismatch: expected {test_product_slug}, got {data.get('slug')}")
            return False
        
        log_pass(f"Product detail by slug working: {data.get('title')}")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_product_detail_by_id():
    """Test GET /api/products/{id} returns single product"""
    log_test(f"GET /api/products/{{id}} - Get product by ID")
    
    # First get a product to get its ID
    try:
        resp = requests.get(f"{BASE_URL}/products", timeout=10)
        if resp.status_code != 200:
            log_fail("Could not fetch products list")
            return False
        
        products = resp.json()
        if not products:
            log_fail("No products available")
            return False
        
        product_id = products[0].get("id")
        if not product_id:
            log_fail("Product missing ID field")
            return False
        
        # Now fetch by ID
        resp = requests.get(f"{BASE_URL}/products/{product_id}", timeout=10)
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if data.get("id") != product_id:
            log_fail(f"ID mismatch: expected {product_id}, got {data.get('id')}")
            return False
        
        log_pass(f"Product detail by ID working: {data.get('title')}")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_product_not_found():
    """Test GET /api/products/nonexistent returns 404"""
    log_test("GET /api/products/nonexistent - 404 for missing product")
    try:
        resp = requests.get(f"{BASE_URL}/products/nonexistent-product-slug-12345", timeout=10)
        if resp.status_code == 404:
            log_pass("404 returned for nonexistent product")
            return True
        else:
            log_fail(f"Expected 404, got {resp.status_code}: {resp.text}")
            return False
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_create_quote():
    """Test POST /api/quotes creates quote request"""
    global created_quote_id
    log_test("POST /api/quotes - Create quote request")
    
    payload = {
        "name": "John Smith",
        "email": "john.smith@acmecorp.com",
        "company": "ACME Corporation",
        "phone": "+1-555-0123",
        "product_id": "test-product-id",
        "product_title": "Premium Long-Grain Basmati Rice",
        "quantity": "5 metric tons",
        "message": "Need bulk pricing for quarterly supply contract"
    }
    
    try:
        resp = requests.post(f"{BASE_URL}/quotes", json=payload, timeout=10)
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if not isinstance(data, dict):
            log_fail(f"Expected dict, got {type(data)}")
            return False
        
        if "id" not in data:
            log_fail("Response missing 'id' field")
            return False
        
        created_quote_id = data["id"]
        log_info(f"Created quote ID: {created_quote_id}")
        log_pass("Quote request created successfully")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_create_contact():
    """Test POST /api/contact creates contact inquiry"""
    global created_contact_id
    log_test("POST /api/contact - Create contact inquiry")
    
    payload = {
        "name": "Sarah Johnson",
        "email": "sarah.j@globaltrading.com",
        "company": "Global Trading Ltd",
        "phone": "+44-20-1234-5678",
        "subject": "Partnership Inquiry",
        "message": "Interested in discussing wholesale distribution partnership for European market"
    }
    
    try:
        resp = requests.post(f"{BASE_URL}/contact", json=payload, timeout=10)
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if not isinstance(data, dict):
            log_fail(f"Expected dict, got {type(data)}")
            return False
        
        if "id" not in data:
            log_fail("Response missing 'id' field")
            return False
        
        created_contact_id = data["id"]
        log_info(f"Created contact ID: {created_contact_id}")
        log_pass("Contact inquiry created successfully")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


# ==================== AUTH ENDPOINTS ====================

def test_admin_login_success():
    """Test POST /api/admin/login with correct credentials"""
    global access_token
    log_test("POST /api/admin/login - Login with correct credentials")
    
    # OAuth2 password flow requires form-encoded data
    payload = {
        "username": ADMIN_USERNAME,
        "password": ADMIN_PASSWORD
    }
    
    try:
        resp = requests.post(
            f"{BASE_URL}/admin/login",
            data=payload,  # form-encoded
            headers={"Content-Type": "application/x-www-form-urlencoded"},
            timeout=10
        )
        
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if "access_token" not in data:
            log_fail(f"Response missing 'access_token': {data}")
            return False
        
        if data.get("token_type") != "bearer":
            log_fail(f"Expected token_type 'bearer', got {data.get('token_type')}")
            return False
        
        access_token = data["access_token"]
        log_info(f"Access token: {access_token[:20]}...")
        log_pass("Admin login successful, token received")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_admin_login_wrong_password():
    """Test POST /api/admin/login with wrong password returns 401"""
    log_test("POST /api/admin/login - Login with wrong password")
    
    payload = {
        "username": ADMIN_USERNAME,
        "password": "wrongpassword123"
    }
    
    try:
        resp = requests.post(
            f"{BASE_URL}/admin/login",
            data=payload,
            headers={"Content-Type": "application/x-www-form-urlencoded"},
            timeout=10
        )
        
        if resp.status_code == 401:
            log_pass("401 returned for wrong password")
            return True
        else:
            log_fail(f"Expected 401, got {resp.status_code}: {resp.text}")
            return False
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_admin_me_with_token():
    """Test GET /api/admin/me with Bearer token"""
    log_test("GET /api/admin/me - Get admin info with token")
    
    if not access_token:
        log_fail("No access token available")
        return False
    
    try:
        resp = requests.get(
            f"{BASE_URL}/admin/me",
            headers={"Authorization": f"Bearer {access_token}"},
            timeout=10
        )
        
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if data.get("username") != ADMIN_USERNAME:
            log_fail(f"Expected username '{ADMIN_USERNAME}', got {data.get('username')}")
            return False
        
        log_pass(f"Admin info retrieved: {data['username']}")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_admin_me_without_token():
    """Test GET /api/admin/me without token returns 401"""
    log_test("GET /api/admin/me - Without token (should be 401)")
    
    try:
        resp = requests.get(f"{BASE_URL}/admin/me", timeout=10)
        
        if resp.status_code == 401:
            log_pass("401 returned when no token provided")
            return True
        else:
            log_fail(f"Expected 401, got {resp.status_code}: {resp.text}")
            return False
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


# ==================== PROTECTED ADMIN ENDPOINTS ====================

def test_admin_products_list():
    """Test GET /api/admin/products with auth"""
    log_test("GET /api/admin/products - List products (protected)")
    
    if not access_token:
        log_fail("No access token available")
        return False
    
    try:
        resp = requests.get(
            f"{BASE_URL}/admin/products",
            headers={"Authorization": f"Bearer {access_token}"},
            timeout=10
        )
        
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if not isinstance(data, list):
            log_fail(f"Expected list, got {type(data)}")
            return False
        
        log_pass(f"Admin products list: {len(data)} products")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_admin_products_list_without_token():
    """Test GET /api/admin/products without token returns 401"""
    log_test("GET /api/admin/products - Without token (should be 401)")
    
    try:
        resp = requests.get(f"{BASE_URL}/admin/products", timeout=10)
        
        if resp.status_code == 401:
            log_pass("401 returned when no token provided")
            return True
        else:
            log_fail(f"Expected 401, got {resp.status_code}: {resp.text}")
            return False
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_admin_create_product():
    """Test POST /api/admin/products creates product"""
    global created_product_id
    log_test("POST /api/admin/products - Create product")
    
    if not access_token:
        log_fail("No access token available")
        return False
    
    payload = {
        "title": "Test Commercial Freezer Unit",
        "category": "kitchen-supply",
        "sku": "TEST-FRZ-999",
        "short_description": "Heavy-duty commercial freezer for restaurants",
        "description": "Professional-grade commercial freezer with digital temperature control and stainless steel construction. Energy-efficient compressor and automatic defrost.",
        "specs": [
            {"label": "Capacity", "value": "500 liters"},
            {"label": "Temperature Range", "value": "-25°C to -18°C"},
            {"label": "Material", "value": "Stainless Steel"},
            {"label": "Power", "value": "220V / 50Hz"},
            {"label": "Warranty", "value": "3 years"}
        ],
        "stock_status": "in_stock",
        "featured": False,
        "images": ["https://images.unsplash.com/photo-1589109807644-924edf14ee09?w=900&q=80"]
    }
    
    try:
        resp = requests.post(
            f"{BASE_URL}/admin/products",
            json=payload,
            headers={"Authorization": f"Bearer {access_token}"},
            timeout=10
        )
        
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if "id" not in data or "slug" not in data:
            log_fail(f"Response missing 'id' or 'slug': {data}")
            return False
        
        created_product_id = data["id"]
        log_info(f"Created product ID: {created_product_id}")
        log_info(f"Generated slug: {data['slug']}")
        log_pass("Product created successfully")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_admin_create_product_invalid_category():
    """Test POST /api/admin/products with invalid category returns 400"""
    log_test("POST /api/admin/products - Invalid category (should be 400)")
    
    if not access_token:
        log_fail("No access token available")
        return False
    
    payload = {
        "title": "Test Product",
        "category": "invalid-category-xyz",
        "stock_status": "in_stock"
    }
    
    try:
        resp = requests.post(
            f"{BASE_URL}/admin/products",
            json=payload,
            headers={"Authorization": f"Bearer {access_token}"},
            timeout=10
        )
        
        if resp.status_code == 400:
            log_pass("400 returned for invalid category")
            return True
        else:
            log_fail(f"Expected 400, got {resp.status_code}: {resp.text}")
            return False
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_admin_update_product():
    """Test PUT /api/admin/products/{id} updates product"""
    log_test("PUT /api/admin/products/{id} - Update product")
    
    if not access_token:
        log_fail("No access token available")
        return False
    
    if not created_product_id:
        log_fail("No created product ID available")
        return False
    
    payload = {
        "title": "Test Commercial Freezer Unit - UPDATED",
        "category": "kitchen-supply",
        "sku": "TEST-FRZ-999-V2",
        "short_description": "Updated description for heavy-duty commercial freezer",
        "description": "UPDATED: Professional-grade commercial freezer with enhanced features",
        "specs": [
            {"label": "Capacity", "value": "600 liters"},  # Updated
            {"label": "Temperature Range", "value": "-30°C to -18°C"},  # Updated
            {"label": "Material", "value": "Stainless Steel"},
            {"label": "Power", "value": "220V / 50Hz"},
            {"label": "Warranty", "value": "5 years"}  # Updated
        ],
        "stock_status": "in_stock",
        "featured": True,  # Changed
        "images": ["https://images.unsplash.com/photo-1589109807644-924edf14ee09?w=900&q=80"]
    }
    
    try:
        resp = requests.put(
            f"{BASE_URL}/admin/products/{created_product_id}",
            json=payload,
            headers={"Authorization": f"Bearer {access_token}"},
            timeout=10
        )
        
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if data.get("title") != payload["title"]:
            log_fail(f"Title not updated: expected '{payload['title']}', got '{data.get('title')}'")
            return False
        
        if data.get("featured") != True:
            log_fail(f"Featured flag not updated")
            return False
        
        log_pass("Product updated successfully")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_admin_delete_product():
    """Test DELETE /api/admin/products/{id} removes product"""
    log_test("DELETE /api/admin/products/{id} - Delete product")
    
    if not access_token:
        log_fail("No access token available")
        return False
    
    if not created_product_id:
        log_fail("No created product ID available")
        return False
    
    try:
        resp = requests.delete(
            f"{BASE_URL}/admin/products/{created_product_id}",
            headers={"Authorization": f"Bearer {access_token}"},
            timeout=10
        )
        
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if not data.get("success"):
            log_fail(f"Delete did not return success: {data}")
            return False
        
        # Verify product is actually deleted
        verify_resp = requests.get(
            f"{BASE_URL}/products/{created_product_id}",
            timeout=10
        )
        
        if verify_resp.status_code != 404:
            log_fail(f"Product still exists after deletion (expected 404, got {verify_resp.status_code})")
            return False
        
        log_pass("Product deleted successfully")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_admin_quotes_list():
    """Test GET /api/admin/quotes includes created quote"""
    log_test("GET /api/admin/quotes - List quotes (protected)")
    
    if not access_token:
        log_fail("No access token available")
        return False
    
    try:
        resp = requests.get(
            f"{BASE_URL}/admin/quotes",
            headers={"Authorization": f"Bearer {access_token}"},
            timeout=10
        )
        
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if not isinstance(data, list):
            log_fail(f"Expected list, got {type(data)}")
            return False
        
        # Check if our created quote is in the list
        if created_quote_id:
            found = any(q.get("id") == created_quote_id for q in data)
            if found:
                log_info(f"Created quote found in list")
            else:
                log_fail(f"Created quote ID {created_quote_id} not found in list")
                return False
        
        log_pass(f"Admin quotes list: {len(data)} quotes")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_admin_update_quote_status():
    """Test PATCH /api/admin/quotes/{id}?status=contacted"""
    log_test("PATCH /api/admin/quotes/{id} - Update quote status")
    
    if not access_token:
        log_fail("No access token available")
        return False
    
    if not created_quote_id:
        log_fail("No created quote ID available")
        return False
    
    try:
        resp = requests.patch(
            f"{BASE_URL}/admin/quotes/{created_quote_id}",
            params={"status": "contacted"},
            headers={"Authorization": f"Bearer {access_token}"},
            timeout=10
        )
        
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if not data.get("success"):
            log_fail(f"Update did not return success: {data}")
            return False
        
        log_pass("Quote status updated successfully")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_admin_contacts_list():
    """Test GET /api/admin/contacts includes created contact"""
    log_test("GET /api/admin/contacts - List contacts (protected)")
    
    if not access_token:
        log_fail("No access token available")
        return False
    
    try:
        resp = requests.get(
            f"{BASE_URL}/admin/contacts",
            headers={"Authorization": f"Bearer {access_token}"},
            timeout=10
        )
        
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if not isinstance(data, list):
            log_fail(f"Expected list, got {type(data)}")
            return False
        
        # Check if our created contact is in the list
        if created_contact_id:
            found = any(c.get("id") == created_contact_id for c in data)
            if found:
                log_info(f"Created contact found in list")
            else:
                log_fail(f"Created contact ID {created_contact_id} not found in list")
                return False
        
        log_pass(f"Admin contacts list: {len(data)} contacts")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_admin_stats():
    """Test GET /api/admin/stats returns statistics"""
    log_test("GET /api/admin/stats - Get admin statistics")
    
    if not access_token:
        log_fail("No access token available")
        return False
    
    try:
        resp = requests.get(
            f"{BASE_URL}/admin/stats",
            headers={"Authorization": f"Bearer {access_token}"},
            timeout=10
        )
        
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        
        required_fields = ["products", "quotes", "new_quotes", "contacts", "by_category"]
        for field in required_fields:
            if field not in data:
                log_fail(f"Missing required field: {field}")
                return False
        
        # Verify by_category has all 4 categories
        by_category = data["by_category"]
        expected_categories = ["food-ingredient", "kitchen-supply", "construction", "trading-wholesale"]
        for cat in expected_categories:
            if cat not in by_category:
                log_fail(f"Missing category in by_category: {cat}")
                return False
        
        log_info(f"Products: {data['products']}, Quotes: {data['quotes']}, New Quotes: {data['new_quotes']}, Contacts: {data['contacts']}")
        log_pass("Admin stats retrieved successfully")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


# ==================== MAIN TEST RUNNER ====================

def run_all_tests():
    """Run all tests and report results"""
    print(f"\n{'='*70}")
    print(f"{BLUE}Apex Trading & Supply - Backend API Test Suite{RESET}")
    print(f"Base URL: {BASE_URL}")
    print(f"{'='*70}")
    
    results = []
    
    # Public endpoints
    print(f"\n{YELLOW}{'='*70}{RESET}")
    print(f"{YELLOW}PUBLIC ENDPOINTS{RESET}")
    print(f"{YELLOW}{'='*70}{RESET}")
    
    results.append(("Health endpoint", test_health_endpoint()))
    results.append(("Categories endpoint", test_categories_endpoint()))
    results.append(("Products list", test_products_list()))
    results.append(("Products filter by category", test_products_filter_by_category()))
    results.append(("Products search", test_products_search()))
    results.append(("Products featured filter", test_products_featured()))
    results.append(("Product detail by slug", test_product_detail_by_slug()))
    results.append(("Product detail by ID", test_product_detail_by_id()))
    results.append(("Product not found (404)", test_product_not_found()))
    results.append(("Create quote request", test_create_quote()))
    results.append(("Create contact inquiry", test_create_contact()))
    
    # Auth endpoints
    print(f"\n{YELLOW}{'='*70}{RESET}")
    print(f"{YELLOW}AUTHENTICATION{RESET}")
    print(f"{YELLOW}{'='*70}{RESET}")
    
    results.append(("Admin login (success)", test_admin_login_success()))
    results.append(("Admin login (wrong password)", test_admin_login_wrong_password()))
    results.append(("Admin /me with token", test_admin_me_with_token()))
    results.append(("Admin /me without token (401)", test_admin_me_without_token()))
    
    # Protected admin endpoints
    print(f"\n{YELLOW}{'='*70}{RESET}")
    print(f"{YELLOW}PROTECTED ADMIN ENDPOINTS{RESET}")
    print(f"{YELLOW}{'='*70}{RESET}")
    
    results.append(("Admin products list", test_admin_products_list()))
    results.append(("Admin products list without token (401)", test_admin_products_list_without_token()))
    results.append(("Admin create product", test_admin_create_product()))
    results.append(("Admin create product invalid category (400)", test_admin_create_product_invalid_category()))
    results.append(("Admin update product", test_admin_update_product()))
    results.append(("Admin delete product", test_admin_delete_product()))
    results.append(("Admin quotes list", test_admin_quotes_list()))
    results.append(("Admin update quote status", test_admin_update_quote_status()))
    results.append(("Admin contacts list", test_admin_contacts_list()))
    results.append(("Admin stats", test_admin_stats()))
    
    # Summary
    print(f"\n{'='*70}")
    print(f"{BLUE}TEST SUMMARY{RESET}")
    print(f"{'='*70}")
    
    passed = sum(1 for _, result in results if result)
    failed = sum(1 for _, result in results if not result)
    total = len(results)
    
    print(f"\nTotal Tests: {total}")
    print(f"{GREEN}Passed: {passed}{RESET}")
    print(f"{RED}Failed: {failed}{RESET}")
    
    if failed > 0:
        print(f"\n{RED}Failed Tests:{RESET}")
        for name, result in results:
            if not result:
                print(f"  {RED}✗{RESET} {name}")
    
    print(f"\n{'='*70}\n")
    
    return failed == 0


if __name__ == "__main__":
    success = run_all_tests()
    exit(0 if success else 1)
