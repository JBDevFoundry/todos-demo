const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api';

export interface AuthUrlResponse {
    authUrl: string;
}

export interface TokenResponse {
    accessToken: string;
    refreshToken?: string;
    expiryDate?: number;
}

export async function getAuthUrl(): Promise<AuthUrlResponse> {
    const response = await fetch(`${API_URL}/google/auth/google`);
    
    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.error || 'Failed to get auth URL');
    }
    
    return response.json();
}

export async function getCallbackTokens(code: string): Promise<TokenResponse> {
    const response = await fetch(`${API_URL}/google/auth/google/callback?code=${code}`);
    
    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.error || 'Failed to exchange code for tokens');
    }
    
    return response.json();
}

export async function getRefreshAccessToken(refreshToken: string): Promise<TokenResponse> {
    const response = await fetch(`${API_URL}/google/auth/google/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken })
    });
    
    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.error || 'Failed to refresh token');
    }
    
    return response.json();
}

