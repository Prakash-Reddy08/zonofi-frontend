import React, { useContext } from 'react';
import './list.scss';
import { Avatar, Strings, ThemeContext, colors } from '@zonofi/shared';
import { Chip, Skeleton } from '@mui/material';
import { SVGS } from '@zonofi/seller-components';

interface CriteriaProps {
  cfaNames?: string[];
  customerNames?: string[];
  pincodes?: string[];
  isLoading?: boolean;
}

interface ChipLabelProps {
  title: string;
  avatar?: React.JSX.Element;
}

export const Criteria = (props: CriteriaProps) => {
  const { cfaNames, customerNames, pincodes, isLoading = false } = props;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const LoactioIcon = (
    <img
      alt="location"
      src={SVGS.Location}
      sizes="16px"
      width={'16px'}
      height={'16px'}
      style={{ marginLeft: '0px' }}
    />
  );

  const ChipLabel = (props: ChipLabelProps) => {
    const { avatar, title } = props;
    return (
      <Chip
        sx={{
          '& .MuiChip-label': {
            padding: '0',
          },
        }}
        avatar={avatar ? avatar : <Avatar cfa={true} title={title} size={16} />}
        size="small"
        label={<span className="price-criteria-chip-font">{title}</span>}
        style={{
          padding: '0px 8px',
          display: 'flex',
          width: 'fit-content',
          gap: '6px',
          border: '0.5px solid #CFD3D8',
          backgroundColor: '#FFFFFF',
          borderRadius: '4px',
          justifyContent: 'flex-start',
        }}
      />
    );
  };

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
        {(isLoading || pincodes?.length !== 0) && (
          <div className="detail-con">
            <div className="head-subHead" style={{ marginTop: '16px' }}>
              <span
                style={{
                  ...theme.fontConfig.semiBold,
                  fontSize: '12px',
                  color: `${colors.raisinBlack.secondary}`,
                }}
              >
                {Strings.PIN_CODE}
              </span>
              {isLoading ? (
                <Skeleton animation="wave" width={'100%'} height={'8rem'} />
              ) : (
                <div className="price-criteria-chip-container">
                  {pincodes?.map((item) => {
                    return ChipLabel({ title: item, avatar: LoactioIcon });
                  })}
                </div>
              )}
            </div>
          </div>
        )}
        {(isLoading || cfaNames?.length !== 0) && (
          <div className="detail-con">
            <div className="head-subHead" style={{ marginTop: '16px' }}>
              <span
                style={{
                  ...theme.fontConfig.semiBold,
                  fontSize: '12px',
                  color: `${colors.raisinBlack.secondary}`,
                }}
              >
                CFA’s
              </span>
              {isLoading ? (
                <Skeleton animation="wave" width={'100%'} height={'8rem'} />
              ) : (
                <div className="price-criteria-chip-container">
                  {cfaNames?.map((item) => {
                    return ChipLabel({ title: item });
                  })}
                </div>
              )}
            </div>
          </div>
        )}
        {(isLoading || customerNames?.length !== 0) && (
          <div className="detail-con">
            <div className="head-subHead" style={{ marginTop: '16px' }}>
              <span
                style={{
                  ...theme.fontConfig.semiBold,
                  fontSize: '12px',
                  color: `${colors.raisinBlack.secondary}`,
                }}
              >
                Customers
              </span>
              {isLoading ? (
                <Skeleton animation="wave" width={'100%'} height={'8rem'} />
              ) : (
                <div className="price-criteria-chip-container">
                  {customerNames?.map((item) => {
                    return ChipLabel({ title: item });
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Criteria;
