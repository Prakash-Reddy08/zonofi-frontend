import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import React, { useMemo } from 'react';
import { ImportSourceEnum } from '../types';
import { ActivityIndicator } from 'react-native-paper';
import { BlurBackground } from '../common';
import {
  PoFile,
  getSelectedPos,
  getTabsCurrentIndex,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface CheckoutModalProps {
  cartData: PoFile[];
  isVisible: boolean;
  variant?: 'success' | 'delete';
  primaryButtonOnPress?: () => void;
  cancelButtonOnPress?: () => void;
  isLoading?: boolean;
  deleteLinesCount?: number;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  cartData,
  isVisible,
  variant = 'success',
  cancelButtonOnPress,
  primaryButtonOnPress,
  isLoading,
  deleteLinesCount,
}) => {
  const successColors = [
    colors['lightTheme'].jordyBlue,
    colors['lightTheme'].cyanAzure,
  ];
  const warningColors = [
    colors['lightTheme'].mellowApricot,
    colors['lightTheme'].jasperOrange,
  ];

  const orderType = {
    [ImportSourceEnum.MANUAL]: Strings.MANUAL_ORDER,
    [ImportSourceEnum.UPLOAD]: Strings.UPLOAD_ORDER,
    [ImportSourceEnum.EMAIL]: Strings.EMAIL_ORDER,
  };

  const currentTabIndex = useAppSelector(getTabsCurrentIndex);

  const selectedPos = useAppSelector(getSelectedPos);

  const importSource = Object.keys(orderType)[currentTabIndex];

  const skuCount = useMemo(() => {
    if (currentTabIndex === 0) {
      return cartData
        ?.filter((x) => x.importSource === ImportSourceEnum.MANUAL)
        ?.map((val) => val.lines.length)
        .reduce((prev, curr) => prev + curr, 0);
    } else {
      return cartData
        ?.filter((x) => selectedPos.includes(x.id))
        ?.reduce(
          (count, item) =>
            count + item?.lines?.filter((line) => line.quantity > 0)?.length,
          0
        );
    }
  }, [cartData, selectedPos, currentTabIndex]);

  const subTexts = useMemo(() => {
    if (variant === 'success') {
      return [
        {
          highlight: true,
          text:
            importSource === ImportSourceEnum?.MANUAL
              ? orderType[importSource]
              : `${selectedPos?.length} ${orderType[importSource]}${
                  selectedPos?.length <= 1 ? '' : 's'
                }`,
        },
        {
          highlight: false,
          text: `${Strings.X_PRODUCTS.replace('X', skuCount?.toString())}${
            skuCount > 1 ? 's' : ''
          } ${Strings.WILL_CHECKOUT}`,
        },
      ];
    } else {
      return [
        {
          highlight: false,
          text: Strings.ARE_YOU_SURE_TO_DELETE,
        },
        { highlight: true, text: orderType[importSource] },
        {
          highlight: false,
          text: `containing`,
        },
        {
          highlight: true,
          text: `${(deleteLinesCount <= 1
            ? Strings.X_SKUS.slice(0, 5)
            : Strings.X_SKUS
          ).replace('X', deleteLinesCount?.toString())}?`,
        },
      ];
    }
  }, [variant, importSource, selectedPos, skuCount, deleteLinesCount]);

  return (
    <Modal transparent={true} animationType="fade" visible={isVisible}>
      <BlurBackground />
      <View style={[globalStyles.flexColAlCenterJcCenter, globalStyles.flex1]}>
        <View
          style={[
            globalStyles.flexColAlCenterJcCenter,
            globalStyles.mH12,
            globalStyles.p24,
            globalStyles.borderRd16,
            { backgroundColor: colors['lightTheme'].secondary },
          ]}
        >
          <LinearGradient
            colors={variant === 'success' ? successColors : warningColors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            angle={136}
            style={[
              styles.gradient,
              globalStyles.alignItemsCenter,
              globalStyles.justifyContentCenter,
            ]}
          >
            {variant === 'success' ? (
              <Icon name="info" type="feather" size={37} color="white" />
            ) : (
              <Icon name="warning" type="antdesign" size={37} color="white" />
            )}
          </LinearGradient>
          <View
            style={[
              globalStyles.flexColAlCenterJcCenter,
              globalStyles.pH30,
              globalStyles.pV20,
            ]}
          >
            <Text
              style={[
                globalStyles.poppinBold20,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {variant === 'success' ? Strings.CONFIRMATION : Strings.WARNING}
            </Text>
            <Text
              style={[
                globalStyles.poppinMedium14,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {subTexts.map((val) => {
                if (val.highlight) {
                  return (
                    <Text
                      style={[
                        {
                          color: colors['lightTheme'].black,
                        },
                      ]}
                    >
                      {` ${val.text} `}
                    </Text>
                  );
                } else {
                  return val.text;
                }
              })}
            </Text>
          </View>
          <View style={[globalStyles.flexRowAlCenterJcCenter]}>
            <TouchableOpacity
              onPress={cancelButtonOnPress}
              style={[
                globalStyles.pV12,
                globalStyles.borderSolid,
                globalStyles.flex1,
                globalStyles.alignItemsCenter,
                globalStyles.borderRd8,
                { borderColor: colors['lightTheme'].crayolaBlue },
              ]}
              disabled={isLoading}
            >
              <Text
                style={[
                  globalStyles.poppinBold16,
                  { color: colors['lightTheme'].crayolaBlue },
                ]}
              >
                Cancel
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={primaryButtonOnPress}
              style={[
                globalStyles.pV13,
                globalStyles.flex1,
                globalStyles.alignItemsCenter,
                globalStyles.mL12,
                globalStyles.borderRd8,
                {
                  backgroundColor:
                    variant === 'success'
                      ? colors['lightTheme'].crayolaBlue
                      : colors['lightTheme'].red,
                },
              ]}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator
                  size={'small'}
                  color={colors['lightTheme'].white}
                />
              ) : (
                <Text
                  style={[
                    globalStyles.poppinBold16,
                    { color: colors['lightTheme'].textTertiary },
                  ]}
                >
                  {variant === 'success' ? 'Check Out' : 'Delete'}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  gradient: {
    height: 90,
    width: 90,
    borderRadius: 45,
  },
});
