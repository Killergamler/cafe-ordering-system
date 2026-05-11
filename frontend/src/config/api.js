const DEFAULT_API_BASE =
  process.env.NODE_ENV === "development"
    ? "http://localhost:5000"
    : "https://cafe-ordering-system-1.onrender.com";

const API_BASE = process.env.REACT_APP_API_BASE || DEFAULT_API_BASE;

export const apiUrl = (path = "") => {
  if (!path) return API_BASE;
  return path.startsWith("/")
    ? API_BASE + path
    : API_BASE + "/" + path;
};

export default API_BASE;
