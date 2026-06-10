import { useState, type ReactNode } from "react";
import {
    clearAuthToken,
    getAuthToken,
    setAuthToken,
} from "../api/auth/token";
import { UserContext } from "./userContext";
import type { User } from "../utills/types";

const DEMO_USER: User = {
    firstName: "Demo",
    lastName: "User",
    email: "demo@example.com",
    phone: "+1 555 0100",
    exponentJobTitle: "Storybook Starter",
    exponentLocation: "Local Demo",
};

export function UserContextProvider({ children }: { children: ReactNode }) {
    const [user, setUserState] = useState<User | null>(() =>
        getAuthToken() ? DEMO_USER : null
    );
    const [token, setTokenState] = useState<string | null>(() => getAuthToken());

    const setUser = (nextUser: User | null) => {
        setUserState(nextUser);
    };

    const setToken = (nextToken: string | null) => {
        setTokenState(nextToken);

        if (nextToken) {
            setAuthToken(nextToken);
            setUserState(DEMO_USER);
        } else {
            clearAuthToken();
            setUserState(null);
        }
    };

    const logout = async () => {
        setUserState(null);
        setToken(null);
    };

    return (
        <UserContext.Provider
            value={{
                user,
                token,
                isAuthenticated: Boolean(token && user),
                isLoading: false,
                setUser,
                setToken,
                logout,
            }}
        >
            {children}
        </UserContext.Provider>
    );
}
