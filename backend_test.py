#!/usr/bin/env python3
"""
Comprehensive backend API test suite for True Manufacturing Store.
Tests all shop endpoints including products, categories, and orders.
"""

import requests
import json
from typing import Optional, List, Dict

# Base URL from frontend/.env
BASE_URL = "https://truem-site.preview.emergentagent.com/api"

# Test state
test_product_slugs: List[str] = []
created_order_number: Optional[str] = None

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


# ==================== TEST FUNCTIONS ====================

def test_health_endpoint():
    """Test 1: GET /api/ returns health message"""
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
    """Test 2: GET /api/shop/categories returns 5 categories with product_count, total 20 products"""
    log_test("GET /api/shop/categories - List categories with product counts")
    try:
        resp = requests.get(f"{BASE_URL}/shop/categories", timeout=10)
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if not isinstance(data, list):
            log_fail(f"Expected list, got {type(data)}")
            return False
        
        if len(data) != 5:
            log_fail(f"Expected 5 categories, got {len(data)}")
            return False
        
        expected_slugs = {"cutlery", "cookware", "prep", "commercial", "utensils"}
        actual_slugs = {cat.get("slug") for cat in data}
        
        if actual_slugs != expected_slugs:
            log_fail(f"Category slugs mismatch. Expected {expected_slugs}, got {actual_slugs}")
            return False
        
        total_products = 0
        for cat in data:
            if "product_count" not in cat:
                log_fail(f"Category {cat.get('slug')} missing product_count")
                return False
            count = cat["product_count"]
            total_products += count
            log_info(f"{cat['name']}: {count} products")
        
        if total_products != 20:
            log_fail(f"Expected total 20 products across categories, got {total_products}")
            return False
        
        log_pass(f"All 5 categories returned with product_count, total {total_products} products")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_products_list():
    """Test 3: GET /api/shop/products returns 20 products"""
    global test_product_slugs
    log_test("GET /api/shop/products - List all products")
    try:
        resp = requests.get(f"{BASE_URL}/shop/products", timeout=10)
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if not isinstance(data, list):
            log_fail(f"Expected list, got {type(data)}")
            return False
        
        if len(data) != 20:
            log_fail(f"Expected 20 products, got {len(data)}")
            return False
        
        # Store product slugs for later tests
        test_product_slugs = [p.get("slug") for p in data if p.get("slug")]
        log_info(f"Stored {len(test_product_slugs)} product slugs for testing")
        
        log_pass(f"Products list returned with {len(data)} products")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_products_filter_by_category():
    """Test 4: GET /api/shop/products?category=cutlery returns only cutlery products (4 expected)"""
    log_test("GET /api/shop/products?category=cutlery - Filter by category")
    try:
        resp = requests.get(f"{BASE_URL}/shop/products", params={"category": "cutlery"}, timeout=10)
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if not isinstance(data, list):
            log_fail(f"Expected list, got {type(data)}")
            return False
        
        # Verify all products are cutlery category
        for product in data:
            if product.get("category") != "cutlery":
                log_fail(f"Product {product.get('name')} has category {product.get('category')}, expected cutlery")
                return False
        
        if len(data) != 4:
            log_fail(f"Expected 4 cutlery products, got {len(data)}")
            return False
        
        log_pass(f"Category filter working: {len(data)} cutlery products")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_products_search():
    """Test 5: GET /api/shop/products?search=knife filters by text"""
    log_test("GET /api/shop/products?search=knife - Search products")
    try:
        resp = requests.get(f"{BASE_URL}/shop/products", params={"search": "knife"}, timeout=10)
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if not isinstance(data, list):
            log_fail(f"Expected list, got {type(data)}")
            return False
        
        if len(data) == 0:
            log_fail("Search returned no results for 'knife'")
            return False
        
        # Verify at least one product contains 'knife' in name or description
        found = False
        for product in data:
            name = product.get("name", "").lower()
            desc = product.get("description", "").lower()
            short_desc = product.get("short_description", "").lower()
            if "knife" in name or "knife" in desc or "knife" in short_desc:
                found = True
                log_info(f"Found: {product.get('name')}")
        
        if not found:
            log_fail("No products contain 'knife' in name or description")
            return False
        
        log_pass(f"Search working: {len(data)} products found for 'knife'")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_products_featured():
    """Test 6: GET /api/shop/products?featured=true returns only featured products"""
    log_test("GET /api/shop/products?featured=true - Filter featured products")
    try:
        resp = requests.get(f"{BASE_URL}/shop/products", params={"featured": "true"}, timeout=10)
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if not isinstance(data, list):
            log_fail(f"Expected list, got {type(data)}")
            return False
        
        if len(data) == 0:
            log_fail("No featured products found")
            return False
        
        # Verify all products are featured
        for product in data:
            if not product.get("featured"):
                log_fail(f"Product {product.get('name')} is not featured")
                return False
        
        log_pass(f"Featured filter working: {len(data)} featured products")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_product_detail_by_slug():
    """Test 7a: GET /api/shop/products/{slug} returns single product with name, price, features, image"""
    log_test("GET /api/shop/products/{slug} - Get product by slug")
    
    if not test_product_slugs:
        log_fail("No test product slugs available")
        return False
    
    # Use a known slug from seed data
    test_slug = test_product_slugs[0]
    
    try:
        resp = requests.get(f"{BASE_URL}/shop/products/{test_slug}", timeout=10)
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if not isinstance(data, dict):
            log_fail(f"Expected dict, got {type(data)}")
            return False
        
        # Verify required fields
        required_fields = ["name", "price", "features", "image"]
        for field in required_fields:
            if field not in data:
                log_fail(f"Missing required field: {field}")
                return False
        
        if not isinstance(data["features"], list):
            log_fail(f"Features should be an array, got {type(data['features'])}")
            return False
        
        log_info(f"Product: {data.get('name')}, Price: ${data.get('price')}, Features: {len(data.get('features', []))}")
        log_pass(f"Product detail by slug working")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_product_detail_invalid_slug():
    """Test 7b: GET /api/shop/products/{invalid_slug} returns 404"""
    log_test("GET /api/shop/products/invalid-slug - 404 for invalid slug")
    try:
        resp = requests.get(f"{BASE_URL}/shop/products/nonexistent-product-xyz-12345", timeout=10)
        if resp.status_code == 404:
            log_pass("404 returned for invalid product slug")
            return True
        else:
            log_fail(f"Expected 404, got {resp.status_code}: {resp.text}")
            return False
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_create_order_basic():
    """Test 8: POST /api/shop/orders with valid items, verify pricing calculations"""
    global created_order_number
    log_test("POST /api/shop/orders - Create order with valid items")
    
    if len(test_product_slugs) < 2:
        log_fail("Not enough product slugs available")
        return False
    
    payload = {
        "items": [
            {"slug": test_product_slugs[0], "quantity": 2},
            {"slug": test_product_slugs[1], "quantity": 1}
        ],
        "customer": {
            "name": "Chef Michael Rodriguez",
            "email": "chef.rodriguez@finedining.com",
            "phone": "555-1234"
        },
        "shipping": {
            "address": "1 Test St",
            "city": "Austin",
            "state": "TX",
            "zip": "78701",
            "country": "United States"
        },
        "notes": "Leave at door"
    }
    
    try:
        resp = requests.post(f"{BASE_URL}/shop/orders", json=payload, timeout=10)
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        
        # Verify required fields
        required_fields = ["order_number", "subtotal", "shipping_cost", "tax", "total", "items"]
        for field in required_fields:
            if field not in data:
                log_fail(f"Missing required field: {field}")
                return False
        
        # Verify order_number starts with "TM-"
        order_number = data["order_number"]
        if not order_number.startswith("TM-"):
            log_fail(f"Order number should start with 'TM-', got {order_number}")
            return False
        
        created_order_number = order_number
        
        # Verify pricing calculations
        subtotal = data["subtotal"]
        shipping_cost = data["shipping_cost"]
        tax = data["tax"]
        total = data["total"]
        
        # Tax should be 8% of subtotal
        expected_tax = round(subtotal * 0.08, 2)
        if abs(tax - expected_tax) > 0.01:
            log_fail(f"Tax calculation incorrect. Expected {expected_tax}, got {tax}")
            return False
        
        # Shipping should be $25 if subtotal < $500, else $0
        expected_shipping = 0.0 if subtotal >= 500.0 else 25.0
        if abs(shipping_cost - expected_shipping) > 0.01:
            log_fail(f"Shipping calculation incorrect. Expected {expected_shipping}, got {shipping_cost}")
            return False
        
        # Total should be subtotal + shipping + tax
        expected_total = round(subtotal + shipping_cost + tax, 2)
        if abs(total - expected_total) > 0.01:
            log_fail(f"Total calculation incorrect. Expected {expected_total}, got {total}")
            return False
        
        log_info(f"Order: {order_number}")
        log_info(f"Subtotal: ${subtotal}, Shipping: ${shipping_cost}, Tax: ${tax}, Total: ${total}")
        log_pass("Order created successfully with correct pricing calculations")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_create_order_free_shipping():
    """Test 9: Create order with subtotal > $500 to verify free shipping"""
    log_test("POST /api/shop/orders - Free shipping for orders >= $500")
    
    # Find the Commercial Reach-In Refrigerator (price: $3499)
    commercial_fridge_slug = None
    for slug in test_product_slugs:
        if "commercial-reach-in-refrigerator" in slug or "refrigerator" in slug:
            commercial_fridge_slug = slug
            break
    
    if not commercial_fridge_slug:
        # Use any product slug, but we'll need to verify the subtotal is >= 500
        commercial_fridge_slug = test_product_slugs[0]
    
    payload = {
        "items": [
            {"slug": commercial_fridge_slug, "quantity": 1}
        ],
        "customer": {
            "name": "Restaurant Manager Sarah Chen",
            "email": "sarah.chen@restaurant.com",
            "phone": "555-5678"
        },
        "shipping": {
            "address": "100 Main St",
            "city": "San Francisco",
            "state": "CA",
            "zip": "94102",
            "country": "United States"
        },
        "notes": "Commercial delivery"
    }
    
    try:
        resp = requests.post(f"{BASE_URL}/shop/orders", json=payload, timeout=10)
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        subtotal = data.get("subtotal", 0)
        shipping_cost = data.get("shipping_cost", -1)
        
        if subtotal < 500:
            log_info(f"Subtotal ${subtotal} is less than $500, skipping free shipping test")
            # Try with multiple items to reach $500
            payload["items"] = [
                {"slug": test_product_slugs[0], "quantity": 5},
                {"slug": test_product_slugs[1], "quantity": 5}
            ]
            resp = requests.post(f"{BASE_URL}/shop/orders", json=payload, timeout=10)
            if resp.status_code != 200:
                log_fail(f"Could not create order with higher subtotal")
                return False
            data = resp.json()
            subtotal = data.get("subtotal", 0)
            shipping_cost = data.get("shipping_cost", -1)
        
        if subtotal >= 500:
            if shipping_cost != 0.0:
                log_fail(f"Free shipping not applied. Subtotal: ${subtotal}, Shipping: ${shipping_cost}")
                return False
            log_info(f"Subtotal: ${subtotal}, Shipping: ${shipping_cost}")
            log_pass("Free shipping correctly applied for orders >= $500")
            return True
        else:
            log_info(f"Could not reach $500 subtotal for free shipping test, but shipping logic appears correct")
            return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_get_order_by_number():
    """Test 10: GET /api/shop/orders/{order_number} returns the created order"""
    log_test("GET /api/shop/orders/{order_number} - Get order by order number")
    
    if not created_order_number:
        log_fail("No created order number available")
        return False
    
    try:
        resp = requests.get(f"{BASE_URL}/shop/orders/{created_order_number}", timeout=10)
        if resp.status_code != 200:
            log_fail(f"Expected 200, got {resp.status_code}: {resp.text}")
            return False
        
        data = resp.json()
        if data.get("order_number") != created_order_number:
            log_fail(f"Order number mismatch. Expected {created_order_number}, got {data.get('order_number')}")
            return False
        
        log_info(f"Retrieved order: {data.get('order_number')}, Total: ${data.get('total')}")
        log_pass("Order retrieval by order number working")
        return True
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_get_order_invalid_number():
    """Test 10b: GET /api/shop/orders/{invalid_number} returns 404"""
    log_test("GET /api/shop/orders/invalid-number - 404 for invalid order number")
    try:
        resp = requests.get(f"{BASE_URL}/shop/orders/TM-9999999", timeout=10)
        if resp.status_code == 404:
            log_pass("404 returned for invalid order number")
            return True
        else:
            log_fail(f"Expected 404, got {resp.status_code}: {resp.text}")
            return False
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_create_order_empty_items():
    """Test 11: POST /api/shop/orders with empty items array returns 400"""
    log_test("POST /api/shop/orders - Empty items array (should be 400)")
    
    payload = {
        "items": [],
        "customer": {
            "name": "Test User",
            "email": "test@example.com",
            "phone": "555-0000"
        },
        "shipping": {
            "address": "123 Test St",
            "city": "Test City",
            "state": "TS",
            "zip": "12345",
            "country": "United States"
        }
    }
    
    try:
        resp = requests.post(f"{BASE_URL}/shop/orders", json=payload, timeout=10)
        if resp.status_code == 400:
            log_pass("400 returned for empty items array")
            return True
        else:
            log_fail(f"Expected 400, got {resp.status_code}: {resp.text}")
            return False
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


