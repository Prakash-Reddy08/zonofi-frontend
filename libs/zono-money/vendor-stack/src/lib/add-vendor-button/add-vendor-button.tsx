import {
  Button,
  ButtonVariants,
  colors,
} from '@zonofi/zono-money-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface AddVendorButtonProps {}

export const AddVendorButton: React.FC<AddVendorButtonProps> = ({}) => {
  return (
    <View style={styles.container}>
      <Button
        variant={ButtonVariants.color_filled_action}
        text={Strings.ADD_VENDOR}
        onPress={() => void {}}
        fontSize={13}
        style={styles.buttonStyle}
      />
    </View>
  );
};

export default AddVendorButton;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    width: wp(90),
    justifyContent: 'flex-end',
  },
  buttonStyle: {
    backgroundColor: colors.buttoncolor.green,
    paddingVertical: hp(1),
    borderRadius: 6,
    marginVertical: hp(2),
  },
});
