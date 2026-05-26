import { useState } from "react";
import { AuthContext } from "./AuthContext";

function getStoredUser() {
  try {
    const storedUser = localStorage.getItem("user");

    return storedUser ? JSON.parse(storedUser) : null;
  } catch {
    localStorage.removeItem("user");
    return null;
  }
}

function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser);

  const updateUser = (newUser) => {
    if (newUser) {
      localStorage.setItem("user", JSON.stringify(newUser));
    } else {
      localStorage.removeItem("user");
    }

    setUser(newUser);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser: updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;