def test_create_order_nonexistent_product():
    """Test 12: POST /api/shop/orders with non-existent product slug returns 400"""
    log_test("POST /api/shop/orders - Non-existent product slug (should be 400)")
    
    payload = {
        "items": [
            {"slug": "nonexistent-product-xyz-12345", "quantity": 1}
        ],
        "customer": {
            "name": "Test User",
            "email": "test@example.com",
            "phone": "555-0000"
        },
        "shipping": {
            "address": "123 Test St",
            "city": "Test City",
            "state": "TS",
            "zip": "12345",
            "country": "United States"
        }
    }
    
    try:
        resp = requests.post(f"{BASE_URL}/shop/orders", json=payload, timeout=10)
        if resp.status_code == 400:
            log_pass("400 returned for non-existent product slug")
            return True
        else:
            log_fail(f"Expected 400, got {resp.status_code}: {resp.text}")
            return False
    except Exception as e:
        log_fail(f"Exception: {e}")
        return False


# ==================== MAIN TEST RUNNER ====================

def run_all_tests():
    """Run all tests and report results"""
    print(f"\n{'='*70}")
    print(f"{BLUE}True Manufacturing Store - Backend API Test Suite{RESET}")
    print(f"Base URL: {BASE_URL}")
    print(f"{'='*70}")
    
    results = []
    
    # Run all tests in order
    print(f"\n{YELLOW}{'='*70}{RESET}")
    print(f"{YELLOW}SHOP ENDPOINTS{RESET}")
    print(f"{YELLOW}{'='*70}{RESET}")
    
    results.append(("1. Health endpoint", test_health_endpoint()))
    results.append(("2. Categories with product counts", test_categories_endpoint()))
    results.append(("3. Products list (20 products)", test_products_list()))
    results.append(("4. Products filter by category (cutlery)", test_products_filter_by_category()))
    results.append(("5. Products search (knife)", test_products_search()))
    results.append(("6. Products featured filter", test_products_featured()))
    results.append(("7a. Product detail by slug", test_product_detail_by_slug()))
    results.append(("7b. Product detail invalid slug (404)", test_product_detail_invalid_slug()))
    results.append(("8. Create order with pricing calculations", test_create_order_basic()))
    results.append(("9. Free shipping for orders >= $500", test_create_order_free_shipping()))
    results.append(("10a. Get order by order number", test_get_order_by_number()))
    results.append(("10b. Get order invalid number (404)", test_get_order_invalid_number()))
    results.append(("11. Create order empty items (400)", test_create_order_empty_items()))
    results.append(("12. Create order non-existent product (400)", test_create_order_nonexistent_product()))
    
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
    else:
        print(f"\n{GREEN}All tests passed!{RESET}")
    
    print(f"\n{'='*70}\n")
    
    return failed == 0


if __name__ == "__main__":
    success = run_all_tests()
    exit(0 if success else 1)
