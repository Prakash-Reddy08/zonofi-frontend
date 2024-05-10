import { HeadDivisionsEnum, ThemeContext, Tag } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View } from 'react-native';


/* eslint-disable-next-line */
export interface HeaddivisionsTagsProps {
  headDivisionName?: string;
  inList?: boolean;
}

export const HeaddivisionsTags : React.FC<HeaddivisionsTagsProps> =  ({ 
  headDivisionName,
  inList,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const getOrderText = () => {
    switch (headDivisionName) {
      case HeadDivisionsEnum.MEDICINE:
        return 'Medicine';
      case HeadDivisionsEnum.SKIN_CARE:
        return 'Skin Care';
      case HeadDivisionsEnum.TREATMENTS:
        return 'Treatments';
      case HeadDivisionsEnum.FITNESS:
        return 'Fitness';
      case HeadDivisionsEnum.SURGICAL:
        return 'Surgical';
      case HeadDivisionsEnum.COVID:
        return 'Covid';
      case HeadDivisionsEnum.MOM_AND_BABY:
        return 'Mom & Baby';
      case HeadDivisionsEnum.AYURVEDIC:
        return 'Ayurvedic';
      default:
        return headDivisionName?.toUpperCase();
    }
  };

  const tagStyle = () => {
    const orderText = getOrderText();
    switch (orderText) {
      case 'Medicine':
      case 'Surgical':
        return theme.orderStatusTags.submitted;
      case 'Skin Care':
      case 'Covid':
        return theme.orderStatusTags.waiting;
      case 'Treatments':
      case 'Mom & Baby':
        return theme.orderStatusTags.cancelled;
      case 'Fitness':
      case 'Ayurvedic':
        return theme.orderStatusTags.billed;
      default:
        return theme.orderStatusTags.waiting;
    }
  };

  return (
    <View style={{ marginHorizontal: -4 }}>
      <Tag
        style={tagStyle()}
        label={getOrderText()}
        borderless={true}
        letterSpacing={true}
        truncate={inList ? 25 : undefined}
      />
    </View>
  );
}

export default HeaddivisionsTags;
