import React, { useContext } from 'react';
import './list.scss';
import {
  Avatar,
  SHARED_SVGS,
  Strings,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { Chip, Skeleton } from '@mui/material';

interface CriteriaProps {
  cfaNames?: string[];
  customerNames?: string[];
  segments?: string[];
  isLoading?: boolean;
  totalCount?: number;
  onShowMore?: () => void;
}

interface ChipLabelProps {
  title: string;
  avatar?: React.JSX.Element;
  onClick?: () => void;
}

export const Criteria = (props: CriteriaProps) => {
  const {
    cfaNames,
    customerNames,
    segments,
    isLoading = false,
    totalCount,
    onShowMore,
  } = props;

  console.log(props, 'Criteria component data');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const LoactioIcon = (
    <img
      alt="location"
      src={SHARED_SVGS.LocationIcon}
      sizes="16px"
      width={'16px'}
      height={'16px'}
      style={{ marginLeft: '0px' }}
    />
  );

  const ChipLabel = (props: ChipLabelProps) => {
    const { avatar, title, onClick } = props;
    return (
      <Chip
        onClick={() => onClick?.()}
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
        {(isLoading || segments?.length !== 0) && (
          <div className="detail-con">
            <div className="head-subHead" style={{ marginTop: '16px' }}>
              <span
                style={{
                  ...theme.fontConfig.semiBold,
                  fontSize: '12px',
                  color: `${colors.raisinBlack.secondary}`,
                }}
              >
                Segment
              </span>
              {isLoading ? (
                <Skeleton animation="wave" width={'100%'} height={'8rem'} />
              ) : (
                <div className="price-criteria-chip-container">
                  {segments?.map((item) => {
                    return ChipLabel({ title: item, avatar: LoactioIcon });
                  })}
                  {(totalCount || 0) - (segments?.length || 0) > 0 &&
                    ChipLabel({
                      title: `+ ${(totalCount || 0) - (segments?.length || 0)}`,
                      avatar: <></>,
                      onClick: onShowMore,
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
                  {(totalCount || 0) - (cfaNames?.length || 0) > 0 &&
                    ChipLabel({
                      title: `+ ${(totalCount || 0) - (cfaNames?.length || 0)}`,
                      avatar: <></>,
                      onClick: onShowMore,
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
                  {(totalCount || 0) - (customerNames?.length || 0) > 0 &&
                    ChipLabel({
                      title: `+ ${
                        (totalCount || 0) - (customerNames?.length || 0)
                      }`,
                      avatar: <></>,
                      onClick: onShowMore,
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
