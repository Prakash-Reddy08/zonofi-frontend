import { getFormattedAmount } from '@zonofi/common';
import { ProductVariants } from '@zonofi/seller-rtk-store';
import React, { ReactNode } from 'react';
import { View, Text, TextStyle } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { Strings } from '../../constants';

interface ProductPriceMarginViewProps {
  item: ProductVariants;
}

export const ProductPriceMarginView: React.FC<ProductPriceMarginViewProps> = ({
  item,
}) => {
  const price = getFormattedAmount(item?.price / 100);
  const marginAmount = getFormattedAmount(
    (Number(item?.PTR) - item?.price) / 100
  );

  return (
    <View style={[globalStyles.flexRowAlCenter, globalStyles.mT4]}>
      <StyledText color={colors['lightTheme'].dimGray}>
        {`${Strings.PRICE}: `}
      </StyledText>

      <StyledText color={colors['lightTheme'].black}>{price}</StyledText>

      {item?.margin && (
        <>
          <StyledText
            color={colors['lightTheme'].black}
            style={globalStyles.mH6}
          >
            {Strings.DOT_SEPERATOR_M}
          </StyledText>
          <StyledText color={colors['lightTheme'].dimGray}>
            {`${Strings.MARGIN} `}
          </StyledText>
          <StyledText color={colors['lightTheme'].lightPurple}>
            {marginAmount}
          </StyledText>
        </>
      )}
    </View>
  );
};

interface StyledTextProps {
  children: ReactNode;
  color: string;
  style?: TextStyle | TextStyle[];
}

const StyledText: React.FC<StyledTextProps> = ({ children, color, style }) => (
  <Text style={[globalStyles.ttHovesMedium16, { color }, style]}>
    {children}
  </Text>
);
