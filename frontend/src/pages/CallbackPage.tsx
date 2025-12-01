import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { handleOAuthCallback } from '../utils/oauthCallback';
import { LoadingSpinner } from '../components/atoms/LoadingSpinner';
import { LinkButton } from '../components/atoms/LinkButton';

export function CallbackPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [isPopup] = useState(() => !!window.opener);

  useEffect(() => {
    const code = searchParams.get('code');
    
    if (code) {
      // If in popup, handle immediately without rendering UI
      if (isPopup) {
        console.log('Popup callback detected, processing OAuth...');
        handleOAuthCallback()
          .then(() => {
            console.log('OAuth callback successful in popup');
          })
          .catch(err => {
            console.error('OAuth callback error in popup:', err);
            // Try to send error message to parent
            if (window.opener) {
              window.opener.postMessage({
                type: 'GOOGLE_AUTH_ERROR',
                error: err instanceof Error ? err.message : 'Authentication failed'
              }, window.location.origin);
            }
          });
        return;
      }

      // If in main window, handle with error handling
      handleOAuthCallback(navigate)
        .catch(err => {
          const errorMessage = err instanceof Error ? err.message : 'Failed to authenticate with Google';
          setError(errorMessage);
          console.error('OAuth callback error:', err);
        });
    } else {
      if (!isPopup) {
        setError('No authorization code received');
      } else {
        console.warn('Popup callback but no code parameter found');
      }
    }
  }, [searchParams, navigate, isPopup]);

  // Don't render anything if in popup - it will close automatically
  if (isPopup) {
    return null;
  }

  if (error) {
    return (
      <div className="app">
        <div className="container">
          <h1>Authentication Error</h1>
          <p>{error}</p>
          <LinkButton to="/">Return to Home</LinkButton>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="container">
        <div className="loading-container">
          <LoadingSpinner size="large" />
          <p>Completing authentication...</p>
        </div>
      </div>
    </div>
  );
}

