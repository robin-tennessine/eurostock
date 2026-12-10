from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from app.core.config import settings

# Force psycopg2 driver and strip pgbouncer param (not supported by SQLAlchemy)
def _build_url(raw: str) -> str:
    url = raw.strip('"')
    if not url.startswith("postgresql+psycopg2://"):
        url = url.replace("postgresql://", "postgresql+psycopg2://")
    url = url.replace("?pgbouncer=true", "").replace("&pgbouncer=true", "")
    return url

engine = create_engine(_build_url(settings.DATABASE_URL))
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
