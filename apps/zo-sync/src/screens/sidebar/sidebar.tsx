import React from 'react';
import { useNavigate } from 'react-router-dom';
import './sidebar.scss';
import { ZO_SVGS } from "../../assets/svg";

interface SidebarProps {
  setCurrScreen: React.Dispatch<React.SetStateAction<string>>;
}

export const Sidebar: React.FC<SidebarProps> = ({ setCurrScreen }) => {
  const navigate = useNavigate();

  return (
    <div className="sidebar_section">
      <div className="sidebar_topsection">
        <div className="sidebat_top_sec">
          <ul>
            <li>
              <span className="icon">
                <img src={ZO_SVGS.BackArrow} alt="Back to Syncfile"
                  onClick={() => navigate('/syncfile')}
                  style={{ cursor: 'pointer' }} />
              </span>
              Tally Sync Setup
            </li>
          </ul>
        </div>
        <div className="sidebar_userDetails">
          <div className="icon">NH</div>
          <h3 className="name">Sridhar Enterprises</h3>
          <p className="email">Sirdhar.e1@sridhar.com</p>
          <p className="mobile">+91 9483483343</p>
        </div>
        <div className="sidebar_mid_sec">
          <ul>
            <li className="companies">
              <a onClick={() => setCurrScreen('companies')}>

                My Companies
              </a>
            </li>
            <li className="sync">
              <a onClick={() => setCurrScreen('syncHistory')}>

                Sync History
              </a>
            </li>
            <li className="products">
              <a onClick={() => setCurrScreen('products')}>

                Products
              </a>
            </li>
            <li className="customers">
              <a onClick={() => setCurrScreen('customers')}>

                Customers
              </a>
            </li>
            <li className="vouchers">
              <a>Vouchers</a>
            </li>
          </ul>
        </div>
        <div className="sidebar_last_sec">
          <ul>
            <li className="settings">
              <a onClick={() => setCurrScreen('settings')}>

                Settings
              </a>
            </li>
            <li className="logout">
              <a href="/">

                Logout
              </a>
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
