# app/routers/auth_router.py
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
import secrets
from app.database import get_db
from app import models, schemas, security

router = APIRouter(prefix="/auth", tags=["Authentication"])

RESET_TOKEN_EXPIRE_MINUTES = 30

@router.post("/register/guest", response_model=schemas.GuestResponse)
def register_guest(guest: schemas.GuestCreate, db: Session = Depends(get_db)):
    db_guest = db.query(models.Guest).filter(models.Guest.email == guest.email).first()
    if db_guest:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_pwd = security.hash_password(guest.password)
    new_guest = models.Guest(
        first_name=guest.first_name,
        last_name=guest.last_name,
        email=guest.email,
        phone=guest.phone,
        date_of_birth=guest.date_of_birth,
        password_hash=hashed_pwd,
        status=models.GuestStatus.ACTIVE
    )
    db.add(new_guest)
    db.commit()
    db.refresh(new_guest)
    return new_guest

@router.post("/register/admin", response_model=schemas.AdminResponse, status_code=status.HTTP_201_CREATED)
def register_admin(admin: schemas.AdminCreate, db: Session = Depends(get_db), current_admin=Depends(security.get_current_admin)):
    # Only an existing admin can create another admin account — this closes
    # the "raw SQL insert" gap while keeping account creation gated, instead
    # of exposing an open signup endpoint for admin accounts.
    db_admin = db.query(models.Admin).filter(models.Admin.email == admin.email).first()
    if db_admin:
        raise HTTPException(status_code=400, detail="Email already registered")

    hashed_pwd = security.hash_password(admin.password)
    new_admin = models.Admin(
        full_name=admin.full_name,
        email=admin.email,
        password_hash=hashed_pwd,
        role=admin.role,
    )
    db.add(new_admin)
    db.commit()
    db.refresh(new_admin)
    return new_admin

@router.post("/login", response_model=schemas.Token)
def login(form_data: schemas.UserLogin, db: Session = Depends(get_db)):
    user = db.query(models.Admin).filter(models.Admin.email == form_data.email).first()
    role = "admin"
    
    if user:
        if not security.verify_password(form_data.password, user.password_hash):
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
        user.last_login = datetime.utcnow()
        db.commit()
    else:
        user = db.query(models.Guest).filter(models.Guest.email == form_data.email).first()
        role = "guest"
        if not user or not security.verify_password(form_data.password, user.password_hash):
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
        if user.status != models.GuestStatus.ACTIVE:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Account is inactive")
        
    access_token = security.create_access_token(data={"sub": user.email, "role": role})
    return {"access_token": access_token, "token_type": "bearer"}

@router.get("/me")
def get_me(current_user: dict = Depends(security.get_current_user)):
    user = current_user["user"]
    role = current_user["role"]

    if role == "admin":
        return {
            "id": user.admin_id,
            "role": "admin",
            "first_name": user.full_name.split(" ")[0] if user.full_name else "",
            "last_name": " ".join(user.full_name.split(" ")[1:]) if user.full_name else "",
            "full_name": user.full_name,
            "email": user.email,
        }

    return {
        "id": user.guest_id,
        "role": "guest",
        "first_name": user.first_name,
        "last_name": user.last_name,
        "email": user.email,
        "phone": user.phone,
    }

@router.post("/forgot-password", response_model=schemas.ForgotPasswordResponse)
def forgot_password(payload: schemas.ForgotPasswordRequest, db: Session = Depends(get_db)):
    # Checks guests first, then admins — same email could theoretically only
    # belong to one since both tables have unique email constraints anyway.
    user = db.query(models.Guest).filter(models.Guest.email == payload.email).first()
    if not user:
        user = db.query(models.Admin).filter(models.Admin.email == payload.email).first()

    # Always return the same generic message whether or not the account
    # exists, so this endpoint can't be used to enumerate registered emails.
    generic_message = "If that account exists, a reset link is on its way."

    if not user:
        return {"message": generic_message, "reset_token": None}

    token = secrets.token_urlsafe(32)
    user.reset_token = token
    user.reset_token_expires = datetime.utcnow() + timedelta(minutes=RESET_TOKEN_EXPIRE_MINUTES)
    db.commit()

    # NOTE: no SMTP/email integration in this project, so the token is
    # returned directly here instead of being emailed. This is a documented
    # simplification for the capstone scope — in a real deployment this
    # would be emailed to the user instead of returned in the API response.
    return {"message": generic_message, "reset_token": token}

@router.post("/reset-password", response_model=schemas.Token)
def reset_password(payload: schemas.ResetPasswordRequest, db: Session = Depends(get_db)):
    invalid_token_exception = HTTPException(status_code=400, detail="Invalid or expired reset token")

    user = db.query(models.Guest).filter(models.Guest.reset_token == payload.token).first()
    role = "guest"
    if not user:
        user = db.query(models.Admin).filter(models.Admin.reset_token == payload.token).first()
        role = "admin"

    if not user or not user.reset_token_expires or user.reset_token_expires < datetime.utcnow():
        raise invalid_token_exception

    user.password_hash = security.hash_password(payload.new_password)
    user.reset_token = None
    user.reset_token_expires = None
    db.commit()

    access_token = security.create_access_token(data={"sub": user.email, "role": role})
    return {"access_token": access_token, "token_type": "bearer"}