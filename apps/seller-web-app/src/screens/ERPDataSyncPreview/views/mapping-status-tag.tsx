import React, { useContext } from 'react';
import { MappingStatusTagType } from '../model';
import { ThemeContext } from '@zonofi/shared';
import { Z_SVGS } from '@zonofi/seller-design-system';

interface MappingStatusTagProps {
  status: MappingStatusTagType;
  subText?: string;
}

export const MappingStatusTag: React.FC<MappingStatusTagProps> = ({
  status,
  subText,
}) => {
  const { theme } = useContext(ThemeContext);
  const mappingStatusTagStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
  };

  const getTag = () => {
    let tagStyleText: React.CSSProperties = {
      fontSize: 12,
      lineHeight: 1,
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
      case 'MAPPED':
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
      case 'PARTIALLY_MAPPED':
        tagStyle = { ...tagStyle, backgroundColor: '#FFF3DC' };
        tagStyleText = {
          ...tagStyleText,
          color: '#B27800',
        };
        return (
          <div style={tagStyle}>
            <img alt="warning-yellow" src={Z_SVGS.WarningRoundYellowSmall} />
            <span style={tagStyleText}>Partial Data found </span>
          </div>
        );
      case 'MANUALLY_MAPPED':
        tagStyle = { ...tagStyle, backgroundColor: '#DEF8ED' };
        tagStyleText = {
          ...tagStyleText,
          color: '#2ABB7F',
        };
        return (
          <div style={tagStyle}>
            <img alt="tick-green" src={Z_SVGS.TickGreenRound} />
            <span style={tagStyleText}>Similar data found</span>
          </div>
        );
      case 'UNMAPPED':
        tagStyle = { ...tagStyle, backgroundColor: '#FDE0D9' };
        tagStyleText = {
          ...tagStyleText,
          color: '#DD360C',
        };
        return (
          <div style={tagStyle}>
            <img alt="warning-red" src={Z_SVGS.WarningRoundRedSmall} />
            <span style={tagStyleText}>Data Not Found </span>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div style={mappingStatusTagStyle}>
      {getTag()}
      {subText && <span>{subText}</span>}
    </div>
  );
};
