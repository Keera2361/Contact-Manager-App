
import API from "./api";

// Login
export const loginUser = async (credentials) => {
  const response = await API.post(
    "/auth/login",
    credentials
  );

  return response.data;
};

// Signup
export const signupUser = async (userData) => {
  const response = await API.post(
    "/auth/register",
    userData
  );

  return response.data;
};

export const getCurrentUser = async () => {
  const response = await API.get("/auth/me");
  return response.data.user;
};
