
import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (arg: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ sidebarOpen, setSidebarOpen }) => {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 z-30">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 -mb-px">
          {/* Hamburger button */}
          <button
            className="text-gray-500 hover:text-gray-600 lg:hidden"
            aria-controls="sidebar"
            aria-expanded={sidebarOpen}
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <span className="sr-only">Open sidebar</span>
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <rect x="4" y="5" width="16" height="2" />
              <rect x="4" y="11" width="16" height="2" />
              <rect x="4" y="17" width="16" height="2" />
            </svg>
          </button>

          <div className="flex items-center ml-auto">
            <div className="relative inline-flex">
              <button
                className="inline-flex justify-center items-center group"
                aria-haspopup="true"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-expanded={dropdownOpen}
              >
                <img className="w-8 h-8 rounded-full" src={user?.avatar} width="32" height="32" alt={user?.name} />
                <div className="flex items-center truncate">
                  <span className="truncate ml-2 text-sm font-medium dark:text-gray-300 group-hover:text-gray-800 dark:group-hover:text-white">{user?.name}</span>
                  <svg className="w-3 h-3 shrink-0 ml-1 fill-current text-gray-400" viewBox="0 0 12 12">
                    <path d="M5.9 9.9L.7 4.7l1.4-1.4 3.8 3.8 3.8-3.8 1.4 1.4z" />
                  </svg>
                </div>
              </button>
              {dropdownOpen && (
                <div 
                  onBlur={() => setDropdownOpen(false)}
                  className="origin-top-right z-10 absolute top-full right-0 min-w-44 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 py-1.5 rounded shadow-lg overflow-hidden mt-1"
                >
                  <div className="pt-0.5 pb-2 px-3 mb-1 border-b border-gray-200 dark:border-gray-700">
                    <div className="font-medium text-gray-800 dark:text-gray-100">{user?.name}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 italic capitalize">{user?.role}</div>
                  </div>
                  <ul>
                    <li>
                      <button
                        className="font-medium text-sm text-primary hover:text-primary-600 flex items-center py-1 px-3 w-full"
                        onClick={() => {
                          logout();
                          setDropdownOpen(false);
                        }}
                      >
                        Sign Out
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
