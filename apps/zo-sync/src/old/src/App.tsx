import React from "react";
import "./App.css";
import Login from './components/Login';
import { Home } from "./screens/home/home";
import { Syncfiles } from "./components/syncfile";

const App = () => {
  return (
    <div className="App">
      <header className="App-header">
        <a href="/">
          <img src="login/Zotok_logo.svg" alt="Zotok Logo" />
        </a>
      </header>
      <div className="main_section">
        {/* <Login />
        <Syncfiles /> */}
        <Home />

      </div>
    </div>
  );
};

export default App;
