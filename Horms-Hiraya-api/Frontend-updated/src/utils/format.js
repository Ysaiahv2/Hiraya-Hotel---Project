export const formatCurrency = (value) => `₱${Number(value || 0).toLocaleString()}`;

export const formatDate = (value, options = { month: "short", day: "numeric", year: "numeric" }) =>
  new Date(value).toLocaleDateString("en-US", options);

export const nightsBetween = (checkIn, checkOut) => {
  const diff = Math.round((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 1;
};
