import React from "react";
import './sidebar.scss'
const Sidebar = () => {
    return (
        <div className="sidebar_section">
            <div className="sidebar_topsection">
                <div className="sidebat_top_sec">
                    <ul>
                        <li><span className="icon"><a href="/"><img src="sidebar/custom_setup_backarrow.svg" /></a></span>Tally Sync Setup</li>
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
                        <li className="companies"><a href="/">My Companies</a></li>
                        <li className="sync"><a href="/">Sync History</a></li>
                        <li className="products"><a href="/">Products</a></li>
                        <li className="customers"><a href="/">Customers</a></li>
                        <li className="vouchers"><a href="/">Vouchers</a></li>
                    </ul>
                </div>
                <div className="sidebar_last_sec">
                    <ul>
                        <li className="settings"><a href="/">Settings</a></li>
                        <li className="logout"><a href="/">Logout</a></li>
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
