import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './sidebar.scss';
import { ZO_SVGS } from '../../assets/svg';
import {
  dispatch,
  getSelectedErpType,
  getUserData,
  getWorkspace,
  logOut,
  useAppSelector,
} from '@zonofi/sync-store';

interface SidebarProps {
  setCurrScreen: (screen: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ setCurrScreen }) => {
  const navigate = useNavigate();
  const userData = useAppSelector(getUserData);
  const spaceName = useAppSelector(getWorkspace)?.spaceName;
  const location = useLocation();
  const erpSystemCode = useAppSelector(getSelectedErpType);
  const [version, setVersion] = useState('0.0.0');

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

  // @ts-ignore
  useEffect(() => {
    const loadVersion = async () => {
      // @ts-ignore
      const appVersion = (await window.electron?.getAppVersion?.()) || '0.0.0';
      setVersion(appVersion);
    };
    loadVersion();
  }, []);

  const onLogout = () => {
    // @ts-ignore
    if (!window.electron) {
      console.warn('Electron not available, skipping preference update.');
      dispatch(logOut());
      navigate('/');
      return;
    }
    // @ts-ignore
    window.electron
      .getPreferences()
      .then((pref) => {
        console.log('Preferences Response:', pref);
        // @ts-ignore
        return window.electron.setPreferences({
          ...pref,
          userData: undefined,
        });
      })
      .then((res) => {
        console.log('Preferences updated on logout:', res);
        dispatch(logOut());
        navigate('/');
      })
      .catch((err) => {
        console.error('Error updating preferences on logout:', err);
        dispatch(logOut());
        navigate('/');
      });
  };

  return (
    <div className="sidebar_section">
      <div className="sidebar_topsection">
        <div className="sidebat_top_sec">
          <ul>
            <li>
              <span className="iconBackArrow">
                <img
                  src={ZO_SVGS.BackArrow}
                  alt="Back to Syncfile"
                  onClick={() => navigate('/syncfile')}
                  style={{ cursor: 'pointer' }}
                />
              </span>
            </li>
            <li>
              {erpSystemCode === 'TALLY' ? 'Tally Sync Setup' : 'Custom Setup'}
            </li>
          </ul>
        </div>
        {/* <div className="sidebar_userDetails">
          <div className="icon">
            <div className="avatar">
              {userData?.firstName || userData?.lastName
                ? getInitials(userData?.firstName, userData?.lastName)
                : 'U'}
            </div>
          </div>
          <h3 className="name">{spaceName || userData.firstName}</h3>
          <p className="email">{userData.email}</p>
          <p className="mobile">{userData.mobile?.replace(/^0/, '+')}</p>
        </div> */}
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

            {/* Reordered list items */}
            {/* <li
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
              className={`pricelist ${
                isActive('/home?screen=pricelist') ? 'active' : ''
              }`}
            >
              <a
                onClick={() =>
                  handleNavigation('pricelist', '/home?screen=pricelist')
                }
              >
                Price List
              </a>
            </li> */}
            {/* <li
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
            </li> */}

            {/* <li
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
              className={`trialBalance ${
                isActive('/home?screen=trialBalance') ? 'active' : ''
              }`}
            >
              <a
                onClick={() =>
                  handleNavigation('trialBalance', '/home?screen=trialBalance')
                }
              >
                Trial Balance
              </a>
            </li> */}

            {erpSystemCode === 'CUSTOM' && (
              <li
                className={`orderInbound ${
                  isActive('/home?screen=orderInbound') ? 'active' : ''
                }`}
              >
                <a
                  onClick={() =>
                    handleNavigation(
                      'orderInbound',
                      '/home?screen=orderInbound'
                    )
                  }
                >
                  Order Inbound
                </a>
              </li>
            )}

            <li
              className={`salesOrders ${
                isActive('/home?screen=salesOrders') ? 'active' : ''
              }`}
            >
              <a
                onClick={() =>
                  handleNavigation('salesOrders', '/home?screen=salesOrders')
                }
              >
                Sales Orders
              </a>
            </li>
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
        <p>v{version}</p>
        <p>© {new Date().getFullYear()} Zono Tradetech</p>
      </div>
    </div>
  );
};
