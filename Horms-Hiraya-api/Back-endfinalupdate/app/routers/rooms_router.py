from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app import models, schemas, security

router = APIRouter(prefix="/rooms", tags=["Rooms"])

@router.get("/", response_model=List[schemas.RoomResponse])
def get_rooms(status_filter: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(models.Room)
    if status_filter:
        query = query.filter(models.Room.status == status_filter)
    return query.all()

@router.get("/{room_id}", response_model=schemas.RoomResponse)
def get_room(room_id: int, db: Session = Depends(get_db)):
    room = db.query(models.Room).filter(models.Room.room_id == room_id).first()
    if not room:
        raise HTTPException(status_code=404, detail="Room not found")
    return room

@router.post("/", response_model=schemas.RoomResponse, status_code=status.HTTP_201_CREATED)
def create_room(room: schemas.RoomCreate, db: Session = Depends(get_db), admin=Depends(security.get_current_admin)):
    room_type = db.query(models.RoomType).filter(models.RoomType.room_type_id == room.room_type_id).first()
    if not room_type:
        raise HTTPException(status_code=404, detail="Room type not found")
    existing = db.query(models.Room).filter(models.Room.room_number == room.room_number).first()
    if existing:
        raise HTTPException(status_code=400, detail="Room number already exists")
    db_room = models.Room(**room.model_dump())
    db.add(db_room)
    db.commit()
    db.refresh(db_room)
    return db_room

@router.put("/{room_id}", response_model=schemas.RoomResponse)
def update_room(room_id: int, room: schemas.RoomUpdate, db: Session = Depends(get_db), admin=Depends(security.get_current_admin)):
    db_room = db.query(models.Room).filter(models.Room.room_id == room_id).first()
    if not db_room:
        raise HTTPException(status_code=404, detail="Room not found")
    for field, value in room.model_dump(exclude_unset=True).items():
        setattr(db_room, field, value)
    db.commit()
    db.refresh(db_room)
    return db_room

@router.delete("/{room_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_room(room_id: int, db: Session = Depends(get_db), admin=Depends(security.get_current_admin)):
    db_room = db.query(models.Room).filter(models.Room.room_id == room_id).first()
    if not db_room:
        raise HTTPException(status_code=404, detail="Room not found")
    active_reservation = db.query(models.Reservation).filter(
        models.Reservation.room_id == room_id,
        models.Reservation.status.in_([
            models.ReservationStatus.PENDING,
            models.ReservationStatus.CONFIRMED,
            models.ReservationStatus.CHECKED_IN,
        ]),
    ).first()
    if active_reservation:
        raise HTTPException(status_code=400, detail="Cannot delete a room with active reservations")
    db.delete(db_room)
    db.commit()
    return None