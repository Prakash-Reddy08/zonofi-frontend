import { CustomSvg, Theme, colors } from '@zonofi/shared';
import React from 'react';
import { SVGS } from '../../Assets';
import { Text, View } from 'react-native';

interface MiniCard {
  name: string;
  key: number;
  count: number | string;
  navigate: () => void;
  theme: Theme;
}

export const MiniCard: React.FC<MiniCard> = ({
  name,
  key,
  count,
  navigate,
  theme,
}) => {
  const [isHovered, setIsHovered] = React.useState(false);
  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const miniCardStyle = {
    height: 55,
    width: '25%',
    padding: 10,
    borderColor: isHovered ? '#35A7E8' : '#DFE0E080',
    background: '#FFFFFF 0% 0% no-repeat padding-box',
    boxShadow: '0px 0px 20px #0000000A',
    border: '1px solid #DFE0E080',
    borderRadius: '4px',
    display: 'flex',
    justifyContent: 'space-between',
    cursor: 'pointer',
  };

  const getSVG = (name) => {
    switch (name) {
      case 'Order Placed':
        return SVGS.OrderPlacedComponent;
      case 'Credit Notes Issued':
        return SVGS.CreditNoteComponent;
      case 'Active Schemes':
        return SVGS.DiscountComponent;
      default:
        return null;
    }
  };

  return (
    <div
      key={key}
      style={miniCardStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={navigate}
    >
      <View style={{ width: '80%' }}>
        <Text style={{ ...theme.fontConfig.semiBold, fontSize: 14 }}>
          {count}
        </Text>
        <Text
          numberOfLines={2}
          style={{
            fontSize: 12,
            paddingTop: 5,
            color: isHovered ? colors.steelBlue.color : colors.gray.primary,
          }}
        >
          {name}
        </Text>
      </View>
      <CustomSvg
        svg={getSVG(name)}
        colors={{
          fill: isHovered ? '#F39C26' : colors.grey.color,
        }}
      />
    </div>
  );
};
