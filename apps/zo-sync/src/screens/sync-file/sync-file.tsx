import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./sync-file.scss";
import { ZO_SYNC_PNGS } from "../../assets/png";

export const Syncfiles = () => {
  const [selectedOption, setSelectedOption] = useState<string>("tallySyncSetup");
  const navigate = useNavigate();

  useEffect(() => {
    const storedOption = localStorage.getItem("selectedOption");
    if (storedOption) {
      setSelectedOption(storedOption);
    }
  }, []);

  const handleNavigate = () => {
    localStorage.setItem("selectedOption", selectedOption);
    navigate(`/home?screen=${selectedOption}`);
  };

  return (
    <div className="syncfiles">
      <div className="sync_heading_sec">
        <h2>How do you want to Sync files?</h2>
        <p>Choose your preferred method to set up file synchronization for seamless operations.</p>
      </div>
      <div className="sync_body_sec">
        <div className="sync_lst">
          <div
            className={`section ${selectedOption === "customSetup" ? "selected" : ""}`}
            onClick={() => setSelectedOption("customSetup")}
          >
            {selectedOption === "customSetup" && <input type="checkbox" checked readOnly />}
            <p>
              <img src={ZO_SYNC_PNGS.FolderLogo} alt="Folder" />
            </p>
            <h3>Custom Setup</h3>
            <p>Sync files from a local folder path of your choice.</p>
          </div>

          <div
            className={`section ${selectedOption === "tallySyncSetup" ? "selected" : ""}`}
            onClick={() => setSelectedOption("tallySyncSetup")}
          >
            {selectedOption === "tallySyncSetup" && <input type="checkbox" checked readOnly />}
            <p>
              <img src={ZO_SYNC_PNGS.TallyLogo} alt="Tally" />
            </p>
            <h3>Tally Sync Setup</h3>
            <p>Connect to Tally software using IP and port settings.</p>
          </div>
        </div>

        <button onClick={handleNavigate}>Next</button>
      </div>
    </div>
  );
};