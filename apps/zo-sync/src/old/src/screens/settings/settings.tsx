import React, { useState } from "react";
import "./settings.scss";

const Settings = () => {
    const [ipAddress, setIpAddress] = useState<string>("http://localhost");
    const [port, setPort] = useState<string>("9000");
    const [syncFrequency, setSyncFrequency] = useState<string>("Every 15 Minutes");
    const [syncType, setSyncType] = useState<string>("Automatic Sync");
    const [isSaved, setIsSaved] = useState<boolean>(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaved(true);
        // alert('Your changes updated...');
    };

    return (
        <div className="settings">
            <div className="setting_top_sec">
                <h2>Settings</h2>
                <p>Setup host & port, sync frequency, which kind of vouchers to sync</p>
            </div>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="ipAddress">IP Address:</label>
                    <input
                        type="text"
                        id="ipAddress"
                        placeholder="Ex: http://localhost"
                        value={ipAddress}
                        onChange={(e) => setIpAddress(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="port">Port:</label>
                    <input
                        type="text"
                        id="port"
                        placeholder="9000"
                        value={port}
                        onChange={(e) => setPort(e.target.value)}
                    />
                </div>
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
                <div className="form-group arrow">
                    <label htmlFor="syncFrequency">Sync Frequency:</label>
                    <select
                        id="syncFrequency"
                        value={syncFrequency}
                        onChange={(e) => setSyncFrequency(e.target.value)}
                        disabled={syncType === "Manual Sync"}
                    >
                        <option value="Every 15 Minutes">Every 30 Minutes</option>
                        <option value="Every 30 Minutes">Every 60 Minutes</option>
                    </select>
                </div>
                <button
                    type="submit"
                    className={`save-btn ${isSaved ? "disabled" : ""}`}
                    disabled={isSaved} // Disable Save Changes button when form is saved
                >
                    <span className="icon">
                        <img src="settings/save_icon.svg" alt="Save Icon" />
                    </span>
                    Save Changes
                </button>
                {isSaved && (
                    <button type="button" className="saved-btn">
                        <span className="icon">
                            <img src="settings/saved_icon.svg" alt="Saved Icon" />
                        </span>
                        Changes Saved
                    </button>
                )}
                {/* <button type="submit" className="save-btn"><span className="icon"><img src="settings/save_icon.svg" /></span>Save Changes</button> */}
            </form>
        </div>
    );
};

export default Settings;
