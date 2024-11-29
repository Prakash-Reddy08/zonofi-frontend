import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import SideBar from "../sidebar/sidebar";
import Companies from "../my-companies/companies";
import "./home.scss";
import Settings from "../settings/settings";
import { Products } from "../products/products";
import { Customers } from "../customers/customers";
import { Synchistory } from "../sync-history/synchistory";

export const Home = () => {
  const [currScreen, setCurrScreen] = useState<string>("settings");
  const [isCustomSetup, setIsCustomSetup] = useState<boolean>(false);
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const screen = params.get("screen");

    // Check for either tallySyncSetup or customSetup
    setIsCustomSetup(screen === "customSetup" || screen === "tallySyncSetup");
  }, [location]);

  const renderScreen = () => {
    switch (currScreen) {
      case "companies":
        return <Companies />;
      case "syncHistory":
        return <Synchistory />;
      case "products":
        return <Products />;
      case "customers":
        return <Customers />;
      case "settings":
        return <Settings />;
      default:
        return <Settings />;
    }
  };

  return (
    <div className="home_mainSection">
      <div className="home_sidebar">
        <SideBar setCurrScreen={setCurrScreen} />
      </div>
      <div className="home_renderscreen">{renderScreen()}</div>
    </div>
  );
};
