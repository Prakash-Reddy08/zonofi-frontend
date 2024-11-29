import React, { useState } from "react";
import axios from "axios"; // Import axios
import "./settings.scss";

const Settings = () => {
    const [syncFrequency, setSyncFrequency] = useState<string>("Every 15 Minutes");
    const [syncType, setSyncType] = useState<string>("Automatic Sync");
    const isSaved = false;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Define your payload
        const voucherPayload = `
            <ENVELOPE>
                <HEADER>
                    <VERSION>1</VERSION>
                    <TALLYREQUEST>EXPORT</TALLYREQUEST>
                    <TYPE>COLLECTION</TYPE>
                    <ID>CUSTOMVOUCHERDATA</ID>
                </HEADER>
                <BODY>
                    <DESC>
                        <TDL>
                            <TDLMESSAGE>
                                <COLLECTION ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No" ISINTERNAL="No" NAME="CUSTOMVOUCHERDATA">
                                    <TYPE>VOUCHER</TYPE>
                                    <FETCH>VOUCHERNUMBER,DATE,ISCANCELLED,PARTYNAME,PARTYLEDGERNAME,PARTYGSTIN,CONSIGNEEGSTIN,LEDGERENTRIES.LIST,ALLLEDGERENTRIES,AMOUNT,VCHSTATUSDATE,EFFECTIVEDATE,ALTERID,MASTERID,VOUCHERKEY,VOUCHERRETAINKEY,GUID,BASICSHIPDOCUMENTNO,BASICFINALDESTINATION,BASICSHIPVESSELNO,EICHECKPOST,BILLOFLADINGNO,BILLOFLADINGDATE,BILLOFLADINGDATE,BASICSHIPPEDBY,IRN,IRNACKDATE,GSTREGISTRATION,VOUCHERTYPENAME,CMPGSTREGISTRATIONTYPE,CMPGSTSTATE,NUMBERINGSTYLE,VCHSTATUSTAXUNIT,GSTNATUREOFRETURN</FETCH>
                                    <FILTER>Masterfilter</FILTER>
                                </COLLECTION>
                                <SYSTEM TYPE="Formulae" NAME="Masterfilter">$ALTERID > 1346</SYSTEM>
                            </TDLMESSAGE>
                        </TDL>
                    </DESC>
                </BODY>
            </ENVELOPE>
        `;

        // API URL is hardcoded to localhost:9000
        const apiUrl = "http://localhost:9000";

        try {
            // Make the API call
            const response = await axios.post(apiUrl, voucherPayload, {
                headers: {
                    "Content-Type": "application/xml", // Set the correct content type
                },
            });

            // Handle the response
            console.log("API response:", response.data);

            // You can set state based on the response or perform further actions
        } catch (error) {
            console.error("Error making API call:", error);
            // Handle error here (e.g., show a notification)
        }
    };

    return (
        <div className="settings">
            <div className="setting_top_sec">
                <h2>Settings</h2>
                <p>Setup host & port, sync frequency, which kind of vouchers to sync</p>
            </div>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Sync Type:</label>
                    <div className="radio-group">
                        <label className={`custom-radio ${syncType === "Automatic Sync" ? "select" : ""}`}>
                            <input
                                type="radio"
                                name="syncType"
                                value="Automatic Sync"
                                checked={syncType === "Automatic Sync"}
                                onChange={(e) => setSyncType(e.target.value)}
                            />
                            <span className="radio-icon"></span>
                            Automatic Sync
                        </label>
                        <label className={`custom-radio ${syncType === "Manual Sync" ? "select" : ""}`}>
                            <input
                                type="radio"
                                name="syncType"
                                value="Manual Sync"
                                checked={syncType === "Manual Sync"}
                                onChange={(e) => setSyncType(e.target.value)}
                            />
                            <span className="radio-icon"></span>
                            Manual Sync
                        </label>
                    </div>
                </div>
                <div className="form-group">
                    <label htmlFor="syncFrequency">Sync Frequency:</label>
                    <select
                        id="syncFrequency"
                        value={syncFrequency}
                        onChange={(e) => setSyncFrequency(e.target.value)}
                    >
                        <option value="Every 15 Minutes">Every 30 Minutes</option>
                        <option value="Every 30 Minutes">Every 60 Minutes</option>
                    </select>
                </div>
                <div className="savebutton">
                    <button
                        type="submit"
                        className={`save-btn ${isSaved ? "disabled" : ""}`}
                        disabled={isSaved}
                    >Save Changes
                    </button>
                    {isSaved && (
                        <button type="button" className="change-saved-btn">
                            Changes Saved
                        </button>
                    )}
                </div>

                <button type="submit" className="save-btn"><span className="icon"><img src="settings/save_icon.svg" /></span>Save Changes</button>
            </form>
        </div>
    );
};

export default Settings;
