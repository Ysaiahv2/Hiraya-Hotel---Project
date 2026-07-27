import enum
from sqlalchemy import Column, Integer, String, DECIMAL, Date, DateTime, ForeignKey, Text, Enum as SQLEnum, TIMESTAMP
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base

class AdminRole(str, enum.Enum):
    SUPER_ADMIN = "Super Admin"
    ADMIN = "Admin"

class GuestStatus(str, enum.Enum):
    ACTIVE = "Active"
    INACTIVE = "Inactive"

class RoomStatus(str, enum.Enum):
    AVAILABLE = "Available"
    RESERVED = "Reserved"
    OCCUPIED = "Occupied"
    MAINTENANCE = "Maintenance"

class ReservationStatus(str, enum.Enum):
    PENDING = "Pending"
    CONFIRMED = "Confirmed"
    CHECKED_IN = "Checked In"
    CHECKED_OUT = "Checked Out"
    CANCELLED = "Cancelled"

class PaymentMethod(str, enum.Enum):
    CASH = "Cash"
    GCASH = "GCash"
    BANK_TRANSFER = "Bank Transfer"
    CREDIT_CARD = "Credit Card"

class PaymentStatus(str, enum.Enum):
    PENDING = "Pending"
    PAID = "Paid"
    REFUNDED = "Refunded"
    FAILED = "Failed"

# Without values_callable, SQLAlchemy maps DB values back to Python enums by
# MEMBER NAME (e.g. "ACTIVE"), not by the string VALUE actually stored in the
# database (e.g. "Active"). This helper makes it use .value consistently for
# both writing and reading, matching what's actually in the MySQL columns.
def _by_value(enum_cls):
    return [e.value for e in enum_cls]

class Admin(Base):
    __tablename__ = "admins"

    admin_id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    full_name = Column(String(100), nullable=False)
    email = Column(String(100), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    role = Column(SQLEnum(AdminRole, values_callable=_by_value), default=AdminRole.ADMIN, nullable=False)
    created_at = Column(TIMESTAMP, server_default=func.current_timestamp())
    last_login = Column(DateTime, nullable=True)
    reset_token = Column(String(64), nullable=True, unique=True)
    reset_token_expires = Column(DateTime, nullable=True)

class Guest(Base):
    __tablename__ = "guests"

    guest_id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    first_name = Column(String(50), nullable=False)
    last_name = Column(String(50), nullable=False)
    email = Column(String(100), unique=True, index=True, nullable=False)
    phone = Column(String(20), nullable=False)
    date_of_birth = Column(Date, nullable=True)
    password_hash = Column(String(255), nullable=False)
    status = Column(SQLEnum(GuestStatus, values_callable=_by_value), default=GuestStatus.ACTIVE)
    created_at = Column(TIMESTAMP, server_default=func.current_timestamp())
    updated_at = Column(TIMESTAMP, server_default=func.current_timestamp(), onupdate=func.current_timestamp())
    reset_token = Column(String(64), nullable=True, unique=True)
    reset_token_expires = Column(DateTime, nullable=True)

    reservations = relationship("Reservation", back_populates="guest")

class RoomType(Base):
    __tablename__ = "room_types"

    room_type_id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String(50), nullable=False)
    description = Column(Text, nullable=True)
    capacity = Column(Integer, nullable=False)
    bed_type = Column(String(50), nullable=False)

    rooms = relationship("Room", back_populates="room_type")

class Room(Base):
    __tablename__ = "rooms"

    room_id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    room_number = Column(String(10), unique=True, nullable=False)
    room_type_id = Column(Integer, ForeignKey("room_types.room_type_id", ondelete="RESTRICT", onupdate="CASCADE"), nullable=False)
    price_per_night = Column(DECIMAL(10, 2), nullable=False)
    status = Column(SQLEnum(RoomStatus, values_callable=_by_value), default=RoomStatus.AVAILABLE)
    description = Column(Text, nullable=True)
    image_url = Column(String(255), nullable=True)

    room_type = relationship("RoomType", back_populates="rooms")
    reservations = relationship("Reservation", back_populates="room")

class Reservation(Base):
    __tablename__ = "reservations"

    reservation_id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    booking_reference = Column(String(30), unique=True, nullable=False)
    guest_id = Column(Integer, ForeignKey("guests.guest_id", ondelete="CASCADE", onupdate="CASCADE"), nullable=False)
    room_id = Column(Integer, ForeignKey("rooms.room_id", ondelete="RESTRICT", onupdate="CASCADE"), nullable=False)
    check_in = Column(Date, nullable=False)
    check_out = Column(Date, nullable=False)
    number_of_guests = Column(Integer, nullable=False)
    special_requests = Column(Text, nullable=True)
    status = Column(SQLEnum(ReservationStatus, values_callable=_by_value), default=ReservationStatus.PENDING)
    cancelled_at = Column(DateTime, nullable=True)
    cancellation_reason = Column(String(255), nullable=True)
    # Snapshot of room.price_per_night * nights at the moment of booking.
    # Nullable because rows created before this column existed won't have
    # it backfilled — the frontend falls back to "—" for those only.
    total_price = Column(DECIMAL(10, 2), nullable=True)
    created_at = Column(TIMESTAMP, server_default=func.current_timestamp())

    guest = relationship("Guest", back_populates="reservations")
    room = relationship("Room", back_populates="reservations")
    payments = relationship("Payment", back_populates="reservation")

class Payment(Base):
    __tablename__ = "payments"

    payment_id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    reservation_id = Column(Integer, ForeignKey("reservations.reservation_id", ondelete="CASCADE", onupdate="CASCADE"), nullable=False)
    payment_method = Column(SQLEnum(PaymentMethod, values_callable=_by_value), nullable=False)
    payment_status = Column(SQLEnum(PaymentStatus, values_callable=_by_value), default=PaymentStatus.PENDING)
    amount = Column(DECIMAL(10, 2), nullable=False)
    transaction_reference = Column(String(100), nullable=True)
    receipt_image = Column(String(255), nullable=True)
    paid_at = Column(DateTime, nullable=True)

    reservation = relationship("Reservation", back_populates="payments")
    @property
    def guest(self):
        return self.reservation.guest if self.reservation else None