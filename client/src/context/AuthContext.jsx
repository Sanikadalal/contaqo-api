import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("token");
    return token ? { token } : null;
  });
  const navigate = useNavigate();

  async function login(email, password) {
    const { data } = await api.post("/users/login", { email, password });
    localStorage.setItem("token", data.token);
    setUser({ token: data.token });
    navigate("/contacts");
  }

  async function register(username, email, password) {
    await api.post("/users/register", { username, email, password });
    navigate("/login");
  }

  function logout() {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
