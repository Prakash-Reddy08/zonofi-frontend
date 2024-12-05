import React, { useState } from "react";
import "./vouchers.scss";
import { ZO_SVGS } from "../../assets/svg";

interface Voucher {
    sku: string;
    name: string;
    company: string;
    status: string;
}


export const Vouchers = () => {
    const [syncFrequency, setSyncFrequency] = useState<string>("Todays Sync");
    const vouchers: Voucher[] = [
        // {
        //     sku: "715132528756",
        //     name: "Chatpata Chat Masala Powder - 50 Gms",
        //     company: "Tally_account_connection 1",
        //     status: "Processed",
        // },
        // {
        //     sku: "715132528757",
        //     name: "Chunky Chat Masala - 100 Gms",
        //     company: "Tally_account_connection 2",
        //     status: "Processing...",
        // },
        // {
        //     sku: "715132528758",
        //     name: "Masala Powder Sprinkler - 100 Gms - Can",
        //     company: "Tally_account_connection 3",
        //     status: "Failed",
        // },
        // {
        //     sku: "715132528758",
        //     name: "Chatpata Chat Masala Powder - 200 Gms",
        //     company: "Tally_account_connection 4",
        //     status: "Processed",
        // },
    ];

    return (
        <div className="masters">
            <div className="masters_top_sec">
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

            <div className="voucher_list_sec">
                <div className="heading">
                    <div className="left">
                        {/* <h2>Vouchers</h2> */}
                        <p>{vouchers.length} vouchers found</p>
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
                <div className="voucher_list">

                    <table>
                        <thead>
                            <tr>
                                <th style={{ paddingLeft: '20px' }}>S.No</th>
                                <th>Company</th>
                                <th>Voucher Name</th>
                                <th>SKU</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        {vouchers.length > 0 ? (
                            <tbody>
                                {vouchers.map((voucher, index) => (
                                    <tr key={voucher.sku}>
                                        <td style={{ paddingLeft: '20px' }}>{index + 1}</td>
                                        <td>{voucher.company}
                                            {voucher.status === "Failed" && (
                                                <span className="error-message failed">Could not process this record</span>
                                            )}
                                        </td>
                                        <td style={{ fontWeight: 600 }}>{voucher.name}</td>
                                        <td>{voucher.sku}</td>
                                        <td>
                                            <div className={`status ${voucher.status.toLowerCase()}`}>{voucher.status}</div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        ) : (
                            <tr>
                                <td className="noproduct_found" colSpan={5}><span className="icon"><img src={ZO_SVGS.NoProductIcon} alt="Online Icon" /></span>No vouchers found</td>
                            </tr>
                        )}
                    </table>

                </div>
            </div>


        </div>
    );
};
