from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func, case
from app.core.database import get_db
from app.models.models import Product, Order, OrderItem, OrderStatus
from app.routes.auth import get_current_user
from datetime import datetime, timedelta

router = APIRouter()


@router.get("/summary")
def get_summary(db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    total_products = db.query(Product).filter(Product.is_active == True).count()
    low_stock = db.query(Product).filter(
        Product.stock_quantity <= Product.min_stock_level,
        Product.is_active == True
    ).count()
    expiring_soon = db.query(Product).filter(
        Product.expiry_date <= datetime.utcnow() + timedelta(days=30),
        Product.expiry_date >= datetime.utcnow(),
        Product.is_active == True
    ).count()
    total_orders = db.query(Order).count()
    pending_orders = db.query(Order).filter(Order.status == OrderStatus.pending).count()
    revenue_result = db.query(func.sum(Order.total_amount)).filter(
        Order.status == OrderStatus.delivered
    ).scalar()
    total_revenue = revenue_result or 0

    return {
        "total_products": total_products,
        "low_stock_count": low_stock,
        "expiring_soon_count": expiring_soon,
        "total_orders": total_orders,
        "pending_orders": pending_orders,
        "total_revenue": total_revenue,
    }


@router.get("/low-stock")
def get_low_stock_products(db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    products = db.query(Product).filter(
        Product.stock_quantity <= Product.min_stock_level,
        Product.is_active == True
    ).all()
    return products


@router.get("/sales-trend")
def get_sales_trend(db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    thirty_days_ago = datetime.utcnow() - timedelta(days=30)
    result = db.query(
        func.date(Order.created_at).label("date"),
        func.sum(Order.total_amount).label("revenue"),
        func.count(Order.id).label("orders")
    ).filter(
        Order.created_at >= thirty_days_ago,
        Order.status != OrderStatus.cancelled
    ).group_by(func.date(Order.created_at)).order_by(func.date(Order.created_at)).all()
    return [{"date": str(r.date), "revenue": r.revenue or 0, "orders": r.orders} for r in result]


@router.get("/top-products")
def get_top_products(db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    result = db.query(
        Product.name,
        Product.origin_country,
        func.sum(OrderItem.quantity).label("total_sold"),
        func.sum(OrderItem.quantity * OrderItem.unit_price).label("total_revenue")
    ).join(OrderItem).group_by(Product.id).order_by(
        func.sum(OrderItem.quantity * OrderItem.unit_price).desc()
    ).limit(10).all()
    return [{"name": r.name, "country": r.origin_country, "total_sold": r.total_sold, "total_revenue": r.total_revenue} for r in result]
