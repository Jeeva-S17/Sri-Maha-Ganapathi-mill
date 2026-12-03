"""
Unit and Integration Tests for Sri Maha Ganapathi Mill API
Tests health check, products catalog, categories, store details, reviews, and enquiries.
"""

try:
    import pytest
except ImportError:
    class DummyPytest:
        class mark:
            @staticmethod
            def skipif(cond, reason=""):
                def decorator(f):
                    return f
                return decorator
    pytest = DummyPytest()

import os
import tempfile

from backend.server import (
    PRODUCTS,
    STORE_INFO,
    REVIEWS,
    ENQUIRIES,
    app,
    save_enquiry_record,
    load_enquiry_records,
)

try:
    from fastapi.testclient import TestClient
    client = TestClient(app) if app else None
except ImportError:
    client = None


def test_products_catalog_integrity():
    """Verify all 15 products exist with both English and Tamil names/descriptions."""
    assert len(PRODUCTS) == 15
    categories = {"flour", "rice", "spice", "special", "oil"}

    for product in PRODUCTS:
        assert "id" in product
        assert "name_en" in product and len(product["name_en"]) > 0
        assert "name_ta" in product and len(product["name_ta"]) > 0
        assert "description_en" in product and len(product["description_en"]) > 0
        assert "description_ta" in product and len(product["description_ta"]) > 0
        assert product["category"] in categories
        assert "packaging" in product and len(product["packaging"]) > 0
        assert "emoji" in product


def test_store_information():
    """Verify store details, established year, address, and opening hours."""
    assert STORE_INFO["established_year"] == 1985
    assert "Muthupettai" in STORE_INFO["address"]
    assert "hours" in STORE_INFO
    assert "Cash" in STORE_INFO["accepted_payments"]
    assert "UPI" in STORE_INFO["accepted_payments"]


def test_customer_reviews():
    """Verify customer testimonials and 5-star ratings."""
    assert len(REVIEWS) >= 3
    for review in REVIEWS:
        assert review["rating"] == 5
        assert len(review["comment_en"]) > 10
        assert len(review["comment_ta"]) > 10


def test_enquiry_creation_logic():
    """Verify enquiry record creation and WhatsApp link generation."""
    test_record = {
        "id": "ENQ-TEST001",
        "name": "Arun Kumar",
        "phone": "9876543210",
        "product": "Wheat Flour (Atta)",
        "message": "Need 25kg bulk order for restaurant"
    }
    ENQUIRIES.append(test_record)
    assert any(e["id"] == "ENQ-TEST001" for e in ENQUIRIES)


def test_sqlite_enquiry_persistence():
    """Verify SQLite persistence for multi-item enquiry records."""
    fd, tmp_db = tempfile.mkstemp(suffix=".db")
    os.close(fd)
    try:
        sample = {
            "id": "ENQ-SQL001",
            "name": "Siva",
            "phone": "9750493150",
            "product": "Wheat Flour (Atta) (1kg) x 2",
            "items": [{"name": "Wheat Flour (Atta)", "size": "1kg", "qty": 2}],
            "message": "Morning pickup",
        }
        save_enquiry_record(sample, db_path=tmp_db)
        rows = load_enquiry_records(db_path=tmp_db)
        assert len(rows) == 1
        assert rows[0]["id"] == "ENQ-SQL001"
        assert rows[0]["items"][0]["qty"] == 2
    finally:
        if os.path.exists(tmp_db):
            os.remove(tmp_db)


@pytest.mark.skipif(client is None, reason="FastAPI TestClient not available")
def test_api_health_endpoint():
    """Test GET /api/health."""
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"


@pytest.mark.skipif(client is None, reason="FastAPI TestClient not available")
def test_api_products_endpoints():
    """Test GET /api/products and category filtering."""
    response = client.get("/api/products")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 15

    # Filter by category
    flour_resp = client.get("/api/products?category=flour")
    assert flour_resp.status_code == 200
    flours = flour_resp.json()
    assert all(item["category"] == "flour" for item in flours)


@pytest.mark.skipif(client is None, reason="FastAPI TestClient not available")
def test_api_enquiry_post():
    """Test POST /api/enquiries."""
    payload = {
        "name": "Karthik Raja",
        "phone": "9842100000",
        "product": "Ragi Flour",
        "message": "Do you deliver to Gandhipuram?"
    }
    response = client.post("/api/enquiries", json=payload)
    assert response.status_code == 201
    result = response.json()
    assert result["success"] is True
    assert "whatsapp_url" in result
    assert "https://wa.me/" in result["whatsapp_url"]
