import { useState, type ReactNode } from "react";
import { AuthContext } from "./authContext";
import { getAuthUrl, getRefreshAccessToken as refreshTokenAPI } from "../api/googleAuth";

export function AuthProvider({ children }: { children: ReactNode }) {
    const [accessToken, setAccessToken] = useState<string | null>(
        localStorage.getItem('google_access_token')
    );
    const [refreshToken, setRefreshToken] = useState<string | null>(
        localStorage.getItem('google_refresh_token')
    );

    const login = async () => {
        try {
            const { authUrl } = await getAuthUrl();
            const popup = window.open(
                authUrl,
                'Google Auth',
                'width=500,height=600'
            );

            const messageListener = async (event: MessageEvent) => {
                if (event.origin !== window.location.origin) return;
                if (event.data.type === 'GOOGLE_AUTH_SUCCESS') {
                    const { accessToken: token, refreshToken: rToken } = event.data;

                    localStorage.setItem('google_access_token', token);
                    localStorage.setItem('google_refresh_token', rToken);
                    setAccessToken(token);
                    setRefreshToken(rToken);

                    popup?.close();
                    window.removeEventListener('message', messageListener);
                }
            };

            window.addEventListener('message', messageListener);
        } catch (error) {
            console.error('Login error:', error);
            throw error;
        }
    };

    const logout = () => {
        localStorage.removeItem('google_access_token');
        localStorage.removeItem('google_refresh_token');
        setAccessToken(null);
        setRefreshToken(null);
    };

    const refreshAccessToken = async () => {
        if (!refreshToken) {
            throw new Error('No refresh token available');
        }

        try {
            const { accessToken: newToken } = await refreshTokenAPI(refreshToken);
            localStorage.setItem('google_access_token', newToken);
            setAccessToken(newToken);
        } catch (error) {
            console.error('Token refresh error:', error);
            logout();
            throw error;
        }
    }

    const authContextValue = {
        isAuthenticated: !!accessToken,
        accessToken,
        login,
        logout,
        refreshToken: refreshAccessToken
    };
    
    return (
        <AuthContext.Provider value={authContextValue}>
            {children}
        </AuthContext.Provider>
    );
}