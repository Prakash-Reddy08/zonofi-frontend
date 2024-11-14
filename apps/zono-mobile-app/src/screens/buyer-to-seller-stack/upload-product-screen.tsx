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
} from '@zonofi/zono-app';
import { BuyerToSellerStackNavProps } from '../../navigation';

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
  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  const onUploadFile = () => {};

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

        <UploadFileView
          onUploadFilePress={onUploadFile}
          title={Strings.UPLOAD_FILE}
        />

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
