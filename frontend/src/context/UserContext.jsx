import React, { createContext, useContext, useState, useEffect } from 'react';
import { jwtDecode } from "jwt-decode"

const UserContext = createContext();

export function UserProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (token) {
      try {
        const decoded = jwtDecode(token);  // { id, username, role, exp }
        
        // Check for expiration
        if (decoded.exp * 1000 < Date.now()) {
          logout();
          return;
        }
        console.log('Decoded token:', decoded);
        setUser({
          id: decoded.id,
          username: decoded.username,
          role: decoded.role,
        });

      } catch (err) {
        console.error('Invalid token:', err);
        logout();
      }
    } else {
      setUser(null);
    }
  }, [token]);

  function login(tokenValue) {
    localStorage.setItem('token', tokenValue);
    setToken(tokenValue);
  }

  function logout() {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  }

  return (
    <UserContext.Provider value={{ user, token, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}

export default { UserProvider, useUser }; // Export UserProvider;