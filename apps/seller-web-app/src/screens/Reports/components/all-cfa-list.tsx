import { Avatar, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { allCfaList } from '../dummyData';

const AllCfaList = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <div>
      <div className="option-list-item" onClick={() => {}}>
        <img
          alt="svg"
          src={
            true ? SHARED_SVGS.CheckBoxZonoBlue : SHARED_SVGS.CheckBoxDefault
          }
          width="12px"
          height="12px"
        />
         <img src={SHARED_SVGS.CustomersTabIcon} alt='customerTabIcon' style={{marginRight:8}}/>
        <span
          style={{
            ...theme.fontConfig.regular,
            fontSize: '14px',
            color: '#414854',
          }}
        >
          All CFA's
        </span>
      </div>

      {allCfaList.map((item) => (
        <div className="option-list-item" onClick={() => {}}>
          <img
            alt="svg"
            src={
              true ? SHARED_SVGS.CheckBoxZonoBlue : SHARED_SVGS.CheckBoxDefault
            }
            width="12px"
            height="12px"
          />
          <Avatar cfa={true} size={24} title={item.name} />
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: '14px',
              color: '#414854',
            }}
          >
            {item.name}
          </span>
        </div>
      ))}
    </div>
  );
};

export default AllCfaList;
