import React, { useState } from "react";
import "./sync-history.scss";

interface History {
    date: string;
    company: string;
    products: string;
    customers: string;
    vouchers: string;
    status: string;
}


export const Synchistory = () => {
    const [syncFrequency, setSyncFrequency] = useState<string>("Todays Sync");
    const historys: History[] = [
        {
            date: "10/10/2024 10:32 AM",
            company: "Tally_account_connection 1",
            products: "10/10",
            customers: "10/10",
            vouchers: "10/10",
            status: "Processing...",
        },
        {
            date: "10/10/2024 10:32 AM",
            company: "Tally_account_connection 2",
            products: "10/10",
            customers: "10/10",
            vouchers: "10/10",
            status: "Processed",
        },
        {
            date: "10/10/2024 10:32 AM",
            company: "Tally_account_connection 3",
            products: "10/10",
            customers: "10/10",
            vouchers: "10/10",
            status: "Processed",
        },
        {
            date: "10/10/2024 10:32 AM",
            company: "Tally_account_connection 4",
            products: "10/10",
            customers: "10/10",
            vouchers: "10/10",
            status: "Processed",
        },
        {
            date: "10/10/2024 10:32 AM",
            company: "Tally_account_connection 5",
            products: "10/10",
            customers: "10/10",
            vouchers: "10/10",
            status: "Processed",
        },
    ];

    return (
        <div className="masters">
            <div className="masters_top_sec">
                <div className="tally_logo">
                    <img src="companies/Tally_logo.svg" alt="Tally Logo" />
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
                                    <img src="companies/Vector.svg" alt="Online Icon" />
                                </span>
                                Online
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="history_list_sec">
                <div className="heading">
                    <div className="left">
                        {/* <h2>Products</h2> */}
                        <p>Sync History</p>
                    </div>
                    <div className="right">
                        <select
                            id="syncFrequency"
                            value={syncFrequency}
                            onChange={(e) => setSyncFrequency(e.target.value)}
                        >
                            <option value="Todays Sync">Todays Sync</option>
                            <option value="Yesterday Sync">Yesterday Sync</option>
                        </select>
                    </div>
                </div>
                <div className="history_list">

                    <table cellPadding={0} cellSpacing={0}>
                        <thead>
                            <tr>
                                <th style={{ paddingLeft: '20px' }}>Date</th>
                                <th>Company</th>
                                <th>Products</th>
                                <th>Customers</th>
                                <th>Vouchers</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {historys.map((history, index) => (
                                <tr key={history.date}>
                                    <td style={{ paddingLeft: '20px' }}>{history.date}</td>
                                    <td style={{ fontWeight: 600 }}>{history.company}</td>
                                    <td className="products">{history.products}</td>
                                    <td className="customers">{history.customers}</td>
                                    <td className="vouchers">{history.vouchers}</td>
                                    <td>
                                        <div className={`status ${history.status.toLowerCase()}`}>{history.status}</div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>

                </div>
            </div>


        </div>
    );
};
