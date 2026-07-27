from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app import models, schemas, security

router = APIRouter(prefix="/guests", tags=["Guests"])

@router.get("/", response_model=List[schemas.GuestResponse])
def get_guests(db: Session = Depends(get_db), admin=Depends(security.get_current_admin)):
    return db.query(models.Guest).all()

# NOTE: /me routes must be declared before /{guest_id}, or FastAPI will try
# to parse "me" as a guest_id and fail.
@router.get("/me", response_model=schemas.GuestResponse)
def get_my_profile(current_user: dict = Depends(security.get_current_user)):
    if current_user["role"] != "guest":
        raise HTTPException(status_code=403, detail="Only guests have a guest profile")
    return current_user["user"]

@router.put("/me", response_model=schemas.GuestResponse)
def update_my_profile(payload: schemas.GuestUpdate, db: Session = Depends(get_db), current_user: dict = Depends(security.get_current_user)):
    if current_user["role"] != "guest":
        raise HTTPException(status_code=403, detail="Only guests can update this profile")
    guest = current_user["user"]
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(guest, field, value)
    db.commit()
    db.refresh(guest)
    return guest

@router.get("/{guest_id}", response_model=schemas.GuestResponse)
def get_guest(guest_id: int, db: Session = Depends(get_db), admin=Depends(security.get_current_admin)):
    guest = db.query(models.Guest).filter(models.Guest.guest_id == guest_id).first()
    if not guest:
        raise HTTPException(status_code=404, detail="Guest not found")
    return guest

# Deliberately NOT a hard delete — deactivating preserves reservation/payment
# history (which reference guest_id) and is the realistic behavior for a
# hotel system anyway (you don't erase a guest's stay history).
@router.patch("/{guest_id}/status", response_model=schemas.GuestResponse)
def update_guest_status(guest_id: int, payload: schemas.GuestStatusUpdate, db: Session = Depends(get_db), admin=Depends(security.get_current_admin)):
    guest = db.query(models.Guest).filter(models.Guest.guest_id == guest_id).first()
    if not guest:
        raise HTTPException(status_code=404, detail="Guest not found")
    guest.status = payload.status
    db.commit()
    db.refresh(guest)
    return guest