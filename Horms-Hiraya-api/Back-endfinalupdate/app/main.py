# app/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base
from app.routers import auth_router, room_types, rooms_router, reservations_router, payments, guests_router, reports_router

app = FastAPI(
    title="Hiraya Hotel Online Reservation Management System API",
    description="Production-ready backend API aligned with hiraya_hotel_db schema.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router.router)
app.include_router(room_types.router)
app.include_router(rooms_router.router)
app.include_router(reservations_router.router)
app.include_router(payments.router)
app.include_router(guests_router.router)
app.include_router(reports_router.router)

@app.get("/", tags=["Health Check"])
def health_check():
    return {"status": "healthy", "system": "Hiraya Hotel API Running"}