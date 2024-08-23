import { TouchableOpacity, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  Text,
} from '@zonofi/zono-app';
import {
  getCurrentChannel,
  getUserData,
  store,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SellerActionStackNavProps } from '../../../navigation';

export const CreateNewCampaignScreen: React.FC<
  SellerActionStackNavProps<'CreateNewCampaignScreen'>
> = ({ navigation }) => {
  const channel = getCurrentChannel(store.getState());
  const useDetails = useAppSelector(getUserData);
  const { channelName } = channel || {};
  const { firstName } = useDetails || {};

  const handleGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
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
        headerText={Strings.CREATE_CAMPAIGN}
        onGoBack={handleGoBack}
        subHeaderText={`${Strings.THREADS} / ${channelName}`}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
        truncateText={false}
      />
      <View style={[globalStyles.p16]}>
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
            globalStyles.p16,
            globalStyles.borderRd12,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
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
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >
              {firstName ?? '-'}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};
