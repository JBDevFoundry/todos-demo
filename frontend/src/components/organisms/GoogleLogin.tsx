import { useAuth } from "../../contexts/useAuth";
import { Button } from "../atoms/Button";

export function GoogleLogin() {
    const { isAuthenticated, login, logout } = useAuth();

    if (isAuthenticated) {
        return (
            <div className="google-login">
                <Button onClick={logout} variant="secondary">
                    Logout from Google
                </Button>
            </div>
        );
    }

    return (
        <div className="google-login">
            <Button onClick={login} variant="primary">
                Sign in with Google
            </Button>
            <p className="login-hint">
                Sign in to sync with Google Workspace
            </p>
        </div>
    )
}