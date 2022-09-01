import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Image,
  ActivityIndicator,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import MoreVertIcon from '../../../Common/Components/Icons/MoreVertIcon';
import FileUpload from '../../../Common/Components/Icons/FileUpload';
import LinearGradient from 'react-native-linear-gradient';
import { Strings } from '../constants';
import { mediaService } from '../../../Media/MediaService';
// import ImagePicker from 'react-native-image-crop-picker';
import { AlertMessage } from '../../../Common/Components/AlertMessage';
import { isWeb } from '../../../Common/Utils/config';
import { ResizeImages } from '../../../Common/Utils';
import { useTheme } from 'react-native-paper';
import { connect } from 'react-redux';
import { userOperations } from '../../../State/Ducks/User';
import { ekycOperations } from '../../../State/Ducks/Ekyc';
import moment from 'moment-timezone';
import { FloatingTextInput } from '../../../Common/Components/FloatingTextInput';
import { KYCStatusEnum } from '../types/enums';
import PdfIcon from '../../../Common/Components/Icons/PdfIcon';

const isWebPlatform = isWeb();

const BusinessDetails = ({
  setCurrentStep,
  workspaceId,
  getEkycDetails,
  ekycData,
  updatePanDetails,
  signUrl,
}) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const styles = makeStyles(colors);
  const [panCardNo, setPanCardNo] = useState('');
  const [pic, setPic] = useState('');
  const [base64, setBase64] = useState('');
  const [contentType, setContentType] = useState('');
  const [documentDate, setDocumentDate] = useState('');
  const [fileName, setFileName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handlePanCardNumber = (e) => {
    setPanCardNo(e);
  };

  const pancardValidation = (text) => {
    if (Strings.PAN_REGULAR_EXPRESSION.test(text)) {
      return true;
    }
    return false;
  };

  useEffect(() => {
    if (ekycData?.kycSteps) {
      setPanCardNo(getPanCardData()?.panNumber);
      getImageUrl(getPanCardData()?.fileName);
    }
  }, [ekycData]);

  const getPanCardData = () => {
    const data = ekycData?.kycSteps;
    const panObj = data?.filter(
      (item) => item?.kycStepType === KYCStatusEnum.PAN,
    );
    return panObj?.[0];
  };

  const getImageUrl = async (fileName) => {
    let type = fileName.split('.').pop();
    type === 'pdf' && setFileName(getPanCardData()?.fileName);
    const payloadObj = {
      contentType: type === 'pdf' ? 'application/pdf' : 'image/png',
      method: 'get',
      destination: 'businessDocs',
      fileName: `/${fileName}`,
      workspaceId: workspaceId,
    };
    const response = await signUrl(payloadObj);
    if (response.status === 200) {
      setPic(response?.data?.presignedUrl);
      setContentType(type === 'pdf' ? 'application/pdf' : 'image/png');
      getBase64FromUrl(response?.data?.presignedUrl).then((result: string) =>
        setBase64(result.replace('data:', '').replace(/^.+,/, '')),
      );
      setDocumentDate(moment().format(Strings.DATE_FORMAT_API));
    } else {
      console.log('Error in getting image path');
    }
  };

  const getEkycData = async () => {
    try {
      const payload: any = {
        workspaceId: workspaceId,
        includeStep: true,
      };
      const response: any = await getEkycDetails(payload);
    } catch (error) {
      console.log('error');
    }
  };

  const savePanCardDetails = async () => {
    setIsLoading(true);
    const panCardObj = {
      workspaceId: workspaceId,
      panNumber: panCardNo,
      documentDate: documentDate,
      base64Content: base64,
      contentType: contentType,
    };
    const response = await updatePanDetails(panCardObj);
    if (response.status === 200) {
      getEkycData();
      setIsLoading(false);
    } else {
      console.log('Error in posting pan details');
    }
  };
  const handleSubmit = () => {
    if (pancardValidation(panCardNo)) {
      if (pic) {
        savePanCardDetails();
      } else {
        AlertMessage(Strings.UPLOAD_PANCARD, Strings.PANCARD_PHOTO_TOAST_TEXT);
      }
    } else {
      AlertMessage(
        Strings.PANCARD_NUMBER_TOAST_TITLE,
        Strings.PANCARD_NUMBER_TOAST_TEXT,
      );
    }
  };
  const getBase64FromUrl = async (url) => {
    const data = await fetch(url);
    const blob = await data.blob();
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = () => {
        const base64data = reader.result;
        resolve(base64data);
      };
    });
  };
  const uploadPanImage = async () => {
    const media = await mediaService.pickImagesWeb();
    setPic(media[0].path);
    setDocumentDate(moment().format(Strings.DATE_FORMAT_API));
    setBase64(media[0].path.replace('data:', '').replace(/^.+,/, ''));
    setContentType(media[0].mime);
    setFileName('');
  };
  const uploadPanImageMobile = () => {
    // ImagePicker.openPicker({
    //   multiple: false,
    //   mediaType: 'photo',
    // }).then(async (image) => {
    //   const resizedPics = await ResizeImages(image);
    //   setPic(resizedPics[0].path);
    //   setDocumentDate(moment().format(Strings.DATE_FORMAT_API));
    //   setBase64(resizedPics[0].path.replace('data:', '').replace(/^.+,/, ''));
    //   setContentType(resizedPics[0].mime);
    //   setFileName('');
    // });
  };
  return (
    <View style={styles.businessDetailsContainer}>
      <View style={styles.panCardTitleContainer}>
        <Text style={styles.panHeader}>{Strings.PANCARD_HEADER}</Text>
        <Text style={styles.panSubHeader}>{Strings.PANCARD_SUB_HEADER}</Text>
      </View>
      <View style={styles.panDetailContainer}>
        <Text style={styles.detailsTitle}>{Strings.PANCARD_NUMBER}</Text>
        <FloatingTextInput
          containerStyle={styles.viewInput}
          placeholderTextstyle={[
            theme.fonts.regular,
            styles.placeholderTextstyle,
          ]}
          titleActiveColor="#9295a5"
          titleInactiveColor="#9295a5"
          textInputStyles={[theme.fonts.regular, styles.textInputStyle]}
          title={Strings.PANCARD_NUMBER_PLACEHOLDER}
          value={panCardNo}
          onChangeText={(e) => handlePanCardNumber(e)}
        />
      </View>
      <View style={styles.panDetailContainer}>
        <Text style={styles.detailsTitle}>{Strings.PANCARD_UPLOAD}</Text>
        {pic ? (
          <View style={styles.imageContainer}>
            {contentType === 'application/pdf' ? (
              <View style={styles.pdfContainer}>
                <PdfIcon />
                {fileName && <Text style={styles.pdfText}>{fileName}</Text>}
              </View>
            ) : (
              <Image style={styles.image} source={{ uri: pic }} />
            )}
            <View style={styles.imageFooter}>
              <Text style={styles.footerText}>{Strings.PAN_CARD}</Text>
              <TouchableOpacity
                onPress={() => {
                  isWebPlatform ? uploadPanImage() : uploadPanImageMobile();
                }}>
                <MoreVertIcon
                  height={22}
                  width={20}
                  color={colors.textColor5}
                />
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <TouchableOpacity
            onPress={() => {
              isWebPlatform ? uploadPanImage() : uploadPanImageMobile();
            }}
            style={styles.uploadImage}>
            <FileUpload color={colors.white} />
            <Text style={styles.uploadText}>{Strings.UPLOAD_PAN}</Text>
          </TouchableOpacity>
        )}
      </View>
      <LinearGradient
        colors={isLoading ? ['#34353eaf', '#2a2a2baf'] : ['#50c9ff', '#007ab2']}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 0.0, x: 1.0 }}
        style={
          isWebPlatform ? styles.linearGradient : styles.linearGradientMobile
        }>
        <TouchableOpacity
          disabled={isLoading}
          onPress={() => {
            handleSubmit();
          }}
          style={styles.startButtonContainer}>
          {isLoading && (
            <ActivityIndicator
              color={colors.white}
              size={'small'}
              style={{
                marginRight: 10,
              }}
            />
          )}
          <Text
            style={isLoading ? styles.buttonTextDisabled : styles.buttonText}>
            {Strings.CONTINUE_BUTTON}
          </Text>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
};

