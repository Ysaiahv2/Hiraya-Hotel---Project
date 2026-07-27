from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app import models, schemas, security

router = APIRouter(prefix="/room-types", tags=["Room Types"])

@router.get("/", response_model=List[schemas.RoomTypeResponse])
def get_room_types(db: Session = Depends(get_db)):
    return db.query(models.RoomType).all()

@router.get("/{room_type_id}", response_model=schemas.RoomTypeResponse)
def get_room_type(room_type_id: int, db: Session = Depends(get_db)):
    room_type = db.query(models.RoomType).filter(models.RoomType.room_type_id == room_type_id).first()
    if not room_type:
        raise HTTPException(status_code=404, detail="Room type not found")
    return room_type

@router.post("/", response_model=schemas.RoomTypeResponse, status_code=status.HTTP_201_CREATED)
def create_room_type(room_type: schemas.RoomTypeCreate, db: Session = Depends(get_db), admin=Depends(security.get_current_admin)):
    db_room_type = models.RoomType(**room_type.model_dump())
    db.add(db_room_type)
    db.commit()
    db.refresh(db_room_type)
    return db_room_type

@router.put("/{room_type_id}", response_model=schemas.RoomTypeResponse)
def update_room_type(room_type_id: int, room_type: schemas.RoomTypeUpdate, db: Session = Depends(get_db), admin=Depends(security.get_current_admin)):
    db_room_type = db.query(models.RoomType).filter(models.RoomType.room_type_id == room_type_id).first()
    if not db_room_type:
        raise HTTPException(status_code=404, detail="Room type not found")
    for field, value in room_type.model_dump(exclude_unset=True).items():
        setattr(db_room_type, field, value)
    db.commit()
    db.refresh(db_room_type)
    return db_room_type

@router.delete("/{room_type_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_room_type(room_type_id: int, db: Session = Depends(get_db), admin=Depends(security.get_current_admin)):
    db_room_type = db.query(models.RoomType).filter(models.RoomType.room_type_id == room_type_id).first()
    if not db_room_type:
        raise HTTPException(status_code=404, detail="Room type not found")
    has_rooms = db.query(models.Room).filter(models.Room.room_type_id == room_type_id).first()
    if has_rooms:
        raise HTTPException(status_code=400, detail="Cannot delete a room type that still has rooms assigned")
    db.delete(db_room_type)
    db.commit()
    return None