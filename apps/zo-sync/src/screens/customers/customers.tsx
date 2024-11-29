import React, { useState } from "react";
import "./customers.scss";

interface Customer {
    customerid: string;
    customername: string;
    status: string;
}

export const Customers = () => {
    const [syncFrequency, setSyncFrequency] = useState<string>("Todays Sync");
    const customers: Customer[] = [
        {
            customerid: "38384983",
            customername: "Aditya Pvt Ltd",
            status: "Processed",
        },
        {
            customerid: "58392942",
            customername: "Hindustan Pvt Ltd",
            status: "Processing...",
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

            <div className="customer_list_sec">
                <div className="heading">
                    <div className="left">
                        {/* <h2>Customers</h2> */}
                        <p>{customers.length} customers found</p>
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
                <div className="customer_list">
                    <table>
                        <thead>
                            <tr>
                                <th style={{ paddingLeft: '20px' }}>S.No</th>
                                <th>Customer ID</th>
                                <th>Customer Name</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        {customers.length > 0 ? (
                            <tbody>
                                {customers.map((customer, index) => (
                                    <tr key={customer.customerid}>
                                        <td style={{ paddingLeft: '20px' }}>{index + 1}</td>
                                        <td>{customer.customerid}</td>
                                        <td style={{ fontWeight: 600 }}>{customer.customername}</td>
                                        <td>
                                            <div className={`status ${customer.status.toLowerCase()}`}>{customer.status}</div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        ) : (
                            <tr>
                                <td className="nocustomer_found" colSpan={5}><span className="icon"><img src="companies/NoCustomers_icon.svg" alt="Online Icon" /></span>No customers found</td>
                            </tr>
                        )}
                    </table>
                </div>
            </div>
        </div>
    );
};