const makeStyles = (colors: any) =>
  EStyleSheet.create({
    businessDetailsContainer: {
      display: 'flex',
      flexDirection: 'column',
      marginTop: '40rem',
      width: isWebPlatform ? '22%' : '90%',
      flex: 1,
    },
    panHeader: {
      color: colors.white,
      fontSize: '18rem',
      lineHeight: '21rem',
      letterSpacing: 0,
      opacity: 1,
      textAlign: 'center',
    },
    panSubHeader: {
      color: colors.textColor2,
      letterSpacing: 0,
      opacity: 1,
      textAlign: 'center',
      fontSize: '10rem',
      lineHeight: '30rem',
    },
    panDetailContainer: {
      marginBottom: '30rem',
    },
    panCardTitleContainer: {
      display: 'flex',
      marginBottom: '30rem',
    },
    linearGradient: {
      borderRadius: 6,
      marginTop: '10rem',
    },
    linearGradientMobile: {
      borderRadius: 6,
      bottom: '20rem',
      position: 'absolute',
      width: '100%',
    },
    startButtonContainer: {
      borderRadius: 6,
      height: '56rem',
      width: '100%',
      opacity: 1,
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    detailsTitle: {
      color: colors.white,
      letterSpacing: 0,
      opacity: 1,
      fontSize: '16rem',
      lineHeight: '21rem',
    },
    detailsSubText: {
      color: colors.textColor2,
      letterSpacing: 0,
      opacity: 1,
      textAlign: 'left',
      fontSize: '14rem',
      lineHeight: '25rem',
    },
    viewInput: {
      borderColor: colors.borderColor1,
      height: '65rem',
      borderWidth: 1,
      borderRadius: 6,
      marginTop: '10rem',
      justifyContent: 'center',
      paddingTop: '20rem',
      zIndex: 0,
    },
    textInput: {
      color: colors.white,
      letterSpacing: 0,
      opacity: 1,
      fontSize: '14rem',
      lineHeight: '25rem',
    },
    textInputStyle: {
      color: colors.white,
      letterSpacing: 0,
      opacity: 1,
      fontSize: '20rem',
      lineHeight: '24rem',
      paddingVertical: 0,
      paddingLeft: '15rem',
    },
    footerText: {
      color: colors.white,
      letterSpacing: 0,
      opacity: 1,
      fontSize: '14rem',
      lineHeight: '24rem',
      fontWeight: '600',
    },
    uploadText: {
      color: colors.white,
      marginLeft: '5rem',
      fontSize: '12rem',
      lineHeight: '15rem',
      fontWeight: '600',
    },
    buttonText: {
      color: colors.white,
      fontSize: '16rem',
      fontWeight: 'bold',
    },
    buttonTextDisabled: {
      color: colors.borderColor1,
      fontSize: '16rem',
      fontWeight: 'bold',
      marginRight: 15,
    },
    imageContainer: {
      borderColor: colors.borderColor1,
      width: '95%',
      borderWidth: 1,
      borderRadius: 6,
      opacity: 1,
      marginTop: '10rem',
      display: 'flex',
      flex: 1,
    },
    pdfContainer: {
      width: '100%',
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
    },
    pdfText: {
      color: colors.white,
      fontSize: '16rem',
      marginLeft: '20rem',
      fontWeight: 'bold',
    },
    image: {
      margin: '10rem',
      marginBottom: '-10rem',
      borderRadius: 6,
      height: '151rem',
    },
    imageFooter: {
      backgroundColor: colors.borderColor1,
      zIndex: 1,
      borderRadius: 6,
      height: '51rem',
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingLeft: '5rem',
      paddingRight: '5rem',
    },
    uploadImage: {
      backgroundColor: colors.borderColor1,
      width: '50%',
      height: '34rem',
      borderRadius: 4,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      marginTop: '10rem',
    },
    placeholderTextstyle: {
      marginTop: isWebPlatform ? undefined : -4,
    },
  });

const mapStateToProps = () => {
  const user = userOperations.getUser();
  const ekycData = ekycOperations.getEkycData();
  return {
    workspaceId: user.workspaceId,
    ekycData: ekycData,
  };
};

const mapDispatchToProps = {
  updatePanDetails: ekycOperations.updatePanDetails,
  getEkycDetails: ekycOperations.getEkycDetails,
  signUrl: ekycOperations.signUrl,
};

export default connect(mapStateToProps, mapDispatchToProps)(BusinessDetails);
