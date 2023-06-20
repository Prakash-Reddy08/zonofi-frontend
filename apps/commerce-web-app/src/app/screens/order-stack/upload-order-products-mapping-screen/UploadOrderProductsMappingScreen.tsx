import React, { useContext, useEffect, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {
  ThemeContext,
  Strings,
  getDocumentAsync,
  Button,
  colors,
  FileUploadOutput,
} from '@zonofi/shared';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { TouchableOpacity } from 'react-native';
import {
  dispatch,
  getPrincipalWorkspaceDetails,
  getSelectedPrincipal,
  updateHeaderVisible,
  useAppSelector,
  useManualProductMappingMutation,
  useUploadOrderFileMutation,
} from '@zonofi/seller-rtk-store';
import { UploadOrderScreen } from '../upload-order-screen/UploadOrderScreen';
import { ProductsMappingScreen } from '../products-mapping-screen/ProductsMappingScreen';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../navigation';

export const UploadOrderProductsMappingScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [fetch, uploadFileResponse] = useUploadOrderFileMutation();
  const [fileUploaded, setFileUploaded] = useState(false);
  const [uploadedFileDetails, setUploadedFileDetails] =
    useState<FileUploadOutput>();
  const [redirectToMapping, setRedirectToMapping] = useState(false);
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const [mappingProducts, setMappingProducts] = useState(true);
  const navigate = useNavigate();
  const textStyle = {
    fontSize: 18,
    color: theme.text.primary,
  };

  const openFileSelector = () => {
    console.log('File selector opened');
    getDocumentAsync({})
      .then((res) => {
        console.log('res: ', res?.output);
        setUploadedFileDetails(res?.output[0]);
        setFileUploaded(true);
      })
      .catch((err) => {
        console.log('err: ', err);
      });
  };

  const uploadFile = () => {
    setRedirectToMapping(true);
    console.log('Called uploadFile');
    let formData = new FormData();
    formData.append('file', uploadedFileDetails.file);
    fetch({
      principalWorkspaceId: selectedPrincipal.principalWorkspaceId,
      params: {
        customerId: selectedPrincipal.inviteId,
        importSource: 'upload',
        parserType: 'C2D_ORDER',
      },
      body: formData,
    });
  };

  useEffect(() => {
    if (uploadFileResponse?.isLoading) {
      setMappingProducts(true);
    } else {
      setMappingProducts(false);
    }
  }, [uploadFileResponse?.isLoading]);

  console.log('uploadFileResponse: ', uploadFileResponse);

  const goBack = () => {
    dispatch(updateHeaderVisible(true));
    navigate(ROUTES.PRINCIPAL_ORDER_LIST);
  };

  useEffect(() => {
    dispatch(updateHeaderVisible(false));
  }, []);

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{
        flex: 1,
      }}
    >
      <View
        style={[
          styles.headerContainer,
          {
            backgroundColor: theme.dropDown.background,
          },
        ]}
      >
        {/* <View style={styles.headerNavigation}> */}
        <Pressable onPress={goBack} style={styles.headerNavigation}>
          <Icon
            type="ionicon"
            name="chevron-back"
            color={textStyle.color}
            size={28}
            style={styles.backIconStyle}
          />
          <Text
            style={{
              color: textStyle.color,
              fontSize: textStyle.fontSize,
              fontFamily: theme.fontConfig.light.fontFamily,
            }}
          >
            Create Order
          </Text>
        </Pressable>
        {/* </View> */}
        <View style={styles.headerProgress}>
          {!redirectToMapping && (
            <>
              <Text
                style={[
                  textStyle,
                  { fontFamily: theme.fontConfig.medium.fontFamily },
                ]}
              >
                Upload Order
              </Text>
              <View style={[styles.headerProgressLine]}></View>
              <Text
                style={[
                  styles.nextStep,
                  {
                    fontSize: textStyle.fontSize,
                    fontFamily: theme.fontConfig.medium.fontFamily,
                  },
                ]}
              >
                Products Mapping
              </Text>
            </>
          )}
          {redirectToMapping && (
            <>
              <Icon
                type="antdesign"
                name="checkcircle"
                size={20}
                style={styles.uploadOrderIcon}
              />
              <Text
                style={[
                  styles.uploadOrderText,
                  {
                    fontSize: textStyle.fontSize,
                    fontFamily: theme.fontConfig.medium.fontFamily,
                  },
                ]}
              >
                Upload Order
              </Text>
              <View style={[styles.headerProgressLine]}></View>
              <Text
                style={[
                  textStyle,
                  { fontFamily: theme.fontConfig.medium.fontFamily },
                ]}
              >
                Products Mapping
              </Text>
            </>
          )}
        </View>
      </View>
      {!redirectToMapping && (
        <UploadOrderScreen
          fileUploaded={fileUploaded}
          uploadedFileDetails={uploadedFileDetails}
          openFileSelector={openFileSelector}
          uploadFile={uploadFile}
        />
      )}
      {redirectToMapping && (
        <ProductsMappingScreen
          mappingProducts={mappingProducts}
          data={uploadFileResponse?.data}
          goBack={goBack}
        />
      )}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    margin: 10,
    paddingHorizontal: '1%',
    paddingVertical: '1%',
    borderRadius: 6,
    flexDirection: 'row',
  },
  backIconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerNavigation: {
    width: '15%',
    flexDirection: 'row',
    alignItems: 'center',
    fontSize: 22,
  },
  headerProgress: {
    flexDirection: 'row',
    width: '70%',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 22,
  },
  headerProgressLine: {
    width: '5%',
    border: '1px solid #9295A5',
    marginHorizontal: '1%',
  },
  nextStep: {
    color: '#9295A5',
  },
  uploadIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1%',
  },
  uploadOrderIcon: {
    color: '#6BBE4D',
    marginRight: '5px',
  },
  uploadOrderText: {
    color: '#6BBE4D',
  },
  flexRow: {
    flexDirection: 'row',
  },
});
