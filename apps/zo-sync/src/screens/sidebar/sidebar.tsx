import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './sidebar.scss';
import { ZO_SVGS } from '../../assets/svg';
import {
  dispatch,
  getSelectedErpType,
  getUserData,
  logOut,
  useAppSelector,
} from '@zonofi/sync-store';

interface SidebarProps {
  setCurrScreen: (screen: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ setCurrScreen }) => {
  const navigate = useNavigate();
  const userData = useAppSelector(getUserData);
  const location = useLocation();
  const erpSystemCode = useAppSelector(getSelectedErpType);

  const handleNavigation = (screen: string, route: string) => {
    setCurrScreen(screen);
    navigate(route);
  };

  const isActive = (route: string) => {
    const searchParams = new URLSearchParams(location.search);
    return searchParams.get('screen') === route.split('=').pop();
  };

  const getInitials = (firstName: string, lastName: string) => {
    if (firstName) {
      return firstName.slice(0, 2).toUpperCase();
    } else {
      return lastName.slice(0, 2).toUpperCase();
    }
  };

  const onLogout = () => {
    dispatch(logOut());
    // @ts-ignore
    window.electron?.getPreferences()?.then((pref) => {
      console.log('Preferences Response:', pref);
      // @ts-ignore
      window.electron
        .setPreferences({
          ...pref,
          userData: undefined,
        })
        .then((res) => {
          console.log('Preferences updated on logout:', res);
          navigate('/');
        })
        .catch((err) => {
          console.error('Error updating preferences on logout:', err);
        });
    });
  };

  useEffect(() => {}, []);

  return (
    <div className="sidebar_section">
      <div className="sidebar_topsection">
        <div className="sidebat_top_sec">
          <ul>
            <li>
              <span className="icon">
                <img
                  src={ZO_SVGS.BackArrow}
                  alt="Back to Syncfile"
                  onClick={() => navigate('/syncfile')}
                  style={{ cursor: 'pointer' }}
                />
              </span>
              {erpSystemCode === 'TALLY' ? 'Tally Sync Setup' : 'Custom Setup'}
            </li>
          </ul>
        </div>
        <div className="sidebar_userDetails">
          <div className="icon">
            <div className="avatar">
              {userData?.firstName || userData?.lastName
                ? getInitials(userData?.firstName, userData?.lastName)
                : 'U'}
            </div>
          </div>
          <h3 className="name">{userData.firstName || userData.lastName}</h3>
          <p className="email">{userData.email}</p>
          <p className="mobile">{userData.mobile?.replace(/^0/, '+')}</p>
        </div>
        <div className="sidebar_mid_sec">
          <ul>
            {erpSystemCode === 'TALLY' && (
              <li
                className={`companies ${
                  isActive('/home?screen=companies') ? 'active' : ''
                }`}
              >
                <a
                  onClick={() =>
                    handleNavigation('companies', '/home?screen=companies')
                  }
                >
                  My Companies
                </a>
              </li>
            )}

            <li
              className={`sync ${
                isActive('/home?screen=syncHistory') ? 'active' : ''
              }`}
            >
              <a
                onClick={() =>
                  handleNavigation('syncHistory', '/home?screen=syncHistory')
                }
              >
                Sync History
              </a>
            </li>
            <li
              className={`products ${
                isActive('/home?screen=products') ? 'active' : ''
              }`}
            >
              <a
                onClick={() =>
                  handleNavigation('products', '/home?screen=products')
                }
              >
                Products
              </a>
            </li>
            <li
              className={`customers ${
                isActive('/home?screen=customers') ? 'active' : ''
              }`}
            >
              <a
                onClick={() =>
                  handleNavigation('customers', '/home?screen=customers')
                }
              >
                Customers
              </a>
            </li>
            <li
              className={`ledgers ${
                isActive('/home?screen=ledgers') ? 'active' : ''
              }`}
            >
              <a
                onClick={() =>
                  handleNavigation('ledgers', '/home?screen=ledgers')
                }
              >
                Ledgers
              </a>
            </li>
            <li
              className={`invoices ${
                isActive('/home?screen=invoices') ? 'active' : ''
              }`}
            >
              <a
                onClick={() =>
                  handleNavigation('invoices', '/home?screen=invoices')
                }
              >
                Invoices
              </a>
            </li>
            {/* <li
              className={`vouchers ${
                isActive('/home?screen=vouchers') ? 'active' : ''
              }`}
            >
              <a
                onClick={() =>
                  handleNavigation('vouchers', '/home?screen=vouchers')
                }
              >
                Vouchers
              </a>
            </li> */}
          </ul>
        </div>
        <div className="sidebar_last_sec">
          <ul>
            <li
              className={`settings ${
                isActive('/home?screen=settings') ? 'active' : ''
              }`}
            >
              <a
                onClick={() =>
                  handleNavigation('settings', '/home?screen=settings')
                }
              >
                Settings
              </a>
            </li>
            <li className="logout">
              <a onClick={onLogout}>Logout</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="sidebar_bottomsection">
        <p>© 2024 Zono Tradetech</p>
        <p>v1.2</p>
      </div>
    </div>
  );
};
