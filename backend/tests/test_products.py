def test_create_product(client):
    response = client.post(
        "/products/",
        json={
            "name": "Test Keyboard",
            "sku": "KB-TEST-001",
            "description": "Mechanical keyboard",
            "price": 1499.00,
            "stock_quantity": 25,
        },
    )

    assert response.status_code == 201

    data = response.json()

    assert data["id"] == 1
    assert data["name"] == "Test Keyboard"
    assert data["sku"] == "KB-TEST-001"
    assert float(data["price"]) == 1499.00
    assert data["stock_quantity"] == 25
    assert data["is_active"] is True
def test_get_product(client):
    create_response = client.post(
        "/products/",
        json={
            "name": "Test Monitor",
            "sku": "MON-001",
            "price": 12000.00,
            "stock_quantity": 10,
        },
    )

    product_id = create_response.json()["id"]

    response = client.get(f"/products/{product_id}")

    assert response.status_code == 200
    assert response.json()["name"] == "Test Monitor"


def test_get_all_products(client):
    client.post(
        "/products/",
        json={
            "name": "Test Mouse",
            "sku": "MOUSE-001",
            "price": 799.00,
            "stock_quantity": 20,
        },
    )

    response = client.get("/products/")

    assert response.status_code == 200
    assert len(response.json()) == 1
    assert response.json()[0]["sku"] == "MOUSE-001"

def test_update_product(client):
    create_response = client.post(
        "/products/",
        json={
            "name": "Test Headphones",
            "sku": "HP-001",
            "price": 2000.00,
            "stock_quantity": 15,
        },
    )

    product_id = create_response.json()["id"]

    response = client.put(
        f"/products/{product_id}",
        json={
            "price": 1800.00,
            "stock_quantity": 10,
        },
    )

    assert response.status_code == 200
    assert float(response.json()["price"]) == 1800.00
    assert response.json()["stock_quantity"] == 10
    assert response.json()["name"] == "Test Headphones"

def test_delete_product(client):
    create_response = client.post(
        "/products/",
        json={
            "name": "Test Webcam",
            "sku": "CAM-001",
            "price": 2500.00,
            "stock_quantity": 8,
        },
    )

    product_id = create_response.json()["id"]

    delete_response = client.delete(f"/products/{product_id}")

    assert delete_response.status_code == 204

    get_response = client.get(f"/products/{product_id}")

    assert get_response.status_code == 404


def test_get_nonexistent_product(client):
    response = client.get("/products/9999")

    assert response.status_code == 404
