import axios from "axios";
import Cookies from "js-cookie";

// ----------------------------------------------------------------------

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_HOST_API_KEY,
  headers: {
    "Accept-Language": Cookies.get("NEXT_LOCALE"),
  },
});
axiosInstance.interceptors.request.use(
  (config) => {
    config.headers["Accept-Language"] = Cookies.get("NEXT_LOCALE") || "en-US"; // Default to 'en-US' if the cookie is not set
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) =>
    Promise.reject(
      (error.response && error.response.data) || "Something went wrong"
    )
);

export default axiosInstance;
