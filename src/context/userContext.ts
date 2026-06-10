import { createContext, useContext } from "react";
import type { User } from "../utills/types";

export interface UserContextType {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    setUser: (user: User | null) => void;
    setToken: (token: string | null) => void;
    logout: () => Promise<void>;
}

const defaultContextState: UserContextType = {
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
    setUser: () => { },
    setToken: () => { },
    logout: async () => { },
};

export const UserContext = createContext<UserContextType>(defaultContextState);

export const useUserContext = (): UserContextType => {
    return useContext(UserContext);
};
