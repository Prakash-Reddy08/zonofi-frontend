import React from "react";
import { useNavigate } from "react-router-dom";
import "./sidebar.scss";

interface SidebarProps {
  setCurrScreen: React.Dispatch<React.SetStateAction<string>>;
}

const Sidebar: React.FC<SidebarProps> = ({ setCurrScreen }) => {
  const navigate = useNavigate();

  return (
    <div className="sidebar_section">
      <div className="sidebar_topsection">
        <div className="sidebat_top_sec">
          <ul>
            <li>
              <span className="icon">
                <img
                  src="sidebar/custom_setup_backarrow.svg"
                  alt="Back to Syncfile"
                  onClick={() => navigate("/syncfile")}
                  style={{ cursor: "pointer" }}
                />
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
              <a href="#" onClick={() => setCurrScreen("companies")}>
                <span className="icon">
                  <img src="sidebar/myCompany_icon.svg" />
                </span>
                My Companies
              </a>
            </li>
            <li className="sync">
              <a href="#" onClick={() => setCurrScreen("syncHistory")}>
                <span className="icon">
                  <img src="sidebar/myCompany_icon.svg" />
                </span>
                Sync History
              </a>
            </li>
            <li className="products">
              <a href="#" onClick={() => setCurrScreen("products")}>
                <span className="icon">
                  <img src="sidebar/masters_icon.svg" />
                </span>
                Products
              </a>
            </li>
            <li className="customers">
              <a href="#" onClick={() => setCurrScreen("customers")}>
                <span className="icon">
                  <img src="sidebar/masters_icon.svg" />
                </span>
                Customers
              </a>
            </li>
            <li className="vouchers">
              <a href="#">Vouchers</a>
            </li>
          </ul>
        </div>
        <div className="sidebar_last_sec">
          <ul>
            <li className="settings">
              <a href="#" onClick={() => setCurrScreen("settings")}>
                <span className="icon">
                  <img src="sidebar/Settings_icon.svg" />
                </span>
                Settings
              </a>
            </li>
            <li className="logout">
              <a href="/">
                <span className="icon">
                  <img src="sidebar/logout_icon.svg" />
                </span>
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

export default Sidebar;
