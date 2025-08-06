import React, { useState } from 'react';
import Navigation from './Navigation';

const Layout = ({ children }) => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  return (
    <>
      <Navigation
        showMobileMenu={showMobileMenu}
        setShowMobileMenu={setShowMobileMenu}
      />
      <main className="flex-1">{children}</main>
    </>
  );
};

export default Layout;
