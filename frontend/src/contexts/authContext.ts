import { createContext } from "react";

export interface AuthContextType {
    isAuthenticated: boolean;
    accessToken: string | null;
    login: () => Promise<void>;
    logout: () => void;
    refreshToken: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

