import axios from "axios";
import { attachToken } from "./interceptor";

const authApi = attachToken(
  axios.create({
    baseURL: "http://localhost/api/auth",
    headers: {
      "Content-Type": "application/json",
    },
  })
);

export default authApi;