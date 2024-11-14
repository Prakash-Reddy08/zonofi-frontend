import { View } from 'react-native';
import {
  Divider,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  Text,
  UploadFileView,
  AddItemsView,
  ACTUAL_WIDTH,
  GradientButton,
  MediaFile,
  DocumentView,
  Encoding,
} from '@zonofi/zono-app';
import { ErrorVariants, dispatch, showToast } from '@zonofi/seller-rtk-store';
import DocumentPicker from 'react-native-document-picker';
import { BuyerToSellerStackNavProps } from '../../navigation';
import { useState } from 'react';
import { isEmpty, isNull } from 'lodash';
import ReactNativeBlobUtil from 'react-native-blob-util';

const commonTextStyles = {
  heading: [
    globalStyles.ttHovesDemiBold10,
    globalStyles.letterSpaceOne,
    globalStyles.mB6,
    { color: colors['lightTheme'].secondaryBlack },
  ],
  body: [
    globalStyles.ttHovesRegular12,
    globalStyles.mB6,
    { color: colors['lightTheme'].darkGrey },
  ],
};

export const UploadProductScreen: React.FC<
  BuyerToSellerStackNavProps<'UploadProductScreen'>
> = ({ navigation }) => {
  const [mediafile, setMediafile] = useState<MediaFile | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  function csvToArray(csvString: string) {
    const lines = csvString.trim().split('\n');
    const headers = lines[0].split(',');

    return lines.slice(1).map((line) => {
      const values = line.split(',');
      const obj: Record<string, string> = {};
      headers.forEach((header, index) => {
        obj[header.trim()] = values[index].trim();
      });
      return obj;
    });
  }

  const onUploadFile = async () => {
    setLoading(true);
    try {
      const response = await DocumentPicker.pickSingle({
        presentationStyle: 'fullScreen',
        type: ['text/comma-separated-values', 'text/csv'],
      });
      const file = {
        path: response?.uri,
        type: String(response?.type),
      };
      const fileData = await ReactNativeBlobUtil.fs.readFile(
        response?.uri,
        Encoding.BASE_64
      );

      const dataArray = csvToArray(fileData);
      setMediafile(file);
    } catch (error) {
      dispatch(
        showToast({
          message: Strings.SOMETHING_WENT_WRONG,
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    } finally {
      setLoading(false);
    }
  };

  const onUploadProductPress = () => {};

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].background },
      ]}
    >
      <TopHeader
        headerText={Strings.UPLOAD_PRODUCT}
        onCrossPress={handleGoBack}
        subHeaderText={`${Strings.CAMPAIGN} / ${Strings.CREATE_CAMPAIGN}`}
      />
      <Divider
        style={[{ backgroundColor: colors['lightTheme'].grey50Opacity }]}
      />
      <View style={[globalStyles.p16]}>
        <Text style={[commonTextStyles.heading]}>
          {Strings.UPLOAD_PRODUCTS_FROM_FILE}
        </Text>
        <Text style={[commonTextStyles.body, globalStyles.mB12]}>
          {Strings.ACCEPTED_FILE_FORMAT}
        </Text>

        {!isEmpty(mediafile) && !isNull(mediafile) ? (
          <View>
            <DocumentView
              item={mediafile}
              needViewComponent={false}
              notImageMediaStyle={{ paddingVertical: 86 }}
              onCrossPress={() => setMediafile(null)}
            />
          </View>
        ) : (
          <UploadFileView
            onUploadFilePress={onUploadFile}
            title={Strings.UPLOAD_FILE}
          />
        )}

        <Text style={[commonTextStyles.heading, globalStyles.mT24]}>
          {Strings.ADD_NEW_PRODUCT}
        </Text>
        <Text style={[commonTextStyles.body]}>
          {Strings.ENTER_PRODUCT_DETAILS}
        </Text>

        <AddItemsView
          onAddItemsViewPress={() => {}}
          containerStyle={{ ...globalStyles.flexRowAlCenterJcSpaceBetn }}
          title={Strings.ADD_PRODUCTS}
          subHeading={Strings.FILL_OUT_INFO}
          titleStyle={{ color: colors['lightTheme'].secondaryBlack }}
          iconViewStyle={{
            ...globalStyles.p4,
            backgroundColor: colors['lightTheme'].lightIceBlue,
          }}
          subHeadingStyle={{
            ...globalStyles.mT4,
            maxWidth: ACTUAL_WIDTH * 0.65,
          }}
          titleViewStyle={{ marginLeft: -20 }}
          needRightArrow
        />
      </View>

      <View
        style={[
          globalStyles.m16,
          globalStyles.flex1,
          globalStyles.justifyContentFlexEnd,
        ]}
      >
        <GradientButton
          onPress={onUploadProductPress}
          text={`${Strings.UPLOAD_PRODUCT}s`}
          gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
          disabled={false}
          isLoading={false}
        />
      </View>
    </View>
  );
};
