import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { forwardRef, Ref, useMemo } from 'react';
import { View, Text, Image, ImageSourcePropType, Share } from 'react-native';
import { BottomSheetModalWrapper, Divider, GradientButton } from '../common';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { PNGS, SVGS } from '../assets';

interface CustomerSuccessProps {
  name: string;
  address?: string;
  routeName?: string;
}

export const CustomerSuccessModal = forwardRef(
  (
    { name, address, routeName }: CustomerSuccessProps,
    ref: Ref<BottomSheetModal>
  ) => {
    const snapPoints = useMemo(() => ['78%'], []);

    const onShare = async () => {
      ref?.current?.close();
      const shareMessage = `New Customer Added!\nCustomer Firm Name: ${name}\n${
        address ? `Address: ${address}\n` : ''
      }${routeName ? `Route: ${routeName}` : ''}`;

      try {
        await Share.share({
          message: shareMessage,
        });
      } catch (error) {
        console.error('Error sharing retailer details:', error);
      }
    };
    const onDone = () => ref?.current?.close();

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose
        handleIndicatorStyle={{ height: 0 }}
      >
        <View style={[globalStyles.pH24, globalStyles.gap24]}>
          <View style={[globalStyles.alCentJcCenter, globalStyles.gap12]}>
            <Image source={PNGS.Customer as ImageSourcePropType} />
            <Text
              style={[
                globalStyles.ttHovesDemiBold20,
                globalStyles.textAlignCenter,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {Strings.CUSTOMER_CREATION_SUCCESS}
            </Text>
          </View>

          {/* Info Card */}
          <View
            style={[
              globalStyles.p16,
              globalStyles.gap16,
              globalStyles.borderRd12,
              { backgroundColor: colors['lightTheme'].lightIceBlue },
            ]}
          >
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {Strings.REACH_OUT_TO_HEAD_OFFICE}
            </Text>
            <Divider
              style={{ backgroundColor: colors['lightTheme'].mistGray }}
            />
            <View style={[globalStyles.gap12]}>
              <View style={[globalStyles.flexRowAlCenter, globalStyles.gap12]}>
                <SVGS.Company
                  // @ts-ignore
                  height={20}
                  width={20}
                />
                <View style={[globalStyles.gap4]}>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium12,
                      { color: colors['lightTheme'].textSecondary },
                    ]}
                  >
                    {Strings.CUSTOMER_FIRM_NAME}
                  </Text>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium16,
                      { color: colors['lightTheme'].primaryTextBlack },
                    ]}
                  >
                    {name}
                  </Text>
                </View>
              </View>
              {address && (
                <View
                  style={[globalStyles.flexRowAlCenter, globalStyles.gap12]}
                >
                  <SVGS.LocationBlack
                    // @ts-ignore
                    height={20}
                    width={20}
                    fill={colors['lightTheme'].textSecondary}
                  />
                  <View style={[globalStyles.gap4]}>
                    <Text
                      style={[
                        globalStyles.ttHovesMedium12,
                        { color: colors['lightTheme'].textSecondary },
                      ]}
                    >
                      {Strings.ADDRESS}
                    </Text>
                    <Text
                      style={[
                        globalStyles.ttHovesMedium16,
                        { color: colors['lightTheme'].primaryTextBlack },
                      ]}
                    >
                      {address}
                    </Text>
                  </View>
                </View>
              )}
              {routeName && (
                <View
                  style={[globalStyles.flexRowAlCenter, globalStyles.gap12]}
                >
                  <SVGS.Map
                    // @ts-ignore
                    height={20}
                    width={20}
                  />
                  <View style={[globalStyles.gap4]}>
                    <Text
                      style={[
                        globalStyles.ttHovesMedium12,
                        { color: colors['lightTheme'].textSecondary },
                      ]}
                    >
                      {Strings.ROUTE}
                    </Text>
                    <Text
                      style={[
                        globalStyles.ttHovesMedium16,
                        { color: colors['lightTheme'].primaryTextBlack },
                      ]}
                    >
                      {routeName}
                    </Text>
                  </View>
                </View>
              )}
            </View>
          </View>

          <GradientButton
            onPress={onShare}
            gradientColor={Object.values(
              colors['lightTheme'].secondaryGradient
            )}
            text={Strings.SHARE_DETAILS}
            icon={<SVGS.Share />}
          />
          <GradientButton
            onPress={onDone}
            gradientColor={[
              colors['lightTheme'].white,
              colors['lightTheme'].white,
            ]}
            text={Strings.DONE}
            textStyle={[
              { color: colors['lightTheme'].primaryTextBlack },
              globalStyles.ttHovesDemiBold16,
            ]}
          />
        </View>
      </BottomSheetModalWrapper>
    );
  }
);
