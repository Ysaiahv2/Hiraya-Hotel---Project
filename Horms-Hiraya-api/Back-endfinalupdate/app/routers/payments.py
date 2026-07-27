from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, joinedload
from typing import List
from datetime import datetime
from app.database import get_db
from app import models, schemas, security

router = APIRouter(prefix="/payments", tags=["Payments"])

@router.post("/", response_model=schemas.PaymentResponse, status_code=status.HTTP_201_CREATED)
def create_payment(payment: schemas.PaymentCreate, db: Session = Depends(get_db), current_user=Depends(security.get_current_user)):
    reservation = db.query(models.Reservation).filter(models.Reservation.reservation_id == payment.reservation_id).first()
    if not reservation:
        raise HTTPException(status_code=404, detail="Reservation not found")
    if current_user["role"] == "guest" and reservation.guest_id != current_user["user"].guest_id:
        raise HTTPException(status_code=403, detail="Not authorized to pay for this reservation")

    db_payment = models.Payment(
        reservation_id=payment.reservation_id,
        payment_method=payment.payment_method,
        amount=payment.amount,
        transaction_reference=payment.transaction_reference,
        receipt_image=payment.receipt_image,
        payment_status=models.PaymentStatus.PAID,
        paid_at=datetime.utcnow(),
    )
    db.add(db_payment)
    reservation.status = models.ReservationStatus.CONFIRMED
    db.commit()
    db.refresh(db_payment)
    return db_payment

@router.get("/", response_model=List[schemas.PaymentResponse])
def get_payments(db: Session = Depends(get_db), current_user=Depends(security.get_current_user)):
    query = db.query(models.Payment).options(
        joinedload(models.Payment.reservation).joinedload(models.Reservation.guest)
    )
    if current_user["role"] == "admin":
        return query.all()
    guest_id = current_user["user"].guest_id
    return (
        query.join(models.Reservation, models.Payment.reservation_id == models.Reservation.reservation_id)
        .filter(models.Reservation.guest_id == guest_id)
        .all()
    )

@router.patch("/{payment_id}/refund", response_model=schemas.PaymentResponse)
def refund_payment(payment_id: int, db: Session = Depends(get_db), admin=Depends(security.get_current_admin)):
    payment = db.query(models.Payment).filter(models.Payment.payment_id == payment_id).first()
    if not payment:
        raise HTTPException(status_code=404, detail="Payment not found")
    if payment.payment_status != models.PaymentStatus.PAID:
        raise HTTPException(status_code=400, detail=f"Cannot refund a payment with status '{payment.payment_status.value}'")
    payment.payment_status = models.PaymentStatus.REFUNDED
    db.commit()
    db.refresh(payment)
    return payment