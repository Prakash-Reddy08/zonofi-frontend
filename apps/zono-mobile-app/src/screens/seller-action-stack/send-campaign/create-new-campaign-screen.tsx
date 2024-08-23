import { useState } from 'react';
import { TextInput, TouchableOpacity, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  Text,
  GradientButton,
} from '@zonofi/zono-app';
import {
  getCurrentChannel,
  getUserData,
  store,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Divider } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { SellerActionStackNavProps } from '../../../navigation';

export const CreateNewCampaignScreen: React.FC<
  SellerActionStackNavProps<'CreateNewCampaignScreen'>
> = ({ navigation }) => {
  const channel = getCurrentChannel(store.getState());
  const useDetails = useAppSelector(getUserData);
  const { channelName } = channel || {};
  const { firstName } = useDetails || {};

  const [inputs, setInputs] = useState({
    title: '',
    description: '',
  });

  const handleGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const handleTextChange = (key: keyof typeof inputs) => (text: string) => {
    setInputs((prev) => ({
      ...prev,
      [key]: text,
    }));
  };

  const handleKeyPress = (event: any) => {
    if (event.nativeEvent.key === 'Enter') {
      event.preventDefault();
    }
  };

  const inputFields = [
    {
      placeholder: Strings.ENTER_CAMPAIGN_TITILE,
      value: inputs.title,
      key: 'title' as const,
      textStyle: { ...globalStyles.ttHovesMedium16, height: 38, padding: 0 },
    },
    {
      placeholder: Strings.ENTER_CAMPAIGN_DESC,
      value: inputs.description,
      key: 'description' as const,
      textStyle: { ...globalStyles.ttHovesRegular16, height: 38, padding: 0 },
    },
  ];

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.CREATE_CAMPAIGN}
        onGoBack={handleGoBack}
        subHeaderText={`${Strings.THREADS} / ${channelName}`}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
        truncateText={false}
      />
      <View style={[globalStyles.p16]}>
        {/* CAMPAIGN_DETAILS */}
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOneAndtwoTenth,
            globalStyles.mB12,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {Strings.CAMPAIGN_DETAILS}
        </Text>

        <Text
          style={[
            globalStyles.ttHovesRegular12,
            globalStyles.mB10,
            { color: colors['lightTheme'].darkGrey },
          ]}
        >
          {Strings.ACCEPTED_FILE}
        </Text>

        <View
          style={[
            globalStyles.borderRdTop12,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <View style={[globalStyles.p16]}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {}}
              style={[
                globalStyles.pH16,
                globalStyles.pV60,
                globalStyles.borderRd12,
                globalStyles.borderWidth1plus,
                globalStyles.alCentJcCenter,
                {
                  borderStyle: 'dashed',
                  borderColor: colors['lightTheme'].lightAzure,
                  backgroundColor: colors['lightTheme'].cerulean,
                },
              ]}
            >
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  { color: colors['lightTheme'].blueRibbon },
                ]}
              >
                {Strings.UPLOAD_IMAGE}
              </Text>
            </TouchableOpacity>

            <View style={[globalStyles.mT24]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  globalStyles.mB4,
                  { color: colors['lightTheme'].secondaryBlack },
                ]}
              >
                {firstName ?? '-'}
              </Text>

              {inputFields.map((input) => (
                <TextInput
                  key={input.key}
                  style={[input.textStyle]}
                  placeholder={input.placeholder}
                  value={input.value}
                  onChangeText={handleTextChange(input.key)}
                  onKeyPress={handleKeyPress}
                  blurOnSubmit={true}
                  returnKeyType="done"
                  placeholderTextColor={colors['lightTheme'].textSecondaryGRey}
                />
              ))}

              <Text
                style={[
                  globalStyles.ttHovesRegular16,
                  globalStyles.mT8,
                  globalStyles.mB12,
                  { color: colors['lightTheme'].textSecondaryGRey },
                ]}
              >
                {Strings.HURRY_EXCLUSIVE_QUOTE}
              </Text>
            </View>
          </View>
          <Divider style={[globalStyles.divider]} />
        </View>

        <TouchableOpacity
          onPress={() => {}}
          activeOpacity={0.7}
          style={[
            globalStyles.borderRdBottom12,
            globalStyles.pV18,
            globalStyles.alCentJcCenter,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              { color: colors['lightTheme'].brandiesBlue },
            ]}
          >
            {Strings.GET_QUOTATION}
          </Text>
        </TouchableOpacity>

        {/* PRODUCTS IN CAMPAIGN */}
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOneAndtwoTenth,
            globalStyles.mB12,
            globalStyles.mT24,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {Strings.PRODUCTS_CAMPAIGN}
        </Text>

        <TouchableOpacity
          onPress={() => {}}
          activeOpacity={0.7}
          style={[
            globalStyles.borderRd12,
            globalStyles.p16,
            globalStyles.flexRowAlCenter,
            {
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
        >
          <View
            style={[
              globalStyles.p12,
              globalStyles.borderRd100,
              {
                backgroundColor: colors['lightTheme'].cerulean,
              },
            ]}
          >
            <Icon
              type={'feather'}
              name={'plus'}
              size={18}
              color={colors['lightTheme'].brandiesBlue}
            />
          </View>
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              globalStyles.mL12,
              {
                color: colors['lightTheme'].brandiesBlue,
              },
            ]}
          >
            {Strings.ADD_PRODUCTS}
          </Text>
        </TouchableOpacity>
      </View>

      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posBottom10,
          globalStyles.posLeft16,
          globalStyles.posRight16,
        ]}
      >
        <GradientButton
          onPress={() => {}}
          text={Strings.CREATE_CAMPAIGN}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={true}
          isLoading={false}
        />
      </View>
    </View>
  );
};
