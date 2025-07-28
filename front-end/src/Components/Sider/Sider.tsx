import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

import MenuIcon from '@mui/icons-material/Menu';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import VikiLogo from '../../assets/icons/Powered By Viki.png';
import Optima from '../../assets/icons/optima2.png';
import OptimaIcon from '../../assets/icons/optimaIcon.png'
import VikiIcon from '../../assets/icons/vikiIcon.png'
export type Route = {
  key: string;
  path: string;
  label: string;
  icon?: React.ReactNode;
  children?: Route[];
};

type SiderProps = {
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  routes: Route[];
};

const SiderMain: React.FC<SiderProps> = ({ collapsed, setCollapsed, routes }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [activeMenu, setActiveMenu] = useState<string>('');
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {
    const currentPath = location.pathname;

    let found = false;

    for (const route of routes) {
      if (route.children) {
        const matchedChild = route.children.find((child) => child.path === currentPath);
        if (matchedChild) {
          setActiveMenu(matchedChild.label);
          setOpenMenu(route.label);
          found = true;
          break;
        }
      }
      if (route.path === currentPath) {
        setActiveMenu(route.label);
        setOpenMenu(null);
        found = true;
        break;
      }
    }

    if (!found) {
      setActiveMenu('');
      setOpenMenu(null);
    }
  }, [location.pathname, routes]);

  // Auto-collapse on small screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setCollapsed(true);
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, [setCollapsed]);

  const handleClick = (route: Route) => {
    if (route.children) {
      setOpenMenu((prev) => (prev === route.label ? null : route.label));
      setActiveMenu(route.label);
    } else {
      navigate(route.path);
      setActiveMenu(route.label);
      setOpenMenu(null);
    }
  };

  const isRouteActive = (route: Route) =>
    route.label === activeMenu || route.children?.some((child) => child.label === activeMenu);

  const isRouteOpen = (label: string) => openMenu === label;

  return (
    <div
      className={`bg-mainBackground border-r h-screen border-gray-200 transition-all duration-300
        ${collapsed ? 'w-27 sm:w-24' : 'w-56 md:w-70 lg:w-72'} flex flex-col pr-10  `}
    >
      <div className="flex justify-center items-center relative top-3 sm:top-5">
        <img
          src={collapsed ? OptimaIcon : Optima}
          alt="Optima Logo"
          className={`${collapsed ? 'w-8' : 'w-40 md:w-40'} transition-all duration-300`}
        />
      </div>

      <div className="flex items-center justify-end p-2 sm:p-4 h-12 sm:h-14 flex-shrink-0 mt-2 sm:mt-4">
        <button onClick={() => setCollapsed(!collapsed)}>
          <MenuIcon className="text-white" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-1">
        {routes.map((route) => (
          <div key={route.key}>
            <div
              onClick={() => handleClick(route)}
              className={`flex items-center cursor-pointer px-3 py-2 my-1 mx-1 rounded-lg transition 
                ${isRouteActive(route)
                  ? 'bg-gradient-to-r from-[#99B9E6] to-[#3C70B2] text-white font-semibold rounded-md'
                  : 'hover:bg-[#99B9E6] text-white'
                }`}
            >
              <div className="mr-2">{route.icon}</div>
              {!collapsed && <span className="flex-1 text-xs sm:text-sm">{route.label}</span>}
              {!collapsed && route.children && (
                <div className="ml-2">
                  {isRouteOpen(route.label) ? <ExpandLess fontSize="small" /> : <ExpandMore fontSize="small" />}
                </div>
              )}
            </div>

            {!collapsed && route.children && (
              <div
                className={`ml-4 overflow-hidden transition-all duration-700 ease-in-out
                  ${isRouteOpen(route.label) ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                {route.children.map((child) => (
                  <div
                    key={child.key}
                    onClick={() => {
                      setActiveMenu(child.label);
                      navigate(child.path);
                    }}
                    className={`flex items-center cursor-pointer px-3 py-2 my-1 mr-1 rounded-md transition
                      ${activeMenu === child.label
                        ? 'bg-[#3976BC] text-white font-semibold rounded-md'
                        : 'hover:bg-[#3976BC] text-white rounded-md'
                      }`}
                  >
                    <div className="mr-2">{child.icon}</div>
                    <span className="flex-1 text-xs sm:text-sm">{child.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex-shrink-0 text-center text-xs sm:text-sm text-black font-semibold py-1 flex items-center justify-center mb-4 sm:mb-6">
        <img src={collapsed ? VikiIcon : VikiLogo} alt="VIKI.AI Logo" className={`${collapsed ? 'w-4' : 'w-16'}`} />
      </div>
    </div>
  );
};

export default SiderMain;
