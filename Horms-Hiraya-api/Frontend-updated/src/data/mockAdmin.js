export const mockAdminRooms = [
  { id: 1, roomNumber: "101", name: "Standard Room", roomTypeId: 1, status: "Available", price: 1500 },
  { id: 2, roomNumber: "102", name: "Premier Room", roomTypeId: 2, status: "Occupied", price: 2500 },
  { id: 3, roomNumber: "201", name: "Junior Suite", roomTypeId: 3, status: "Maintenance", price: 3500 },
  { id: 4, roomNumber: "301", name: "Executive Room", roomTypeId: 4, status: "Available", price: 4500 },
  { id: 5, roomNumber: "302", name: "Grand Deluxe Room", roomTypeId: 5, status: "Occupied", price: 5500 },
];

export const mockRoomTypes = [
  { room_type_id: 1, name: "Standard Room", description: "Comfortable single bed with premium linens.", capacity: 1, bed_type: "Single" },
  { room_type_id: 2, name: "Premier Room", description: "King-size bed with a lounge seating area.", capacity: 2, bed_type: "King" },
  { room_type_id: 3, name: "Junior Suite", description: "Luxurious king bed with an elegant seating area.", capacity: 3, bed_type: "King" },
  { room_type_id: 4, name: "Executive Room", description: "Plush king bed with premium amenities.", capacity: 5, bed_type: "King" },
  { room_type_id: 5, name: "Grand Deluxe Room", description: "Palace-inspired layout with a master bedroom.", capacity: 3, bed_type: "King" },
];

export const mockAdminReservations = [
  { id: "RSV-1029", guest: "Maria Santos", room: "Premier Room", checkIn: "2026-07-29", checkOut: "2026-07-30", status: "confirmed", total: 3000 },
  { id: "RSV-1030", guest: "John Cruz", room: "Standard Room", checkIn: "2026-07-30", checkOut: "2026-08-01", status: "pending", total: 3000 },
  { id: "RSV-1031", guest: "Angela Reyes", room: "Grand Deluxe Room", checkIn: "2026-08-02", checkOut: "2026-08-05", status: "checked-in", total: 16500 },
  { id: "RSV-1032", guest: "Mark Villanueva", room: "Junior Suite", checkIn: "2026-06-10", checkOut: "2026-06-12", status: "checked-out", total: 7000 },
  { id: "RSV-1033", guest: "Grace Lim", room: "Executive Room", checkIn: "2026-05-20", checkOut: "2026-05-21", status: "cancelled", total: 4500 },
];

export const mockGuests = [
  { id: 1, name: "Maria Santos", email: "maria.santos@example.com", phone: "0917 123 4567", bookings: 4, joined: "2024-11-02" },
  { id: 2, name: "John Cruz", email: "john.cruz@example.com", phone: "0918 234 5678", bookings: 1, joined: "2025-02-14" },
  { id: 3, name: "Angela Reyes", email: "angela.reyes@example.com", phone: "0919 345 6789", bookings: 7, joined: "2023-08-30" },
  { id: 4, name: "Mark Villanueva", email: "mark.v@example.com", phone: "0920 456 7890", bookings: 2, joined: "2025-05-19" },
];

export const mockPayments = [
  { id: "PAY-5001", reservation: "RSV-1029", guest: "Maria Santos", amount: 3000, method: "Card", status: "paid", date: "2026-07-20" },
  { id: "PAY-5002", reservation: "RSV-1031", guest: "Angela Reyes", amount: 16500, method: "GCash", status: "paid", date: "2026-07-18" },
  { id: "PAY-5003", reservation: "RSV-1033", guest: "Grace Lim", amount: 4500, method: "Card", status: "refunded", date: "2026-05-19" },
  { id: "PAY-5004", reservation: "RSV-1030", guest: "John Cruz", amount: 3000, method: "Card", status: "pending", date: "2026-07-24" },
];

export const mockRevenueSeries = [
  { month: "Feb", revenue: 210000, occupancy: 62 },
  { month: "Mar", revenue: 248000, occupancy: 68 },
  { month: "Apr", revenue: 231000, occupancy: 64 },
  { month: "May", revenue: 265000, occupancy: 71 },
  { month: "Jun", revenue: 289000, occupancy: 75 },
  { month: "Jul", revenue: 312000, occupancy: 80 },
];
