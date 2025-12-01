import { getCallbackTokens } from '../api/googleAuth';
import type { NavigateFunction } from 'react-router-dom';

export function handleOAuthCallback(navigate?: NavigateFunction): Promise<void> {
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');

    if (!code) {
        return Promise.reject(new Error('No authorization code received'));
    }

    return getCallbackTokens(code)
        .then(data => {
            if (!data.refreshToken) {
                throw new Error('Refresh token not received from OAuth callback');
            }

            if (window.opener) {
                // Popup window - send message and close immediately
                window.opener.postMessage({
                    type: 'GOOGLE_AUTH_SUCCESS',
                    accessToken: data.accessToken,
                    refreshToken: data.refreshToken
                }, window.location.origin);
                // Close immediately without waiting
                window.close();
            } else {
                // Main window - store tokens and navigate
                localStorage.setItem('google_access_token', data.accessToken);
                localStorage.setItem('google_refresh_token', data.refreshToken);
                if (navigate) {
                    navigate('/');
                } else {
                    window.location.href = '/';
                }
            }
        })
        .catch(error => {
            console.error('OAuth callback error:', error);
            // Show error to user if in main window
            if (!window.opener) {
                alert('Failed to authenticate with Google. Please try again.');
                if (navigate) {
                    navigate('/');
                } else {
                    window.location.href = '/';
                }
            }
            throw error;
        });
}