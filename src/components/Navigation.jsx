import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Users, FolderOpen, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Navigation = ({ showMobileMenu, setShowMobileMenu }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => {
    if (path === '/dashboard') {
      return (
        location.pathname === '/dashboard' ||
        location.pathname.startsWith('/clients')
      );
    }
    return location.pathname.startsWith(path);
  };

  const navItems = [
    { path: '/dashboard', label: 'Clients', icon: Users },
    { path: '/projects', label: 'Projects', icon: FolderOpen },
  ];

  return (
    <>
      {/* Desktop Navigation */}
      <nav
        className="bg-white shadow-sm border-b hidden md:block"
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-8">
              <Link to="/" className="text-xl font-bold text-gray-900">
                ClientPro
              </Link>
              <div className="flex space-x-6">
                {navItems.map(({ path, label, icon: Icon }) => (
                  <Link
                    key={path}
                    to={path}
                    className={`px-3 py-2 text-sm font-medium transition-colors flex items-center ${
                      isActive(path)
                        ? 'text-blue-600 hover:text-blue-700'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                    aria-label={`Go to ${label.toLowerCase()}`}
                  >
                    <Icon className="w-4 h-4 mr-2" />
                    {label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Welcome, {user.name}
              </span>
              <button
                onClick={handleLogout}
                className="text-gray-600 hover:text-red-600 transition-colors"
                aria-label="Log out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav
        className="bg-white shadow-sm border-b md:hidden"
        role="navigation"
        aria-label="Mobile navigation"
      >
        <div className="px-4 py-3 flex justify-between items-center">
          <Link to="/" className="text-xl font-bold text-gray-900">
            ClientPro
          </Link>
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="text-gray-600 hover:text-gray-900"
            aria-label="Toggle mobile menu"
            aria-expanded={showMobileMenu}
          >
            {showMobileMenu ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
        {showMobileMenu && (
          <div className="border-t bg-white">
            <div className="px-4 py-2 space-y-2">
              {navItems.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  onClick={() => setShowMobileMenu(false)}
                  className={`w-full text-left px-3 py-2 text-sm font-medium flex items-center ${
                    isActive(path)
                      ? 'text-blue-600 hover:text-blue-700'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {label}
                </Link>
              ))}
              <hr className="my-2" />
              <div className="px-3 py-2 text-sm text-gray-600">
                Welcome, {user.name}
              </div>
              <button
                onClick={() => {
                  setShowMobileMenu(false);
                  handleLogout();
                }}
                className="w-full text-left text-red-600 hover:text-red-700 px-3 py-2 text-sm font-medium flex items-center"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Log out
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navigation;
