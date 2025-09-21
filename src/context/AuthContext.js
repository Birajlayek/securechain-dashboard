import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        try {
            const loggedInUser = localStorage.getItem("secureChainUser");
            if (loggedInUser) {
                setUser(JSON.parse(loggedInUser));
            }
        } catch (e) {
            console.error("Failed to parse user from localStorage", e);
            localStorage.removeItem("secureChainUser");
        } finally {
            setIsLoading(false);
        }
    }, []);

    const login = (userData) => {
        localStorage.setItem("secureChainUser", JSON.stringify(userData));
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem("secureChainUser");
        setUser(null);
    };

    const updateUser = (newUserData) => {
        setUser(newUserData);
        localStorage.setItem("secureChainUser", JSON.stringify(newUserData));
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, updateUser, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);