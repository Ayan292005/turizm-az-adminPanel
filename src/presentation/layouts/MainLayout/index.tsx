import { Outlet } from 'react-router-dom';

import LayoutSidebar from './LayoutSidebar';

function MainLayout() {
  return (
    <div style={{ display: 'flex' }}>
      <LayoutSidebar />
      <Outlet />
    </div>
  );
}

export default MainLayout;
