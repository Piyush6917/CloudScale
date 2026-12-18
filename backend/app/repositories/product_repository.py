from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.product import Product
from app.schemas.product import ProductCreate, ProductUpdate


class ProductRepository:

    @staticmethod
    def create(db: Session, product_data: ProductCreate) -> Product:
        product = Product(**product_data.model_dump())

        db.add(product)
        db.commit()
        db.refresh(product)

        return product

    @staticmethod
    def get_by_id(db: Session, product_id: int) -> Product | None:
        return db.get(Product, product_id)

    @staticmethod
    def get_by_sku(db: Session, sku: str) -> Product | None:
        statement = select(Product).where(Product.sku == sku)
        return db.scalar(statement)

    @staticmethod
    def get_all(
        db: Session,
        skip: int = 0,
        limit: int = 20,
        active_only: bool = False,
    ) -> list[Product]:
        statement = select(Product)

        if active_only:
            statement = statement.where(Product.is_active.is_(True))

        statement = statement.order_by(Product.id).offset(skip).limit(limit)

        return list(db.scalars(statement).all())

    @staticmethod
    def update(
        db: Session,
        product: Product,
        product_data: ProductUpdate,
    ) -> Product:
        update_data = product_data.model_dump(exclude_unset=True)

        for field, value in update_data.items():
            setattr(product, field, value)

        db.commit()
        db.refresh(product)

        return product

    @staticmethod
    def delete(db: Session, product: Product) -> None:
        db.delete(product)
        db.commit()
