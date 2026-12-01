
import axios from "axios";

const api = axios.create({
  baseURL: "https://real-time-weather-data-engineering.onrender.com",
});

export default api;