import React, { useState } from 'react';
import SideBar from "../sidebar/sidebar";
import Companies from "../my-companies/companies"
import './home.scss';
import Settings from '../settings/settings';
import { Products } from '../products/products';
import { Customers } from '../customers/customers';
import { Synchistory } from '../sync-history/synchistory';
import SettingInstructions from '../setting-instructions/setting';


export const Home = () => {

    const [currScreen, setcurrScreen] = useState('');
    const companies = ["Company A", "Company B", "Company C"];

    const renderScreen = () => {
        switch (currScreen) {
            case 'companies':
                return <Companies />
            default:
                return null
        }
    }

    return (
        <div className='home_mainSection'>
            <div className='home_sidebar'><SideBar /></div>
            <div className='home_renderscreen'>
                {renderScreen()}
                <Settings />
                {/* <SettingInstructions /> */}
                {/* <Companies /> */}
                {/* <Synchistory /> */}
                {/* <Products /> */}
                {/* <Customers /> */}
            </div>
        </div>
    )
}