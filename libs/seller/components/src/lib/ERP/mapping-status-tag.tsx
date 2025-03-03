import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { BulkRecordMappingStatus } from '@zonofi/seller-rtk-store';

interface MappingStatusTagProps {
  status: BulkRecordMappingStatus;
  subText?: string | JSX.Element;
  entity?: string;
}

export const MappingStatusTag: React.FC<MappingStatusTagProps> = ({
  status,
  subText,
  entity,
}) => {
  const { theme } = useContext(ThemeContext);

  const getTag = () => {
    let tagStyleText: React.CSSProperties = {
      fontSize: 12,
      lineHeight: '1px',
      color: '',
      ...theme.fontConfig.semiBold,
    };

    let tagStyle: React.CSSProperties = {
      display: 'flex',
      alignItems: 'center',
      gap: 3,
      borderRadius: 4,
      padding: '2px 6px',
      backgroundColor: '',
    };

    switch (status) {
      case 'EXISTING':
        tagStyle = { ...tagStyle, backgroundColor: '#DBE9FF' };
        tagStyleText = {
          ...tagStyleText,
          color: '#0067FF',
        };
        return (
          <div style={tagStyle}>
            <img alt="tick-blue" src={Z_SVGS.TickBlueRound} />
            <span style={tagStyleText}>EXISTING</span>
          </div>
        );
      case 'MAPPED_PARTIALLY':
        tagStyle = { ...tagStyle, backgroundColor: '#FFF3DC' };
        tagStyleText = {
          ...tagStyleText,
          color: '#B27800',
        };
        return (
          <div style={tagStyle}>
            <img alt="warning-yellow" src={Z_SVGS.WarningRoundYellowSmall} />
            <span style={tagStyleText}>PARTIAL DATA FOUND</span>
          </div>
        );
      case 'MAPPING_FOUND':
        tagStyle = { ...tagStyle, backgroundColor: '#DEF8ED' };
        tagStyleText = {
          ...tagStyleText,
          color: '#2ABB7F',
        };
        return (
          <div style={tagStyle}>
            <img alt="tick-green" src={Z_SVGS.TickGreenRound} />
            <span style={tagStyleText}>
              {entity === 'INVOICE' ? 'PROCESSED' : 'SIMILAR DATA FOUND'}
            </span>
          </div>
        );
      case 'MAPPING_NOT_FOUND':
        tagStyle = {
          ...tagStyle,
          backgroundColor: entity === 'INVOICE' ? '#FDE0D9' : '#FDE0D9',
        };
        tagStyleText = {
          ...tagStyleText,
          color: entity === 'INVOICE' ? '#DD360C' : '#DD360C',
        };
        return (
          <div style={tagStyle}>
            <img alt="warning-red" src={Z_SVGS.WarningRoundRedSmall} />
            <span style={tagStyleText}>
              {entity === 'INVOICE' ? 'NOT PROCESSED' : `DATA NOT FOUND`}
            </span>
          </div>
        );
      case 'NEW':
        tagStyle = {
          ...tagStyle,
          backgroundColor: '#E8D8FF',
        };
        tagStyleText = {
          ...tagStyleText,
          color: '#8C3CFF',
        };
        return (
          <div style={tagStyle}>
            <img
              alt="warning-red"
              src={
                entity === 'CUSTOMER' ? Z_SVGS.NewCustomer : Z_SVGS.NewProduct
              }
            />
            <span style={tagStyleText}>{`NEW ${entity ?? ''}`}</span>
          </div>
        );
      default:
        return <>-</>;
    }
  };

  return (
    <div>
      <div style={{ display: 'flex' }}>{getTag()}</div>
      {subText && <>{subText}</>}
    </div>
  );
};
