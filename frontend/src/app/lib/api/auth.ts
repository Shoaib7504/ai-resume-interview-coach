import { LoginData, RegisterData } from "../../../../types/auth";
import api from "../axios";

export const registerUser = (data: RegisterData) => api.post("/auth/register", data);
export const loginUser = (data: LoginData) => api.post("/auth/login", data);
export const logoutUser = () => api.post("/auth/logout");
export const fetchMe = () => api.get("/auth/me");