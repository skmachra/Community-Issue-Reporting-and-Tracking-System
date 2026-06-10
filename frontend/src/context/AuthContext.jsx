"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import api from "@/lib/api";

const AuthContext = createContext();

export const AuthProvider = ({
    children,
}) => {
    const [user, setUser] = useState(null);

    const [loading, setLoading] =
        useState(true);

    const login = (
        token,
        userData
    ) => {
        localStorage.setItem(
            "token",
            token
        );

        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem("token");

        setUser(null);

        window.location.href = "/login";
    };

    useEffect(() => {
        const loadUser = async () => {
            try {
                const token =
                    localStorage.getItem(
                        "token"
                    );

                if (!token) {
                    setLoading(false);
                    return;
                }

                const res =
                    await api.get(
                        "/auth/me"
                    );

                setUser(res.data);
            } catch {
                localStorage.removeItem(
                    "token"
                );
            } finally {
                setLoading(false);
            }
        };

        loadUser();
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                setUser,
                login,
                logout,
                loading,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () =>
    useContext(AuthContext);