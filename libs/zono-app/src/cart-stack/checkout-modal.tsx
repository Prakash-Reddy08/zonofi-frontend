import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-easy-icon';
import { Strings, ZONOAPPROUTES } from '../constants';
import React, { Ref, forwardRef, useMemo } from 'react';
import { ImportSourceEnum } from '../types';
import { ActivityIndicator, Divider } from 'react-native-paper';
import { BottomSheetModalWrapper, Text } from '../common';
import {
  getActivePoOrderFiles,
  getCurrentPOFile,
  getSelectedPos,
  getSelectedOrders,
  getTabsCurrentIndex,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { isAndroid, isIos } from '@zonofi/common';

interface CheckoutModalProps {
  variant?: 'success' | 'delete';
  primaryButtonOnPress?: () => void;
  cancelButtonOnPress?: () => void;
  isLoading?: boolean;
  deleteLinesCount?: number;
}
const orderType = {
  [ImportSourceEnum.MANUAL]: Strings.MANUAL_ORDER,
  [ImportSourceEnum.UPLOAD]: Strings.UPLOAD_ORDER,
  [ImportSourceEnum.WHATSAPP]: Strings.WHATSAPP_ORDER,
};

export const CheckoutModal = forwardRef(
  (props: CheckoutModalProps, ref: Ref<BottomSheetModal>) => {
    const {
      variant = 'success',
      cancelButtonOnPress,
      primaryButtonOnPress,
      isLoading,
      deleteLinesCount,
    } = props;

    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        handleIndicatorStyle={{ height: 0 }}
      >
        <CheckoutModalBottomSheetView
          handleContentLayout={handleContentLayout}
          cancelButtonOnPress={cancelButtonOnPress}
          deleteLinesCount={deleteLinesCount}
          isLoading={isLoading}
          primaryButtonOnPress={primaryButtonOnPress}
          variant={variant}
        />
      </BottomSheetModalWrapper>
    );
  }
);

const styles = StyleSheet.create({
  gradient: {
    height: 90,
    width: 90,
    borderRadius: 45,
  },
});

interface CheckoutModalBottomSheetViewProps {
  handleContentLayout: ({
    nativeEvent: {
      layout: { height },
    },
  }: {
    nativeEvent: {
      layout: {
        height: number;
      };
    };
  }) => void;
  variant?: 'success' | 'delete';
  primaryButtonOnPress?: () => void;
  cancelButtonOnPress?: () => void;
  isLoading?: boolean;
  deleteLinesCount?: number;
}

const CheckoutModalBottomSheetView: React.FC<
  CheckoutModalBottomSheetViewProps
> = ({
  handleContentLayout,
  variant,
  primaryButtonOnPress,
  cancelButtonOnPress,
  isLoading,
  deleteLinesCount,
}) => {
  const cartData = useAppSelector(getActivePoOrderFiles);
  const successColors = [
    colors['lightTheme'].lynxBlue,
    colors['lightTheme'].lynxBlue,
  ];
  const warningColors = [
    colors['lightTheme'].mellowApricot,
    colors['lightTheme'].jasperOrange,
  ];

  const currentTabConfig = useAppSelector(getTabsCurrentIndex);

  const currentTabIndex = currentTabConfig[ZONOAPPROUTES.CART_SCREEN];

  const selectedPos = useAppSelector(getSelectedPos);
  const currPoFile = useAppSelector(getCurrentPOFile);
  const selectedOrders = useAppSelector(getSelectedOrders);

  const importSource = Object.keys(orderType)[currentTabIndex];

  const skuCount = useMemo(
    () =>
      cartData
        ?.map((val) => val?.lines?.length || 0)
        .reduce((prev, curr) => prev + curr, 0),
    [cartData]
  );

  const subTexts = useMemo(() => {
    if (variant === 'success') {
      return [
        {
          highlight: false,
          text: `${skuCount > 1 ? 'Total ' : ''}${Strings.X_PRODUCTS.replace(
            'X',
            skuCount?.toString()
          )}${skuCount > 1 ? 's' : ''} ${Strings.WILL_CHECKOUT}`,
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
          text: deleteLinesCount > 0 ? `containing` : '',
        },
        {
          highlight: true,
          text:
            deleteLinesCount > 0
              ? `${(deleteLinesCount <= 1
                  ? Strings.X_SKUS.slice(0, 5)
                  : Strings.X_SKUS
                ).replace('X', deleteLinesCount?.toString())}?`
              : '',
        },
      ];
    }
  }, [variant, importSource, selectedPos, skuCount, deleteLinesCount]);
  return (
    <BottomSheetView
      onLayout={handleContentLayout}
      style={[
        globalStyles.flex1,
        isAndroid() && globalStyles.pV24,
        isIos() && globalStyles.pT20,
        isIos() && globalStyles.pB16,
        globalStyles.borderRd16,
        { backgroundColor: colors['lightTheme'].secondary },
      ]}
    >
      <View style={[globalStyles.flexColAlCenterJcCenter, globalStyles.pH24]}>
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
              globalStyles.ttHovesBold20,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {variant === 'success' ? Strings.CONFIRMATION : Strings.WARNING}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              globalStyles.textAlignCenter,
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
      </View>
      <Divider style={[globalStyles.divider]} />
      <View style={[globalStyles.flexRowAlCenter]}>
        <TouchableOpacity
          onPress={cancelButtonOnPress}
          style={[globalStyles.flex1, globalStyles.pV20]}
          disabled={isLoading}
        >
          <Text
            style={[
              globalStyles.ttHovesBold16,
              globalStyles.textAlignCenter,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            Cancel
          </Text>
        </TouchableOpacity>
        <Divider style={[globalStyles.verticalDivider]} />
        <TouchableOpacity
          onPress={primaryButtonOnPress}
          style={[globalStyles.flex1, globalStyles.pV20]}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator
              size={'small'}
              color={
                variant === 'success'
                  ? colors['lightTheme'].brandiesBlue
                  : colors['lightTheme'].red
              }
            />
          ) : (
            <Text
              style={[
                globalStyles.ttHovesBold16,
                globalStyles.textAlignCenter,
                {
                  color:
                    variant === 'success'
                      ? colors['lightTheme'].brandiesBlue
                      : colors['lightTheme'].red,
                },
              ]}
            >
              {variant === 'success' ? 'Check Out' : 'Delete'}
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </BottomSheetView>
  );
};
