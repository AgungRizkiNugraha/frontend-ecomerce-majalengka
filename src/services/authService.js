
import authApi from "../api/authApi";

export const login = (data) => {
  return authApi.post("/login", data);
};

export const register = (data) => {
  return authApi.post("/register", data);
};

export const verifyEmail = (token) => {
    return authApi.get(`/verify-email?token=${token}`);
};

export const forgotPassword = (email) => {
    return authApi.post("/forgot-password", {
        email,
    });
};

export const resetPassword = (token, password) => {
    return authApi.post(
        `/reset-password?token=${token}`,
        {
            new_password: password,
        }
    );
};