// Maps the backend's RoomResponse (physical room + nested room_type) into
// the flat shape RoomCard / RoomDetails expect. Falls back sensibly if the
// nested room_type wasn't included for some reason.
const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1200&auto=format&fit=crop";

export function normalizeRoom(apiRoom) {
  const type = apiRoom.room_type || {};
  return {
    id: apiRoom.room_id,
    roomNumber: apiRoom.room_number,
    name: type.name || "Room",
    maxGuests: type.capacity || 1,
    bedType: type.bed_type || null,
    price: Number(apiRoom.price_per_night ?? type.base_price ?? 0),
    image: apiRoom.image_url || FALLBACK_IMAGE,
    tagline: apiRoom.description || type.description || "",
    status: apiRoom.status,
    roomTypeId: apiRoom.room_type_id ?? type.room_type_id,
  };
}

export function normalizeRoomList(apiRooms) {
  return (apiRooms || []).map(normalizeRoom);
}
