from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, joinedload
from typing import List
from datetime import datetime
import uuid
from app.database import get_db
from app import models, schemas, security

router = APIRouter(prefix="/reservations", tags=["Reservations"])

@router.post("/", response_model=schemas.ReservationResponse, status_code=status.HTTP_201_CREATED)
def create_reservation(reservation: schemas.ReservationCreate, db: Session = Depends(get_db), current_user=Depends(security.get_current_user)):
    if current_user["role"] != "guest":
        raise HTTPException(status_code=403, detail="Only guests can make reservations")

    guest = current_user["user"]

    room = (
        db.query(models.Room)
        .filter(models.Room.room_id == reservation.room_id)
        .with_for_update()
        .first()
    )
    if not room:
        raise HTTPException(status_code=404, detail="Room not found")

    if room.status == models.RoomStatus.MAINTENANCE:
        raise HTTPException(status_code=400, detail="Room is under maintenance and cannot be booked")

    if reservation.check_in >= reservation.check_out:
        raise HTTPException(status_code=400, detail="Check-out date must be after check-in date")

    overlap = db.query(models.Reservation).filter(
        models.Reservation.room_id == reservation.room_id,
        models.Reservation.status.in_([
            models.ReservationStatus.PENDING,
            models.ReservationStatus.CONFIRMED,
            models.ReservationStatus.CHECKED_IN,
        ]),
        models.Reservation.check_in < reservation.check_out,
        models.Reservation.check_out > reservation.check_in,
    ).first()
    if overlap:
        raise HTTPException(status_code=400, detail="Room is not available for the selected dates")

    booking_ref = "HRY-" + uuid.uuid4().hex[:8].upper()

    nights = (reservation.check_out - reservation.check_in).days
    base_total = room.price_per_night * nights

    if reservation.total_price is not None:
        # Guard against a client submitting a total lower than the base room
        # cost (add-ons should only ever increase the total, never reduce it).
        if reservation.total_price < float(base_total):
            raise HTTPException(status_code=400, detail="Submitted total is lower than the room's base price")
        total_price = reservation.total_price
    else:
        total_price = base_total

    db_reservation = models.Reservation(
        booking_reference=booking_ref,
        guest_id=guest.guest_id,
        room_id=room.room_id,
        check_in=reservation.check_in,
        check_out=reservation.check_out,
        number_of_guests=reservation.number_of_guests,
        special_requests=reservation.special_requests,
        status=models.ReservationStatus.PENDING,
        total_price=total_price,
    )
    db.add(db_reservation)
    db.commit()
    db.refresh(db_reservation)
    return db_reservation

@router.get("/", response_model=List[schemas.ReservationResponse])
def get_reservations(db: Session = Depends(get_db), current_user=Depends(security.get_current_user)):
    user = current_user["user"]
    role = current_user["role"]
    query = db.query(models.Reservation).options(joinedload(models.Reservation.guest))
    if role == "admin":
        return query.all()
    return query.filter(models.Reservation.guest_id == user.guest_id).all()

@router.get("/{reservation_id}", response_model=schemas.ReservationResponse)
def get_reservation(reservation_id: int, db: Session = Depends(get_db), current_user=Depends(security.get_current_user)):
    reservation = (
        db.query(models.Reservation)
        .options(joinedload(models.Reservation.guest))
        .filter(models.Reservation.reservation_id == reservation_id)
        .first()
    )
    if not reservation:
        raise HTTPException(status_code=404, detail="Reservation not found")
    if current_user["role"] != "admin" and reservation.guest_id != current_user["user"].guest_id:
        raise HTTPException(status_code=403, detail="Not authorized to view this reservation")
    return reservation

@router.patch("/{reservation_id}/cancel", response_model=schemas.ReservationResponse)
def cancel_reservation(reservation_id: int, payload: schemas.ReservationCancel, db: Session = Depends(get_db), current_user=Depends(security.get_current_user)):
    reservation = db.query(models.Reservation).filter(models.Reservation.reservation_id == reservation_id).first()
    if not reservation:
        raise HTTPException(status_code=404, detail="Reservation not found")

    is_owner = current_user["role"] == "guest" and reservation.guest_id == current_user["user"].guest_id
    is_admin = current_user["role"] == "admin"
    if not (is_owner or is_admin):
        raise HTTPException(status_code=403, detail="Not authorized to cancel this reservation")

    if reservation.status not in [models.ReservationStatus.PENDING, models.ReservationStatus.CONFIRMED]:
        raise HTTPException(status_code=400, detail=f"Cannot cancel a reservation with status '{reservation.status.value}'")

    reservation.status = models.ReservationStatus.CANCELLED
    reservation.cancelled_at = datetime.utcnow()
    reservation.cancellation_reason = payload.cancellation_reason
    db.commit()
    db.refresh(reservation)
    return reservation

@router.patch("/{reservation_id}/status", response_model=schemas.ReservationResponse)
def update_reservation_status(reservation_id: int, payload: schemas.ReservationStatusUpdate, db: Session = Depends(get_db), admin=Depends(security.get_current_admin)):
    reservation = db.query(models.Reservation).filter(models.Reservation.reservation_id == reservation_id).first()
    if not reservation:
        raise HTTPException(status_code=404, detail="Reservation not found")
    reservation.status = payload.status
    if payload.status == models.ReservationStatus.CANCELLED and not reservation.cancelled_at:
        reservation.cancelled_at = datetime.utcnow()
    db.commit()
    db.refresh(reservation)
    return reservation