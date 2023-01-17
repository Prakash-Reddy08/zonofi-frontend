import { colors, fontConfig, Strings } from '@zonofi/shared';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface CreateSchemeHeaderProps {
  goBack: () => void;
  onCreate: () => void;
}

export const CreateSchemeHeader: React.FC<CreateSchemeHeaderProps> = ({
  goBack,
  onCreate,
}) => {
  return (
    <View
      style={{
        backgroundColor: colors.darkGunmetal.color,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: '1%',
        paddingHorizontal: '1.5%',
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Icon
          type="ionicon"
          name="chevron-back"
          color={'white'}
          size={25}
          onPress={goBack}
        />
        <Text
          style={{
            ...fontConfig.default.regular,
            fontSize: 20,
            color: colors.white.color,
          }}
        >
          {Strings.CREATE_SCHEME}
        </Text>
      </View>
      <TouchableOpacity
        style={{
          backgroundColor: colors.manatee.color,
          borderRadius: 6,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: '3%',
          paddingVertical: '0.5%',
        }}
        onPress={onCreate}
      >
        <Text
          style={{
            ...fontConfig.default.semiBold,
            fontSize: 12,
            color: colors.white.color,
          }}
        >
          {Strings.CREATE}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default CreateSchemeHeader;
