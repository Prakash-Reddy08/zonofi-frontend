import { Z_SVGS } from '@zonofi/seller-design-system';
import { Button } from '@zonofi/seller-utilities';
import {
  colors,
  FloatingLabelInput,
  fontConfig,
  getFormattedDate,
  heightPercentageToDPBoundsViewPort as hvp,
  Strings,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
// import ImagePicker from 'react-native-image-crop-picker';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import {
  ErrorVariants,
  getKycData,
  getPanImage,
  getWorkspaceId,
  PanImage,
  showToast,
  updatePanImage,
  KYCStatus,
  useUpdatePanDetailsMutation,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useDispatch } from 'react-redux';
import { panNumberValidate, valueRequired } from '@zonofi/common';

/* eslint-disable-next-line */
export interface BusinessDetailsProps {
  currentStep: number;
  setCurrentStep: (step: number) => void;
}

export const BusinessDetails: React.FC<BusinessDetailsProps> = ({
  currentStep,
  setCurrentStep,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const kycData = useAppSelector(getKycData);
  const [panNumber, setPanNumber] = useState(
    kycData?.kycSteps?.find((x) => x.kycStepType === KYCStatus.PAN)
      ?.panNumber ?? ''
  );
  const [isValid, setIsValid] = useState(
    kycData?.kycSteps?.find((x) => x.kycStepType === KYCStatus.PAN)?.panNumber
      ? true
      : false
  );
  const dispatch = useDispatch();
  const [image, setImage] = useState<PanImage>(useAppSelector(getPanImage));

  const uploadImage = () => {
    // ImagePicker.openPicker({ mediaType: 'photo', includeBase64: true }).then(
    //   (img) => {
    //     setImage({ path: img.path, data: img.data ?? '', mime: img.mime });
    //     setIsValid(isValid && !_.isEmpty(img.data));
    //   }
    // );
  };

  const [post, response] = useUpdatePanDetailsMutation();

  const onSubmit = () => {
    if (_.isEmpty(image.data)) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'PAN image not uploaded',
          responseStatus: 'ERROR',
          type: ErrorVariants.WARNING,
        })
      );
    } else if (isValid) {
      post({
        workspaceId: workspaceId,
        panNumber: panNumber,
        base64Content: image.data,
        contentType: image.mime,
        documentDate: getFormattedDate(moment().toString(), 'date-time-query'),
      });
      dispatch(updatePanImage(image));
    }
  };

  useEffect(() => {
    if (response.isSuccess && response.data) {
      setCurrentStep(kycData?.kycSteps?.length === 3 ? 3 : currentStep + 1);
    } else if (
      !_.isEmpty(image) &&
      response.error &&
      //@ts-ignore
      response.error.data &&
      //@ts-ignore
      response.error.data.message
    ) {
      dispatch(
        showToast({
          canDisplay: true,
          //@ts-ignore
          message: JSON.parse(response.error.data.message).message,
          responseStatus: 'ERROR',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [response]);

  return (
    <View style={styles.container}>
      <View>
        <View style={styles.headingContainer}>
          <Text style={styles.header}>{Strings.PANCARD_HEADER}</Text>
          <Text style={styles.subheader}>{Strings.PANCARD_SUB_HEADER}</Text>
        </View>
        <Text style={styles.stepsText}>{Strings.PANCARD_NUMBER}</Text>
        <FloatingLabelInput
          initialValue={panNumber}
          label={Strings.PANCARD_NUMBER_PLACEHOLDER}
          validationRules={[valueRequired, panNumberValidate]}
          onChangeText={(text) => setPanNumber(text)}
          onValidate={(isValid, text) => setIsValid(isValid)}
          cursorHidden={false}
          maxLength={10}
        />
        <Text style={styles.stepsText}>{Strings.PANCARD_UPLOAD}</Text>
        {image.path ? (
          <View style={styles.imageContainer}>
            <View style={{ alignItems: 'center', justifyContent: 'flex-end' }}>
              <Image
                source={{ uri: image.path }}
                style={{ height: hp(15), width: wp(70) }}
              />
            </View>
            <View style={styles.imageFooter}>
              <Text style={styles.bottomText}>{Strings.PAN_CARD}</Text>
              <Icon
                type={'entypo'}
                name={'dots-three-vertical'}
                color={colors.white.color}
                size={18}
                onPress={uploadImage}
              />
            </View>
          </View>
        ) : (
          <Button
            //@ts-ignore
            Icon={<Z_SVGS.Upload height={13} width={18} />}
            text={Strings.UPLOAD_PAN}
            variant="plain"
            style={styles.button}
            textStyle={styles.buttonText}
            outerStyle={{ marginVertical: hp(1) }}
            onPress={uploadImage}
          />
        )}
      </View>
      <Button
        variant={isValid ? 'gradient' : 'plain'}
        text={Strings.CONTINUE}
        disabled={!isValid}
        onPress={onSubmit}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: wp(3),
    flex: 1,
    justifyContent: 'space-between',
  },
  headingContainer: {
    paddingVertical: hp(2),
  },
  header: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.white.color,
    lineHeight: 21,
  },
  subheader: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.manatee.color,
    lineHeight: 30,
  },
  stepsText: {
    ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.white.color,
    lineHeight: 21,
    marginTop: hvp(30),
  },
  button: {
    backgroundColor: colors.onyx.color,
    borderRadius: 4,
    paddingVertical: hp(1),
    width: wp(50),
  },
  buttonText: {
    fontSize: 12,
    lineHeight: 15,
    ...fontConfig.default.semiBold,
    color: colors.white.color,
  },
  imageContainer: {
    borderColor: colors.onyx.color,
    borderWidth: 1,
    borderRadius: 6,
    width: wp(80),
    paddingTop: hp(2),
  },
  imageFooter: {
    backgroundColor: colors.onyx.color,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wvp(15),
    paddingVertical: hvp(10),
  },
  bottomText: {
    ...fontConfig.default.medium,
    fontSize: 14,
    color: colors.white.color,
  },
});

export default BusinessDetails;
