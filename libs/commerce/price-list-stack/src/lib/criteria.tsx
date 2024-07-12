import React, { useContext } from 'react';
import './list.scss';
import { Avatar, Strings, ThemeContext, colors } from '@zonofi/shared';
import { Chip } from '@mui/material';

interface CriteriaProps {
  cfaNames?: string[];
  customerNames?: string[];
  pincodes?: string[];
}

export const Criteria = (props: CriteriaProps) => {
  const { cfaNames, customerNames, pincodes } = props;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <>
      <span
        style={{
          ...theme.fontConfig.semiBold,
          fontSize: '16px',
          color: `${colors.raisinBlack.secondary}`,
        }}
      >
        {Strings.CRITERIA}
      </span>
      <div className="details-section">
        {pincodes?.length !== 0 && (
          <div className="detail-con">
            <div className="head-subHead" style={{ marginTop: '34px' }}>
              <span
                style={{
                  ...theme.fontConfig.semiBold,
                  fontSize: '12px',
                  color: `${colors.raisinBlack.secondary}`,
                }}
              >
                {Strings.PIN_CODE}
              </span>
              <div>
                <div
                  style={{
                    maxHeight: '8rem',
                    overflow: 'auto',
                  }}
                >
                  {pincodes?.map((item) => {
                    return (
                      <Chip
                        avatar={<Avatar cfa={true} title={item} size={16} />}
                        label={item}
                        style={{
                          marginRight: '8px',
                          marginBottom: '6px',
                          maxWidth: 'fit-content',
                          border: '0.5px solid #CFD3D8',
                          backgroundColor: '#FFFFFF',
                          borderRadius: '4px',
                          padding: '0px 8px',
                          justifyContent: 'flex-start',
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
        {cfaNames?.length !== 0 && (
          <div className="detail-con">
            <div className="head-subHead" style={{ marginTop: '34px' }}>
              <span
                style={{
                  ...theme.fontConfig.semiBold,
                  fontSize: '12px',
                  color: `${colors.raisinBlack.secondary}`,
                }}
              >
                CFA’s
              </span>
              <div>
                <div
                  style={{
                    maxHeight: '8rem',
                    overflow: 'auto',
                  }}
                >
                  {cfaNames?.map((item) => {
                    return (
                      <Chip
                        avatar={<Avatar cfa={true} title={item} size={16} />}
                        label={item}
                        style={{
                          marginRight: '8px',
                          marginBottom: '6px',
                          border: '0.5px solid #CFD3D8',
                          backgroundColor: '#FFFFFF',
                          borderRadius: '4px',
                          padding: '0px 8px',
                          justifyContent: 'flex-start',
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
        {customerNames?.length !== 0 && (
          <div className="detail-con">
            <div className="head-subHead" style={{ marginTop: '34px' }}>
              <span
                style={{
                  ...theme.fontConfig.semiBold,
                  fontSize: '12px',
                  color: `${colors.raisinBlack.secondary}`,
                }}
              >
                Customers
              </span>
              <div>
                <div
                  style={{
                    maxHeight: '8rem',
                    overflow: 'auto',
                  }}
                >
                  {customerNames?.map((item) => {
                    return (
                      <Chip
                        avatar={<Avatar cfa={true} title={item} size={16} />}
                        label={item}
                        style={{
                          marginRight: '8px',
                          marginBottom: '6px',
                          border: '0.5px solid #CFD3D8',
                          backgroundColor: '#FFFFFF',
                          borderRadius: '4px',
                          padding: '0px 8px',
                          justifyContent: 'flex-start',
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Criteria;
