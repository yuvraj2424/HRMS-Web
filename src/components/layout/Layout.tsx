import { memo } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Navigation from './Navigation';
import Footer from './Footer';

const Layout = memo(() => {
  return (
    // <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
    //   <Header />
    //   <Navigation />
    //   <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    //     <Outlet />
    //   </main>
    //   <Footer />
    // </div>

    <div className="flex flex-col h-screen">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Navigation />
        <main className="flex-1 bg-gray-50 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>

  );
});

Layout.displayName = 'Layout';

export default Layout;
