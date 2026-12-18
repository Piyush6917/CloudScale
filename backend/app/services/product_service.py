from sqlalchemy.orm import Session

from app.repositories.product_repository import ProductRepository
from app.schemas.product import ProductCreate, ProductUpdate
from app.models.product import Product


class ProductService:

    @staticmethod
    def create_product(db: Session, product_data: ProductCreate) -> Product:
        existing_product = ProductRepository.get_by_sku(db, product_data.sku)

        if existing_product:
            raise ValueError(f"Product with SKU '{product_data.sku}' already exists")

        return ProductRepository.create(db, product_data)

    @staticmethod
    def get_product(db: Session, product_id: int) -> Product:
        product = ProductRepository.get_by_id(db, product_id)

        if product is None:
            raise LookupError(f"Product with ID {product_id} not found")

        return product

    @staticmethod
    def get_products(
        db: Session,
        skip: int = 0,
        limit: int = 20,
        active_only: bool = False,
    ) -> list[Product]:
        return ProductRepository.get_all(db, skip, limit, active_only)

    @staticmethod
    def update_product(
        db: Session,
        product_id: int,
        product_data: ProductUpdate,
    ) -> Product:
        product = ProductService.get_product(db, product_id)

        update_data = product_data.model_dump(exclude_unset=True)

        new_sku = update_data.get("sku")
        if new_sku and new_sku != product.sku:
            existing_product = ProductRepository.get_by_sku(db, new_sku)
            if existing_product:
                raise ValueError(f"Product with SKU '{new_sku}' already exists")

        return ProductRepository.update(db, product, product_data)

    @staticmethod
    def delete_product(db: Session, product_id: int) -> None:
        product = ProductService.get_product(db, product_id)
        ProductRepository.delete(db, product)
