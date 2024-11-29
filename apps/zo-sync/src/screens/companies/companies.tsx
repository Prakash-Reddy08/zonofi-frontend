import React, { useState } from "react";
import "./companies.scss";
import { ZO_SVGS } from "../../assets/svg";
import { ZO_SYNC_PNGS } from "../../assets/png";

export const Companies = () => {
    const [selectedCompanies, setSelectedCompanies] = useState<string[]>([]);
    const [isSelectAll, setIsSelectAll] = useState(false);

    const companiesList = [
        {
            id: "TA",
            name: "Tally_account_connection 1",
            gstNumber: "36EGJLI7851Q8Z9",
            lastSync: "Thursday, 14 November 2024 4:49 PM",
            status: "Disconnected",
        },
        {
            id: "AC",
            name: "Tally_account_connection 2",
            gstNumber: "36YYRTF3161C4Z6",
            lastSync: "Friday, 15 November 2024 10:12 AM",
            status: "Connected",
        },
    ];

    const handleCompanySelect = (id: string) => {
        setSelectedCompanies((prev) =>
            prev.includes(id) ? prev.filter((companyId) => companyId !== id) : [...prev, id]
        );
    };

    const handleSelectAll = () => {
        if (isSelectAll) {
            setSelectedCompanies([]);
        } else {
            setSelectedCompanies(companiesList.map((company) => company.id));
        }
        setIsSelectAll(!isSelectAll);
    };

    return (
        <div className="companies">
            {/* Top Section */}
            <div className="companies_top_sec tally_header">
                <div className="tally_logo">
                    <img src={ZO_SVGS.TallyLogo} alt="Tally Logo" />
                </div>
                <div className="tallyconnect_online">
                    <ul>
                        <li>
                            <a href="/">
                                <span className="connecticon">connect icon</span>Tally Connected
                            </a>
                            <span className="pipeline">|</span>
                        </li>
                        <li>
                            <a href="/">
                                <span className="onlineicon">
                                    <img src={ZO_SVGS.Vector} alt="Online Icon" />
                                </span>
                                Online
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="companies_top_sec custom_header">
                <div className="custom_logo">
                    <img width={46} src={ZO_SYNC_PNGS.FolderLogo} alt="Custom Logo" /> <span>Custom Setup</span>
                </div>
                <div className="tallyconnect_online">
                    <ul>
                        <li>
                            <a href="/">
                                <span className="onlineicon">
                                    <img src={ZO_SVGS.Vector} alt="Online Icon" />
                                </span>
                                Online
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Header Section */}
            <div className="companies-head">
                <div className="head_left">
                    <h2>{selectedCompanies.length} Companies Selected</h2>
                    <p>The following accounts are fetched from Tally. You can sync them to keep updated.</p>
                </div>
                <div className="head_right">
                    <ul>
                        <li className="selectall">
                            <input
                                type="checkbox"
                                id="selectAll"
                                className="custom-checkbox"
                                checked={isSelectAll}
                                onChange={handleSelectAll}
                            />
                            <label htmlFor="selectAll" style={{ cursor: "pointer" }}>
                                Select All
                            </label>
                        </li>
                        <li className="syncnow">
                            <button>Sync Now</button>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Companies List */}
            <div className="companies_list">
                <ul>
                    {companiesList.map((company) => (
                        <li key={company.id}
                            className={`company-item ${company.status === "Connected" ? "connected" : "disconnected"}`} >
                            <div className="item_left_sec">
                                <div className="name">
                                    <input
                                        type="checkbox"
                                        id={company.id}
                                        className="custom-checkbox"
                                        checked={selectedCompanies.includes(company.id)}
                                        onChange={() => handleCompanySelect(company.id)}
                                    />
                                    <label htmlFor={company.id} className="custom-label">
                                        <span>{company.id}</span>
                                    </label>
                                </div>
                                <div className="title">
                                    <h2>{company.name}</h2>
                                    <p>GST Number: {company.gstNumber}</p>
                                    <p>Last Sync: {company.lastSync}</p>
                                </div>
                            </div>
                            <div className="status_sec"><span className="statusicon">.</span>{company.status}</div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};