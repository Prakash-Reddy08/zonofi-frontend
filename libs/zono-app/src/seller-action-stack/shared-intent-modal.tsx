import { ReactNode, Ref, forwardRef, useMemo } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import {
  ACTUAL_WIDTH,
  BottomSheetModalWrapper,
  SVGS,
  Strings,
  colors,
  getDocTypeIcon,
  getFileExtension,
  globalStyles,
} from '@zonofi/zono-app';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'react-native';
import Icon from 'react-native-easy-icon';
import { StyleSheet } from 'react-native';
import { Divider } from 'react-native-paper';
import { getSharedIntent, useAppSelector } from '@zonofi/seller-rtk-store';

interface SharedIntentModalProps {}

export const SharedIntentModal = forwardRef(
  (props: SharedIntentModalProps, ref: Ref<BottomSheetModal>) => {
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const sharedIntent = useAppSelector(getSharedIntent);
    const snapPoints = useMemo(() => ['CONTENT_HEIGHT'], [sharedIntent?.uri]);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    const onClose = () => {
      ref.current?.close();
    };

    const fileIcon = getDocTypeIcon(getFileExtension(sharedIntent?.type));
    const isImage = sharedIntent?.uri?.includes('image');
    const getIconView = (icon: JSX.Element) => {
      return (
        <View
          style={[
            globalStyles.p20,
            {
              backgroundColor: colors['lightTheme'].cloudedPearl,
            },
          ]}
        >
          {icon}
        </View>
      );
    };

    const actions = [
      {
        icon: <SVGS.CreateOrderSmall />,
        text: Strings.CREATE_ORDER,
      },
      {
        icon: <SVGS.InvoiceUploadSmall />,
        text: Strings.UPLOAD_AS_INVOICE,
      },
      {
        icon: <SVGS.GalleryBlueSmall />,
        text: Strings.SEND_AS_IMAGE,
      },
    ];

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        topInset={statusBarHeight}
        onDismiss={onClose}
        onBackdropPress={onClose}
        backgroundStyle={{
          backgroundColor: colors['lightTheme'].background,
        }}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[globalStyles.flex1]}
        >
          <View style={[globalStyles.flex1, globalStyles.pH20]}>
            <View style={[globalStyles.flexRowAlCenter, globalStyles.flex1]}>
              <TouchableOpacity onPress={onClose} style={globalStyles.flex1}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    {
                      color: colors['lightTheme'].brandiesBlue,
                    },
                  ]}
                >
                  {Strings.CLOSE}
                </Text>
              </TouchableOpacity>
              <Text
                style={[
                  globalStyles.flex1,
                  globalStyles.ttHovesDemiBold16,
                  globalStyles.textAlignCenter,
                  {
                    color: colors['lightTheme'].primaryTextBlack,
                  },
                ]}
              >
                {Strings.SHARE}
              </Text>
              <View style={globalStyles.flex1} />
            </View>
            {isImage ? (
              <Image
                source={{ uri: sharedIntent?.uri }}
                style={[
                  styles.image,
                  globalStyles.alignSelfCenter,
                  {
                    width: ACTUAL_WIDTH * 0.3,
                    height: ACTUAL_WIDTH * 0.3,
                    borderRadius: 12,
                    marginTop: 24,
                  },
                ]}
              />
            ) : (
              <View style={[globalStyles.alCentJcCenter, globalStyles.mT24]}>
                {fileIcon}
              </View>
            )}
            <Text
              style={[
                globalStyles.alignSelfCenter,
                globalStyles.mT26,
                globalStyles.mB12,
                globalStyles.ttHovesBold10,
                globalStyles.letterSpaceOneAndtwoTenth,
                globalStyles.lineHeight18,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                },
              ]}
            >
              {Strings.USE_X_TO.replace(
                'X',
                isImage
                  ? 'IMAGE'
                  : getFileExtension(sharedIntent?.type)?.toUpperCase()
              )}
            </Text>
            <View
              style={[
                globalStyles.borderRd12,
                {
                  backgroundColor: colors['lightTheme'].white,
                },
              ]}
            >
              {actions.map((item, index) => (
                <>
                  <TouchableOpacity
                    style={[
                      globalStyles.flexRowAlCenterJcSpaceBetn,
                      globalStyles.pL14,
                      //   globalStyles.borderWidth1,
                      globalStyles.pV16,
                    ]}
                  >
                    <View
                      style={[
                        globalStyles.flexRowAlCenter,
                        globalStyles.gap8,
                        // globalStyles.borderWidth1,
                      ]}
                    >
                      <View
                        style={[
                          globalStyles.alCentJcCenter,
                          {
                            backgroundColor: colors['lightTheme'].cloudedPearl,
                          },
                          globalStyles.p12,
                          globalStyles.borderRd50,
                        ]}
                      >
                        {item.icon}
                      </View>
                      <Text
                        style={[
                          globalStyles.ttHovesMedium16,
                          {
                            color: colors['lightTheme'].primaryTextBlack,
                          },
                        ]}
                      >
                        {item.text}
                      </Text>
                    </View>
                    <Icon
                      type={'antdesign'}
                      name="right"
                      size={22}
                      color={colors['lightTheme'].midGrey}
                      style={[globalStyles.mR20]}
                    />
                  </TouchableOpacity>
                  {index !== actions.length - 1 && (
                    <Divider
                      style={[
                        globalStyles.dividerGray,
                        { backgroundColor: colors['lightTheme'].background },
                      ]}
                    />
                  )}
                </>
              ))}
            </View>
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    // width: 100,
    // height: 100,
    // backgroundColor: 'white',
    shadowColor: 'grey', // Shadow color
    shadowOffset: { width: 0, height: 3 }, // x = 0pt, y = 3pt
    shadowOpacity: 0.5, // Opacity of the shadow
    shadowRadius: 12, // Blur radius = 6pt
    elevation: 12, // For Android
  },
});
