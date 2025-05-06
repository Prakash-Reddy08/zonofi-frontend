import React, { useEffect, useState } from 'react';
import './layout.scss';
import { Sidebar } from '../sidebar';

export const Layout: React.FC = () => {
  const [viewportWidth, setViewportWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="layout">
      {viewportWidth > 766 && <Sidebar />}
      {/* <div className="layout-content">{renderWrapperComponent()}</div> */}
    </div>
  );
};
