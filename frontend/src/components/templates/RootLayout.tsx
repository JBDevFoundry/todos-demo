import { Outlet } from 'react-router-dom';
import { AuthProvider } from '../../contexts/AuthContext.tsx';

export function RootLayout() {
  return (
    <AuthProvider>
      <Outlet />
    </AuthProvider>
  );
}

