from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from app.core.database import get_db
from app.models.models import Order, OrderItem, Product, OrderStatus
from app.routes.auth import get_current_user
from pydantic import BaseModel
from datetime import datetime
import uuid

router = APIRouter()


class OrderItemCreate(BaseModel):
    product_id: int
    quantity: float
    unit_price: float


class OrderCreate(BaseModel):
    customer_id: int
    notes: Optional[str] = None
    items: List[OrderItemCreate]


@router.get("/")
def list_orders(
    status: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    query = db.query(Order)
    if status:
        query = query.filter(Order.status == status)
    return query.order_by(Order.created_at.desc()).all()


@router.post("/")
def create_order(order: OrderCreate, db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    order_number = f"ORD-{datetime.utcnow().strftime('%Y%m%d')}-{str(uuid.uuid4())[:6].upper()}"
    total = sum(item.quantity * item.unit_price for item in order.items)

    db_order = Order(
        order_number=order_number,
        customer_id=order.customer_id,
        created_by=current_user.id,
        total_amount=total,
        notes=order.notes
    )
    db.add(db_order)
    db.flush()

    for item in order.items:
        product = db.query(Product).filter(Product.id == item.product_id).first()
        if not product:
            raise HTTPException(status_code=404, detail=f"Product {item.product_id} not found")
        if product.stock_quantity < item.quantity:
            raise HTTPException(status_code=400, detail=f"Insufficient stock for {product.name}")
        db.add(OrderItem(order_id=db_order.id, **item.model_dump()))

    db.commit()
    db.refresh(db_order)
    return db_order


@router.get("/{order_id}")
def get_order(order_id: int, db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return order


@router.patch("/{order_id}/status")
def update_order_status(
    order_id: int,
    status: OrderStatus,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    if status == OrderStatus.delivered:
        for item in order.items:
            item.product.stock_quantity -= item.quantity

    order.status = status
    db.commit()
    db.refresh(order)
    return order
