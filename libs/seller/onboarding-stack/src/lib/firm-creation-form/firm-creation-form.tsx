import { Button } from '@zonofi/seller-design-system';
import {
  colors,
  FloatingLabelInput,
  fontConfig,
  heightPercentageToDPBoundsViewPort as hvp,
  Strings,
  valueRequired,
} from '@zonofi/shared';
import React from 'react';
import { Text, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface FirmCreationFormProps {
  navigate: () => void;
}

export const FirmCreationForm: React.FC<FirmCreationFormProps> = ({
  navigate,
}) => {
  return (
    <>
      <View
        style={{
          alignItems: 'center',
          flex: 1,
        }}
      >
        <View>
          <Text
            style={{
              ...fontConfig.default.semiBold,
              fontSize: 14,
              color: colors.manatee.color,
              letterSpacing: 1.4,
              lineHeight: 27,
              textAlign: 'center',
            }}
          >
            {Strings.NAME_YOUR_FIRM}
          </Text>
          <Text
            style={{
              ...fontConfig.default.regular,
              fontSize: 14,
              color: colors.white.color,
              textAlign: 'center',
              lineHeight: 25,
              marginHorizontal: wp(5),
            }}
          >
            {Strings.CREATE_FIRM_DESC}
          </Text>
        </View>
        <View style={{ marginVertical: hp(2) }}>
          <FloatingLabelInput
            label={Strings.ENTER_FIRM_NAME}
            initialValue={''}
            validationRules={[valueRequired]}
          />
        </View>
      </View>
      <Button variant={'gradient'} text={Strings.NEXT} onPress={navigate} />
    </>
  );
};

export default FirmCreationForm;
