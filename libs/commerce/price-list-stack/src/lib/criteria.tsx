import React, { useContext } from 'react';
import './list.scss';
import { Avatar, Strings, ThemeContext, colors } from '@zonofi/shared';
import { Chip } from '@mui/material';

const Criteria = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <div className="details-section">
      <div className="detail-con">
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: '16px',
            color: `${colors.raisinBlack.secondary}`,
          }}
        >
          {Strings.CRITERIA}
        </span>
        <div className="head-subHead">
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: '14px',
              color: `${colors.raisinBlack.secondary}`,
            }}
          >
            Name
          </span>
          <Chip
            avatar={<Avatar cfa={true} title={'title'} size={16} />}
            label={'TG-HYD-Malakpet-38473'}
            style={{
              border: '0.5px solid #CFD3D8',
              backgroundColor: '#FFFFFF',
              borderRadius: '4px',
              padding: '0px 8px',
              justifyContent: 'flex-start',
              width: 'fit-content',
            }}
          />
        </div>
      </div>
      <div className="detail-con">
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: '16px',
            color: `${colors.raisinBlack.secondary}`,
          }}
        >
          {Strings.CUSTOMERS}
        </span>
        <div className="head-subHead">
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: '14px',
              color: `${colors.raisinBlack.secondary}`,
            }}
          >
            Name
          </span>
          <Chip
            avatar={<Avatar cfa={true} title={'title'} size={16} />}
            label={'TG-HYD-Malakpet-38473'}
            style={{
              border: '0.5px solid #CFD3D8',
              backgroundColor: '#FFFFFF',
              borderRadius: '4px',
              padding: '0px 8px',
              justifyContent: 'flex-start',
              width: 'fit-content',
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Criteria;
