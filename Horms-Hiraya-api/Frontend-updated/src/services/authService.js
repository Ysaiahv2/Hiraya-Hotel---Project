import api from "./api";

const authService = {
  // Backend login checks the admins table first, then guests — same
  // endpoint handles both Guest Login and Admin Login.
  login: (payload) => api.post("/auth/login", payload).then((res) => res.data),

  // Only guest self-registration exists on the backend right now.
  registerGuest: (payload) => api.post("/auth/register/guest", payload).then((res) => res.data),

  // No backend logout route — JWTs are stateless, so logout is just
  // clearing the token client-side (handled in AuthContext).
  logout: () => Promise.resolve(),

  me: () => api.get("/auth/me").then((res) => res.data),

  // Backend returns the reset token directly in the response instead of
  // emailing it — there's no SMTP integration in this project. This is a
  // documented, common shortcut for student/capstone projects.
  forgotPassword: (payload) => api.post("/auth/forgot-password", payload).then((res) => res.data),

  resetPassword: (payload) => api.post("/auth/reset-password", payload).then((res) => res.data),
};

export default authService;
