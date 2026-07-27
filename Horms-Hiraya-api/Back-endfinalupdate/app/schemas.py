from pydantic import BaseModel, EmailStr, Field
from datetime import date, datetime
from typing import Optional
from app.models import AdminRole, GuestStatus, RoomStatus, ReservationStatus, PaymentMethod, PaymentStatus

# Admin Schemas
class AdminBase(BaseModel):
    full_name: str
    email: EmailStr
    role: AdminRole = AdminRole.ADMIN

class AdminCreate(AdminBase):
    password: str

class AdminResponse(AdminBase):
    admin_id: int
    created_at: Optional[datetime] = None
    last_login: Optional[datetime] = None
    class Config:
        from_attributes = True

# Guest Schemas
class GuestBase(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr
    phone: str
    date_of_birth: Optional[date] = None

class GuestCreate(GuestBase):
    password: str

class GuestUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    phone: Optional[str] = None
    date_of_birth: Optional[date] = None

class GuestStatusUpdate(BaseModel):
    status: GuestStatus

class GuestResponse(GuestBase):
    guest_id: int
    status: GuestStatus
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None
    class Config:
        from_attributes = True

# Lightweight guest info nested inside Reservation/Payment responses so
# admin tables can show a real name instead of just "Guest #12".
class GuestSummary(BaseModel):
    guest_id: int
    first_name: str
    last_name: str
    email: EmailStr
    class Config:
        from_attributes = True

# Room Type Schemas
class RoomTypeBase(BaseModel):
    name: str
    description: Optional[str] = None
    capacity: int = Field(..., gt=0)
    bed_type: str

class RoomTypeCreate(RoomTypeBase):
    pass

class RoomTypeUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    capacity: Optional[int] = Field(None, gt=0)
    bed_type: Optional[str] = None

class RoomTypeResponse(RoomTypeBase):
    room_type_id: int
    class Config:
        from_attributes = True

# Room Schemas
class RoomBase(BaseModel):
    room_number: str
    room_type_id: int
    price_per_night: float = Field(..., gt=0)
    status: RoomStatus = RoomStatus.AVAILABLE
    description: Optional[str] = None
    image_url: Optional[str] = None

class RoomCreate(RoomBase):
    pass

class RoomUpdate(BaseModel):
    room_number: Optional[str] = None
    room_type_id: Optional[int] = None
    price_per_night: Optional[float] = Field(None, gt=0)
    status: Optional[RoomStatus] = None
    description: Optional[str] = None
    image_url: Optional[str] = None

class RoomResponse(RoomBase):
    room_id: int
    room_type: RoomTypeResponse
    class Config:
        from_attributes = True

# Reservation Schemas
class ReservationBase(BaseModel):
    room_id: int
    check_in: date
    check_out: date
    number_of_guests: int = Field(..., gt=0)
    special_requests: Optional[str] = None

class ReservationCreate(ReservationBase):
    # Optional: the frontend computes the real total including add-ons
    # (which have no backend table yet) and passes it here. If omitted,
    # the backend falls back to room.price_per_night * nights. If provided,
    # it's still validated against that same floor so a guest can't submit
    # an artificially low total.
    total_price: Optional[float] = Field(None, gt=0)

class ReservationCancel(BaseModel):
    cancellation_reason: Optional[str] = None

class ReservationStatusUpdate(BaseModel):
    status: ReservationStatus

class ReservationResponse(ReservationBase):
    reservation_id: int
    booking_reference: str
    guest_id: int
    guest: Optional[GuestSummary] = None
    status: ReservationStatus
    cancelled_at: Optional[datetime] = None
    cancellation_reason: Optional[str] = None
    total_price: Optional[float] = None
    created_at: Optional[datetime] = None
    class Config:
        from_attributes = True

# Payment Schemas
class PaymentBase(BaseModel):
    reservation_id: int
    payment_method: PaymentMethod
    amount: float = Field(..., gt=0)
    transaction_reference: Optional[str] = None
    receipt_image: Optional[str] = None

class PaymentCreate(PaymentBase):
    pass

class PaymentResponse(PaymentBase):
    payment_id: int
    payment_status: PaymentStatus
    guest: Optional[GuestSummary] = None
    paid_at: Optional[datetime] = None
    class Config:
        from_attributes = True

# Reports Schemas
class DashboardStats(BaseModel):
    total_guests: int
    total_rooms: int
    available_rooms: int
    total_reservations: int
    active_reservations: int
    total_revenue: float
    pending_payments: int

# Auth Schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class ForgotPasswordRequest(BaseModel):
    email: EmailStr

# reset_token is returned directly in the response body instead of being
# emailed — there's no SMTP integration in this project. This is a common,
# clearly-documented shortcut for student/capstone projects. In a real
# deployment this token would be emailed instead of returned here.
class ForgotPasswordResponse(BaseModel):
    message: str
    reset_token: Optional[str] = None

class ResetPasswordRequest(BaseModel):
    token: str
    new_password: str = Field(..., min_length=8)