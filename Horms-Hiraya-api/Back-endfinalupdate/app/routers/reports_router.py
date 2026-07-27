from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.database import get_db
from app import models, schemas, security

router = APIRouter(prefix="/reports", tags=["Reports"])

@router.get("/overview", response_model=schemas.DashboardStats)
def get_dashboard_overview(db: Session = Depends(get_db), admin=Depends(security.get_current_admin)):
    total_guests = db.query(models.Guest).count()
    total_rooms = db.query(models.Room).count()
    available_rooms = db.query(models.Room).filter(models.Room.status == models.RoomStatus.AVAILABLE).count()
    total_reservations = db.query(models.Reservation).count()
    active_reservations = db.query(models.Reservation).filter(
        models.Reservation.status.in_([
            models.ReservationStatus.PENDING,
            models.ReservationStatus.CONFIRMED,
            models.ReservationStatus.CHECKED_IN,
        ])
    ).count()
    total_revenue = db.query(func.coalesce(func.sum(models.Payment.amount), 0)).filter(
        models.Payment.payment_status == models.PaymentStatus.PAID
    ).scalar()
    pending_payments = db.query(models.Payment).filter(
        models.Payment.payment_status == models.PaymentStatus.PENDING
    ).count()

    return schemas.DashboardStats(
        total_guests=total_guests,
        total_rooms=total_rooms,
        available_rooms=available_rooms,
        total_reservations=total_reservations,
        active_reservations=active_reservations,
        total_revenue=float(total_revenue or 0),
        pending_payments=pending_payments,
    )