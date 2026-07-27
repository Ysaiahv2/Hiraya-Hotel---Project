export function normalizeGuest(apiGuest) {
  return {
    id: apiGuest.guest_id,
    name: `${apiGuest.first_name} ${apiGuest.last_name}`,
    email: apiGuest.email,
    phone: apiGuest.phone,
    status: (apiGuest.status || "").toLowerCase(),
    joined: apiGuest.created_at ? apiGuest.created_at.slice(0, 10) : "—",
  };
}

export function normalizeGuestList(apiGuests) {
  return (apiGuests || []).map(normalizeGuest);
}
