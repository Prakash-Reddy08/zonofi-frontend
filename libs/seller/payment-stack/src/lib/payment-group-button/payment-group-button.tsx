import { Button, colors, fontConfig } from '@zonofi/seller-design-system';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { ShimmerRefObject, Strings } from '@zonofi/zono-money-helpers';
import { ShimmerView } from '@zonofi/field-collection-design-system';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface PaymentGroupButtonProps {
  isLoading?: boolean;
}

export const PaymentGroupButton: React.FC<PaymentGroupButtonProps> = ({
  isLoading = false,
}) => {
  const viewRef1 = React.useRef<ShimmerRefObject>(null);
  const viewRef2 = React.useRef<ShimmerRefObject>(null);

  React.useEffect(() => {
    setTimeout(() => {
      if (!isLoading) {
        viewRef1.current?.show();
        viewRef2.current?.show();
      } else {
        viewRef1.current?.hide();
        viewRef2.current?.hide();
      }
    }, 1200);
  }, [isLoading]);

  return (
    <View style={styles.container}>
      <View style={styles.rowContainer}>
        <ShimmerView ref={viewRef1} shimmerStyle={styles.shimmerButton}>
          <Button
            variant="plain"
            Icon={
              <Icon
                name="download"
                type="feather"
                color={colors.mayaBlue.color}
                size={16}
                style={styles.icon}
              />
            }
            text={Strings.DOWNLOAD_PDF}
            outerStyle={styles.width35}
            style={styles.buttonContainer}
            textStyle={styles.buttonText}
            onPress={() => {}}
          />
        </ShimmerView>
        <ShimmerView ref={viewRef2} shimmerStyle={styles.shimmerButton}>
          <Button
            variant="plain"
            Icon={
              <Icon
                name="forward"
                type="entypo"
                color={colors.mayaBlue.color}
                size={18}
                style={styles.icon}
              />
            }
            text={Strings.SHARE}
            outerStyle={styles.width35}
            style={styles.buttonContainer}
            textStyle={styles.buttonText}
            onPress={() => {}}
          />
        </ShimmerView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.darkGunmetal.primary,
    paddingBottom: hp(2),
    paddingTop: hp(2),
    marginHorizontal: wp(-3),
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp(4),
  },
  width35: {
    width: wp(45),
  },
  buttonContainer: {
    backgroundColor: colors.arsenic.teritiary,
    paddingVertical: hp(1.5),
    borderRadius: 4,
  },
  buttonText: {
    ...fontConfig.default.medium,
    color: colors.mayaBlue.color,
    fontSize: 12,
    textAlign: 'center',
  },
  shimmerButton: {
    width: wp(35),
    height: hp(4),
    marginVertical: hp(0.5),
  },
  icon: { marginRight: 5 },
});

export default PaymentGroupButton;
