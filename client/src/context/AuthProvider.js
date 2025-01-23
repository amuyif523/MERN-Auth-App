import { createContext, useState } from 'react';
export const AuthContext = createContext({});
export const AuthProvider = ({ children }) => {
    const [auth, setAuth] = useState({});
    // This will hold the auth state
    return <AuthContext.Provider value={{ auth, setAuth }}>{children}</AuthContext.Provider>
};
