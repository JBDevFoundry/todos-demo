import { Outlet } from 'react-router-dom';

export function AppLayout() {
  return (
    <div className="app">
      <div className="container">
        <Outlet />
      </div>
    </div>
  );
}

