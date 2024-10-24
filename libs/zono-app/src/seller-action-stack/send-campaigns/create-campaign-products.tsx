import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import { colors, globalStyles } from '../../styles';
import { Strings } from '../../constants';
import { Text } from '../../common';

interface CreateCompaignProductsProps {
  onAddProducts: () => void;
}

export const CreateCompaignProducts: React.FC<CreateCompaignProductsProps> = ({
  onAddProducts = () => {},
}) => {
  return (
    <View>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          globalStyles.letterSpaceOneAndtwoTenth,
          globalStyles.mB12,
          globalStyles.mT24,
          { color: colors['lightTheme'].secondaryBlack },
        ]}
      >
        {Strings.PRODUCTS_CAMPAIGN}
      </Text>

      <TouchableOpacity
        onPress={onAddProducts}
        activeOpacity={0.7}
        style={[
          globalStyles.borderRd12,
          globalStyles.p16,
          globalStyles.flexRowAlCenter,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        <View
          style={[
            globalStyles.p12,
            globalStyles.borderRd100,
            {
              backgroundColor: colors['lightTheme'].cerulean,
            },
          ]}
        >
          <Icon
            type={'feather'}
            name={'plus'}
            size={18}
            color={colors['lightTheme'].brandiesBlue}
          />
        </View>
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            globalStyles.mL12,
            {
              color: colors['lightTheme'].brandiesBlue,
            },
          ]}
        >
          {Strings.ADD_PRODUCTS}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
