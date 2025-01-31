import {
  ActivityIndicator,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {
  AllContactsData,
  getBuyerSelectedIds,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import { LOTTIE, SVGS } from '../../assets';
import LottieView from 'lottie-react-native';
import { colors, globalStyles } from '../../styles';
import { Avatar, Divider, Text } from '../../common';
import { CampaignaCustomerStatus } from '../../types';

interface CustomerItemView {
  item: AllContactsData;
  index: number;
  datalength?: number;
  onCustomerPress?: (id: string) => void;
  isDisabled?: boolean;
  showSelection?: boolean;
  showStatus?: boolean;
  containerStyle?: ViewStyle;
  loading?: boolean;
  selectedCustomer?: string;
  needTopRadius?: boolean;
}

export const CustomerItemView: React.FC<CustomerItemView> = ({
  item,
  index,
  datalength = 0,
  onCustomerPress,
  isDisabled = false,
  showSelection = false,
  showStatus = false,
  containerStyle,
  loading = false,
  selectedCustomer,
  needTopRadius = false,
}) => {
  const allSelectedCustomerIds = useAppSelector(getBuyerSelectedIds) ?? [];
  const isSelected = allSelectedCustomerIds?.includes(item?.id);
  const { customerDetails } = item || {};

  const messageStatusComponents: Record<
    CampaignaCustomerStatus,
    {
      text: string;
      textStyle: object;
      icon: JSX.Element;
      viewStyle?: object;
    }
  > = {
    Sent: {
      text: Strings.SENT,
      textStyle: { color: colors['lightTheme'].dimGray },
      icon: <SVGS.BlueTick />,
    },
    Failed: {
      text: Strings.FAILED,
      textStyle: { color: colors['lightTheme'].dimGray, ...globalStyles.mR8 },
      icon: (
        <SVGS.DangerXS
          //@ts-ignore
          width={20}
          height={18}
        />
      ),
      viewStyle: { ...globalStyles.mR2 },
    },
    Impression: {
      text: Strings.IMPRESSION,
      textStyle: { color: colors['lightTheme'].dimGray, ...globalStyles.mR8 },
      icon: <SVGS.ImpressionBlue />,
    },
    Engaged: {
      text: Strings.ENGAGED,
      textStyle: { color: colors['lightTheme'].dimGray, ...globalStyles.mR8 },
      icon: <SVGS.EngagedPurple />,
    },
    Ordered: {
      text: Strings.ORDERED,
      textStyle: { color: colors['lightTheme'].dimGray, ...globalStyles.mR8 },
      icon: <SVGS.OrderedGreen />,
    },
    Sending: {
      text: Strings.SENDING,
      textStyle: { color: colors['lightTheme'].dimGray },
      icon: (
        <LottieView
          source={LOTTIE.CampaignStatus}
          autoPlay
          loop
          style={[globalStyles.WH26]}
        />
      ),
    },
  };

  const messageSentStatus = (status: string) => {
    const statusComponent =
      messageStatusComponents?.[status as CampaignaCustomerStatus];

    return (
      <View style={[globalStyles.flexRowAlCenter, statusComponent?.viewStyle]}>
        <Text
          style={[
            globalStyles.ttHovesRegular12,
            globalStyles.mR4,
            statusComponent?.textStyle,
          ]}
        >
          {statusComponent?.text}
        </Text>
        {statusComponent?.icon}
      </View>
    );
  };

  return (
    <View>
      <TouchableOpacity
        disabled={isDisabled}
        activeOpacity={0.8}
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pT16,
          globalStyles.pB10,
          globalStyles.pH6,
          needTopRadius && index === 0 && globalStyles.borderRdTop12,
          index === datalength - 1 && globalStyles.borderRdBottom12,
          { backgroundColor: colors['lightTheme'].white },
          containerStyle,
        ]}
        onPress={() => onCustomerPress?.(item?.id)}
      >
        <View style={[globalStyles.flexRowAlCenter]}>
          {loading && item?.id === selectedCustomer ? (
            <ActivityIndicator
              size={'large'}
              color={colors['lightTheme'].grayishblue}
              style={[globalStyles.mH12]}
            />
          ) : (
            <Avatar
              profileUrl=""
              title={
                customerDetails?.name
                  ? customerDetails?.name
                  : customerDetails?.companyName
              }
              size={38}
            />
          )}
          <View>
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                {
                  color: colors['lightTheme'].black,
                  maxWidth: ACTUAL_WIDTH * 0.5,
                },
              ]}
              numberOfLines={2}
            >
              {customerDetails?.name
                ? customerDetails?.name
                : customerDetails?.companyName}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesRegular12,
                { color: colors['lightTheme'].dimGray },
              ]}
            >
              {customerDetails?.telephone?.slice(3)}
            </Text>
          </View>
        </View>
        {showSelection && (
          <View style={[globalStyles.mR10]}>
            {isSelected ? <SVGS.SelectedCheck /> : <SVGS.UnselectedCheck />}
          </View>
        )}
        {showStatus && (
          <View style={[globalStyles.mR10]}>
            {messageSentStatus(String(customerDetails?.status))}
          </View>
        )}
      </TouchableOpacity>
      {index !== datalength - 1 && (
        <Divider
          style={[{ backgroundColor: colors['lightTheme'].snowColor }]}
        />
      )}
    </View>
  );
};
