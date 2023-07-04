import { View, Text, TouchableOpacity } from 'react-native';
import React, { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';
import OfferTooltip from '../offer-tooltip/offer-tooltip';
import { Scheme } from '../types';

interface Props {
  text: string;
  promotionId?: number;
  fetchScheme: (id: number) => void;
  offer?: Scheme;
  offerAppliedImage: any;
  offerMissedImage: any;
  isLoading?: boolean;
}

export const TextWidthOfferTooltip: React.FC<Props> = ({
  text,
  promotionId,
  fetchScheme,
  offer,
  offerAppliedImage,
  offerMissedImage,
  isLoading,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
      }}
    >
      <Text
        style={{
          fontSize: 16,
          fontFamily: theme.fontConfig.regular.fontFamily,
        }}
      >
        {text}
      </Text>
      <TouchableOpacity
        style={{
          backgroundColor: 'rgba(79, 158, 82, 0.1)',
          borderRadius: 2,
          width: '30%',
        }}
      >
        {promotionId && (
          <OfferTooltip
            offerApplied={true}
            promotionId={promotionId ?? 0}
            fetchScheme={fetchScheme}
            offerAppliedImage={offerAppliedImage}
            offerMissedImage={offerMissedImage}
            offer={offer}
            isLoading={isLoading}
          />
        )}
      </TouchableOpacity>
    </View>
  );
};
