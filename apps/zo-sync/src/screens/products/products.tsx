import React, { useState } from "react";
import "./products.scss";
import { ZO_SVGS } from "../../assets/svg";

interface Product {
    sku: string;
    name: string;
    company: string;
    status: string;
}


export const Products = () => {
    const [syncFrequency, setSyncFrequency] = useState<string>("Todays Sync");
    const products: Product[] = [
        {
            sku: "715132528756",
            name: "Chatpata Chat Masala Powder - 50 Gms",
            company: "Tally_account_connection 1",
            status: "Processed",
        },
        {
            sku: "715132528757",
            name: "Chunky Chat Masala - 100 Gms",
            company: "Tally_account_connection 2",
            status: "Processing...",
        },
        {
            sku: "715132528758",
            name: "Masala Powder Sprinkler - 100 Gms - Can",
            company: "Tally_account_connection 3",
            status: "Failed",
        },
        {
            sku: "715132528758",
            name: "Chatpata Chat Masala Powder - 200 Gms",
            company: "Tally_account_connection 4",
            status: "Processed",
        },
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

            <div className="product_list_sec">
                <div className="heading">
                    <div className="left">
                        {/* <h2>Products</h2> */}
                        <p>{products.length} products found</p>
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
                <div className="product_list">

                    <table>
                        <thead>
                            <tr>
                                <th style={{ paddingLeft: '20px' }}>S.No</th>
                                <th>Company</th>
                                <th>Product Name</th>
                                <th>SKU</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        {products.length > 0 ? (
                            <tbody>
                                {products.map((product, index) => (
                                    <tr key={product.sku}>
                                        <td style={{ paddingLeft: '20px' }}>{index + 1}</td>
                                        <td>{product.company}
                                            {product.status === "Failed" && (
                                                <span className="error-message failed">Could not process this record</span>
                                            )}
                                        </td>
                                        <td style={{ fontWeight: 600 }}>{product.name}</td>
                                        <td>{product.sku}</td>
                                        <td>
                                            <div className={`status ${product.status.toLowerCase()}`}>{product.status}</div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        ) : (
                            <tr>
                                <td className="noproduct_found" colSpan={5}><span className="icon"><img src={ZO_SVGS.NoProductIcon} alt="Online Icon" /></span>No products found</td>
                            </tr>
                        )}
                    </table>

                </div>
            </div>


        </div>
    );
};
