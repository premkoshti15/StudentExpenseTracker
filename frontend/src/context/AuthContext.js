import { createContext, useContext, useState } from "react";
import api from "../utils/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");

    try {
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });


  // LOGIN
  const login = async (identifier, password, requestedRole = "student") => {

    if (!identifier?.trim() || !password) {
      throw new Error("Please enter username and password");
    }

    try {

      const { data } = await api.post("/auth/login", {
        email: identifier.trim(),
        password,
        role: requestedRole,
      });

      if (data.role !== requestedRole) {
        throw new Error("Unauthorized access");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));

      setUser(data);

      return data;

    } catch (error) {

      throw new Error(
        error.response?.data?.message ||
        error.message ||
        "Unable to connect to server"
      );

    }
  };


  // REGISTER STUDENT
  const register = async (formData) => {

    try {

      await api.post("/auth/register", {
        ...formData,
        role: "student",
      });

      return {
        success: true,
        message: "Registration successful! Please login.",
      };

    } catch (error) {

      throw new Error(
        error.response?.data?.message ||
        "Registration failed"
      );

    }
  };


  // LOGOUT
  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);

  };


  // UPDATE USER
  const updateUser = (data) => {

    const updated = {
      ...user,
      ...data,
    };

    localStorage.setItem("user", JSON.stringify(updated));

    setUser(updated);

  };


  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );

};

export const useAuth = () => useContext(AuthContext);