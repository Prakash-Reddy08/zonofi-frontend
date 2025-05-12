import { Button } from '@mui/material';
import { ThemeContext } from '@zonofi/shared';
import * as React from 'react';

interface ICreditsMetricsProps {
}

export const CreditsMetrics: React.FunctionComponent<ICreditsMetricsProps> = (props) => {
    const {theme} = React.useContext(ThemeContext)

    const renderHeader = () => {
        return <div style={{ display: 'flex', width: '100%', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px'}}>
          <div className="font-16-bold-black">
           Credits
           <div className="font-12-regular-primary">
            Plan credits will expire on 31 Mar 2025
           </div>
          </div>
          <div>
          <Button
            variant="contained"
            style={{ textTransform: 'none',   background: 'linear-gradient(93.07deg, #32A7E8 6.97%, #8C3CFF 113.11%)', width: '125px' }}
            onClick={() => {}}
          >
            <div className="font-14-bold-white">
            Top Up
            </div>
          </Button>
          </div>
        </div>
    }

    const renderMetrics = () => {
        return <div>
            {/* <h1>Metrics</h1> */}
        </div>
    }
  return <div style={{ backgroundColor: 'white', padding: '16px', width: '100%', borderRadius: '8px', boxSizing: 'border-box', marginBottom: '12px'}}>
    {renderHeader()}
    {renderMetrics()}
   </div> ;
};

