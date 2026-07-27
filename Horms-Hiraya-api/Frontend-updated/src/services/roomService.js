import api from "./api";

const roomService = {
  getRooms: (params) => api.get("/rooms/", { params }).then((res) => res.data),
  getRoom: (id) => api.get(`/rooms/${id}`).then((res) => res.data),
  createRoom: (payload) => api.post("/rooms/", payload).then((res) => res.data),
  updateRoom: (id, payload) => api.put(`/rooms/${id}`, payload).then((res) => res.data),
  deleteRoom: (id) => api.delete(`/rooms/${id}`).then((res) => res.data),
  checkAvailability: () => Promise.reject(new Error("Dedicated availability check isn't available — overlap is validated at booking time.")),

  getRoomTypes: () => api.get("/room-types/").then((res) => res.data),
  getRoomType: (id) => api.get(`/room-types/${id}`).then((res) => res.data),
  createRoomType: (payload) => api.post("/room-types/", payload).then((res) => res.data),
  updateRoomType: (id, payload) => api.put(`/room-types/${id}`, payload).then((res) => res.data),
  deleteRoomType: (id) => api.delete(`/room-types/${id}`).then((res) => res.data),
};

export default roomService;
