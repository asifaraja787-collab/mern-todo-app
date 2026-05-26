
// import { createContext, useState, useEffect } from "react";

// /**
//  * AuthContext
//  * Provides global authentication state (user + setUser)
//  */
// export const AuthContext = createContext(null);

// function AuthProvider({ children }) {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   /**
//    * Load user from localStorage when app starts
//    */
//   useEffect(() => {
//     try {
//       const storedUser = localStorage.getItem("user");

//       if (storedUser) {
//         setUser(JSON.parse(storedUser));
//       }
//     } catch (error) {
//       console.error("Failed to parse user from localStorage:", error);
//       localStorage.removeItem("user");
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   /**
//    * Sync user state to localStorage
//    */
//   useEffect(() => {
//     if (user) {
//       localStorage.setItem("user", JSON.stringify(user));
//     } else {
//       localStorage.removeItem("user");
//     }
//   }, [user]);

//   return (
//     <AuthContext.Provider value={{ user, setUser, loading }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export default AuthProvider;
// import { createContext } from "react";

// export const AuthContext = createContext(null);

// import { createContext } from "react";

// const AuthContext = createContext(null);

// export default AuthContext;
import { createContext } from "react";

export const AuthContext = createContext(null);