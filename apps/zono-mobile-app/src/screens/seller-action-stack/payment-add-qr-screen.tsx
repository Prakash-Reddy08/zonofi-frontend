import React from 'react';
import { View, Text, TouchableOpacity, Platform, Alert } from 'react-native';
import {
  AnimatedTextInput,
  AnimatedTextInputRef,
  GradientButton,
  PaymentDetailSection,
  Strings,
  TopHeader,
  UploadMediaModal,
  colors,
  commonTextInputProps,
  globalStyles,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { SellerActionStackNavProps } from '../../navigation';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

export const PaymentAddQRScreen: React.FC<
  SellerActionStackNavProps<'PaymentAddQRScreen'>
> = ({ navigation, route }) => {
  const qrNameRef = React.useRef<AnimatedTextInputRef>(null);
  const uploadPaymentModalRef = React.useRef<BottomSheetModal>(null);
  const { data } = route.params;

  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  const onUploadQrPress = () => {
    uploadPaymentModalRef.current?.present();
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.ADD_NEW_QR}
        onGoBack={handleGoBack}
        subHeaderText={`${Strings.PAYMENT_REQUEST} / ${Strings.THREADS} / ${data}`}
      />
      <View style={[globalStyles.p16]}>
        <PaymentDetailSection
          title={Strings.PAYMENT_DETAILS}
          subtitle={Strings.PAYMENT_DETAILS_SUB_TEXT}
        />
        <View
          style={[
            globalStyles.p16,
            globalStyles.borderRd12,
            {
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
        >
          <TouchableOpacity
            onPress={onUploadQrPress}
            activeOpacity={0.7}
            style={[
              globalStyles.borderRd12,
              globalStyles.alignItemsCenter,
              globalStyles.mB20,
              globalStyles.pV42,
              {
                backgroundColor: colors['lightTheme'].cerulean,
              },
            ]}
          >
            <Icon
              type={'ionicon'}
              name={'cloud-upload-outline'}
              size={30}
              color={colors['lightTheme'].blueRibbon}
            />
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                globalStyles.mT5,
                {
                  color: colors['lightTheme'].blueRibbon,
                },
              ]}
            >
              {Strings.UPLOAD_QR_IMAGE}
            </Text>
          </TouchableOpacity>

          <AnimatedTextInput
            ref={qrNameRef}
            value={''}
            label={` ${Strings.QR_NAME} `}
            onChangeText={(text) => {}}
            onValidate={(valid) => {}}
            maxLength={16}
            containerStyle={[
              globalStyles.width100,
              globalStyles.mB20,
              globalStyles.alignSelfCenter,
              globalStyles.height50,
            ]}
            textInputheight={50}
            {...commonTextInputProps}
          />

          <GradientButton
            onPress={() => {}}
            text={Strings.ADD}
            gradientColor={Object.values(
              colors['lightTheme'].secondaryGradient
            )}
          />
        </View>
      </View>
      <UploadMediaModal
        ref={uploadPaymentModalRef}
        onDocumentOpen={() => {}}
        onCameraOpen={() => {}}
        onGalleryOpen={() => {}}
      />
    </View>
  );
};
