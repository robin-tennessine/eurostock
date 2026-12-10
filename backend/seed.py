"""
Seed script — European Food Public Co., Ltd.
Run: python seed.py
"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from dotenv import load_dotenv
load_dotenv()

from app.core.database import SessionLocal
from app.models.models import User, Supplier, Product, Customer, Order, OrderItem, UserRole, OrderStatus
from passlib.context import CryptContext
from datetime import datetime, timedelta

pwd = CryptContext(schemes=["bcrypt"])
db = SessionLocal()

def run():
    # ── Users ──────────────────────────────────────────────────────────
    users = [
        User(name="สุรินทร์ ผ่องอินทรีย์", email="surin@eurofoodth.com",
             hashed_password=pwd.hash("admin123"), role=UserRole.admin),
        User(name="วิภา นิลกระจ่าง", email="wipa@eurofoodth.com",
             hashed_password=pwd.hash("sales123"), role=UserRole.sales),
        User(name="ธนาวุฒิ ศรีสวัสดิ์", email="thanawut@eurofoodth.com",
             hashed_password=pwd.hash("sales123"), role=UserRole.sales),
    ]
    db.add_all(users)
    db.flush()

    # ── Suppliers ──────────────────────────────────────────────────────
    suppliers = [
        Supplier(name="Ferrero SpA", country="อิตาลี", contact_name="Marco Rossi",
                 contact_email="marco@ferrero.com", lead_time_days=42),
        Supplier(name="Lotus Bakeries NV", country="เบลเยียม", contact_name="Jan De Smedt",
                 contact_email="jan@lotusbakeries.com", lead_time_days=38),
        Supplier(name="Lactalis International", country="ฝรั่งเศส", contact_name="Pierre Dupont",
                 contact_email="pierre@lactalis.fr", lead_time_days=35),
        Supplier(name="Lindt & Sprüngli AG", country="สวิตเซอร์แลนด์", contact_name="Hans Müller",
                 contact_email="hans@lindt.com", lead_time_days=42),
        Supplier(name="Haribo GmbH & Co. KG", country="เยอรมนี", contact_name="Klaus Weber",
                 contact_email="klaus@haribo.com", lead_time_days=38),
        Supplier(name="Nestlé Waters Italia", country="อิตาลี", contact_name="Luca Ferrari",
                 contact_email="luca@nestle.com", lead_time_days=35),
        Supplier(name="Arla Foods", country="เดนมาร์ก", contact_name="Søren Hansen",
                 contact_email="soren@arla.com", lead_time_days=40),
        Supplier(name="ดอยช้าง คอฟฟี่ ออริจินัล จำกัด", country="ไทย", contact_name="สมชาย จันทร์ดี",
                 contact_email="somchai@doichang.co.th", lead_time_days=7),
    ]
    db.add_all(suppliers)
    db.flush()

    ferrero, lotus, lactalis, lindt, haribo, nestle, arla, doichang = suppliers

    # ── Products ───────────────────────────────────────────────────────
    products = [
        Product(name="Ferrero Rocher 24pc", sku="EU-FR-001", category="ช็อกโกแลต",
                origin_country="อิตาลี", unit="กล่อง", cost_price=198, sell_price=285,
                stock_quantity=420, min_stock_level=100,
                expiry_date=datetime(2025, 8, 15), supplier_id=ferrero.id),
        Product(name="Nutella 750g", sku="EU-IT-002", category="สเปรดทาขนมปัง",
                origin_country="อิตาลี", unit="ขวด", cost_price=210, sell_price=299,
                stock_quantity=310, min_stock_level=80,
                expiry_date=datetime(2025, 11, 20), supplier_id=ferrero.id),
        Product(name="Lotus Biscoff 300g", sku="EU-BE-003", category="บิสกิต",
                origin_country="เบลเยียม", unit="แพ็ค", cost_price=128, sell_price=189,
                stock_quantity=650, min_stock_level=150,
                expiry_date=datetime(2026, 3, 10), supplier_id=lotus.id),
        Product(name="Kinder Bueno 43g", sku="EU-IT-004", category="ช็อกโกแลต",
                origin_country="อิตาลี", unit="แท่ง", cost_price=29, sell_price=45,
                stock_quantity=890, min_stock_level=200,
                expiry_date=datetime(2025, 7, 30), supplier_id=ferrero.id),
        Product(name="Président Butter 200g", sku="EU-FR-006", category="เนยและนม",
                origin_country="ฝรั่งเศส", unit="แพ็ค", cost_price=130, sell_price=185,
                stock_quantity=85, min_stock_level=80,
                expiry_date=datetime(2025, 4, 15), supplier_id=lactalis.id),
        Product(name="Lindt 70% Dark 100g", sku="EU-CH-007", category="ช็อกโกแลต",
                origin_country="สวิตเซอร์แลนด์", unit="แท่ง", cost_price=138, sell_price=195,
                stock_quantity=195, min_stock_level=60,
                expiry_date=datetime(2025, 12, 20), supplier_id=lindt.id),
        Product(name="Haribo Goldbären 200g", sku="EU-DE-008", category="ขนมหวาน",
                origin_country="เยอรมนี", unit="ถุง", cost_price=82, sell_price=125,
                stock_quantity=42, min_stock_level=100,
                expiry_date=datetime(2026, 1, 18), supplier_id=haribo.id),
        Product(name="San Pellegrino 750ml", sku="EU-IT-009", category="เครื่องดื่ม",
                origin_country="อิตาลี", unit="ขวด", cost_price=62, sell_price=95,
                stock_quantity=360, min_stock_level=120,
                expiry_date=datetime(2026, 6, 30), supplier_id=nestle.id),
        Product(name="Lindt Pralines Box 16pc", sku="EU-CH-011", category="ช็อกโกแลต",
                origin_country="สวิตเซอร์แลนด์", unit="กล่อง", cost_price=345, sell_price=490,
                stock_quantity=0, min_stock_level=50,
                expiry_date=datetime(2025, 10, 5), supplier_id=lindt.id),
        Product(name="Lurpak Butter 200g", sku="EU-DK-012", category="เนยและนม",
                origin_country="เดนมาร์ก", unit="แพ็ค", cost_price=142, sell_price=197,
                stock_quantity=55, min_stock_level=60,
                expiry_date=datetime(2025, 5, 20), supplier_id=arla.id),
        Product(name="Evian Still Water 500ml", sku="EU-FR-013", category="เครื่องดื่ม",
                origin_country="ฝรั่งเศส", unit="ขวด", cost_price=32, sell_price=55,
                stock_quantity=480, min_stock_level=200,
                expiry_date=datetime(2027, 2, 28), supplier_id=lactalis.id),
        Product(name="Panzani Penne 500g", sku="EU-FR-014", category="พาสตา",
                origin_country="ฝรั่งเศส", unit="แพ็ค", cost_price=54, sell_price=85,
                stock_quantity=220, min_stock_level=100,
                expiry_date=datetime(2027, 4, 10), supplier_id=lactalis.id),
        Product(name="ข้าวหอมมะลิสุรินทร์ 5kg", sku="TH-SR-005", category="ข้าว",
                origin_country="ไทย", unit="ถุง", cost_price=180, sell_price=285,
                stock_quantity=1200, min_stock_level=300,
                expiry_date=datetime(2026, 12, 1), supplier_id=doichang.id),
        Product(name="กาแฟดอยช้าง 250g", sku="TH-DC-010", category="กาแฟ",
                origin_country="ไทย", unit="ถุง", cost_price=240, sell_price=350,
                stock_quantity=275, min_stock_level=80,
                expiry_date=datetime(2026, 9, 15), supplier_id=doichang.id),
        Product(name="น้ำพริกเผาแม่ประนอม 200g", sku="TH-PP-015", category="เครื่องปรุง",
                origin_country="ไทย", unit="ขวด", cost_price=42, sell_price=65,
                stock_quantity=160, min_stock_level=80,
                expiry_date=datetime(2026, 8, 25), supplier_id=doichang.id),
    ]
    db.add_all(products)
    db.flush()

    # ── Customers ──────────────────────────────────────────────────────
    customers = [
        Customer(name="Tops Supermarket", business_type="ซูเปอร์มาร์เก็ต",
                 contact_name="คุณวรรณี", contact_email="wanni@tops.co.th",
                 contact_phone="02-123-4567", address="เซ็นทรัลเวิลด์ กรุงเทพฯ"),
        Customer(name="Villa Market", business_type="ซูเปอร์มาร์เก็ต",
                 contact_name="คุณปิยะ", contact_email="piya@villamarket.com",
                 contact_phone="02-234-5678", address="ทองหล่อ กรุงเทพฯ"),
        Customer(name="Marriott Bangkok", business_type="โรงแรม 5 ดาว",
                 contact_name="คุณอนุชา", contact_email="anucha@marriott.com",
                 contact_phone="02-345-6789", address="สุขุมวิท กรุงเทพฯ"),
        Customer(name="Starbucks Thailand", business_type="คาเฟ่",
                 contact_name="คุณกัลยา", contact_email="kanlaya@starbucks.co.th",
                 contact_phone="02-456-7890", address="สีลม กรุงเทพฯ"),
        Customer(name="Hilton Phuket", business_type="โรงแรม 5 ดาว",
                 contact_name="คุณสมศักดิ์", contact_email="somsak@hilton.com",
                 contact_phone="076-123-456", address="ป่าตอง ภูเก็ต"),
        Customer(name="Makro Thailand", business_type="ค้าส่ง",
                 contact_name="คุณรัตนา", contact_email="rattana@makro.co.th",
                 contact_phone="02-567-8901", address="แจ้งวัฒนะ กรุงเทพฯ"),
    ]
    db.add_all(customers)
    db.flush()

    tops, villa, marriott, starbucks, hilton, makro = customers
    admin_user = users[0]

    # ── Orders ─────────────────────────────────────────────────────────
    p = {prod.sku: prod for prod in products}

    orders_data = [
        dict(order_number="ORD-241210-001", customer=tops, status=OrderStatus.pending,
             items=[(p["EU-FR-001"], 200, p["EU-FR-001"].sell_price)]),
        dict(order_number="ORD-241210-002", customer=marriott, status=OrderStatus.confirmed,
             items=[(p["EU-FR-006"], 50, p["EU-FR-006"].sell_price)]),
        dict(order_number="ORD-241210-003", customer=starbucks, status=OrderStatus.delivered,
             items=[(p["EU-BE-003"], 500, p["EU-BE-003"].sell_price)]),
        dict(order_number="ORD-241209-004", customer=villa, status=OrderStatus.delivered,
             items=[(p["TH-SR-005"], 300, p["TH-SR-005"].sell_price)]),
        dict(order_number="ORD-241209-005", customer=hilton, status=OrderStatus.pending,
             items=[(p["EU-CH-007"], 100, p["EU-CH-007"].sell_price)]),
        dict(order_number="ORD-241208-006", customer=makro, status=OrderStatus.delivered,
             items=[(p["EU-IT-002"], 80, p["EU-IT-002"].sell_price),
                    (p["EU-BE-003"], 120, p["EU-BE-003"].sell_price)]),
        dict(order_number="ORD-241208-007", customer=tops, status=OrderStatus.confirmed,
             items=[(p["EU-IT-004"], 500, p["EU-IT-004"].sell_price)]),
        dict(order_number="ORD-241207-008", customer=villa, status=OrderStatus.cancelled,
             items=[(p["EU-CH-011"], 20, p["EU-CH-011"].sell_price)]),
    ]

    for od in orders_data:
        total = sum(qty * price for _, qty, price in od["items"])
        order = Order(
            order_number=od["order_number"],
            customer_id=od["customer"].id,
            created_by=admin_user.id,
            status=od["status"],
            total_amount=total,
        )
        db.add(order)
        db.flush()
        for prod, qty, price in od["items"]:
            db.add(OrderItem(order_id=order.id, product_id=prod.id,
                             quantity=qty, unit_price=price))

    db.commit()
    print("✅ Seed complete!")
    print(f"   {len(users)} users · {len(suppliers)} suppliers · {len(products)} products")
    print(f"   {len(customers)} customers · {len(orders_data)} orders")

if __name__ == "__main__":
    try:
        run()
    except Exception as e:
        db.rollback()
        print(f"❌ Error: {e}")
        raise
    finally:
        db.close()
