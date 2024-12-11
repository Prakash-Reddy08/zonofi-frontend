import {
  AllContactsData,
  getBuyerSelectedIds,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { TouchableOpacity, View, ViewStyle } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { Avatar, Divider, Text } from '../../common';
import { LOTTIE, SVGS } from '../../assets';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import LottieView from 'lottie-react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

interface CustomerItemView {
  item: AllContactsData;
  index: number;
  datalength?: number;
  onCustomerPress?: (id: string) => void;
  isDisabled?: boolean;
  showSelection?: boolean;
  showStatus?: boolean;
  containerStyle?: ViewStyle;
  isLoading?: boolean;
}

type StatusType =
  | 'Sent'
  | 'Failed'
  | 'Sending'
  | 'Impression'
  | 'Engaged'
  | 'Ordered';

export const CustomerItemView: React.FC<CustomerItemView> = ({
  item,
  index,
  datalength = 0,
  onCustomerPress,
  isDisabled = false,
  showSelection = false,
  showStatus = false,
  containerStyle,
  isLoading = false,
}) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  const allSelectedCustomerIds = useAppSelector(getBuyerSelectedIds) ?? [];
  const isSelected = allSelectedCustomerIds?.includes(item?.id);
  const { customerDetails } = item || {};

  const messageStatusComponents: Record<
    StatusType,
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
      icon: <SVGS.SelectedNeon />,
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
      viewStyle: { ...globalStyles.mR4 },
    },
    Impression: {
      text: Strings.IMPRESSION,
      textStyle: { color: colors['lightTheme'].dimGray, ...globalStyles.mR8 },
      icon: <SVGS.SelectedNeon />,
    },
    Engaged: {
      text: Strings.ENGAGED,
      textStyle: { color: colors['lightTheme'].dimGray, ...globalStyles.mR8 },
      icon: <SVGS.SelectedNeon />,
    },
    Ordered: {
      text: Strings.ORDERED,
      textStyle: { color: colors['lightTheme'].dimGray, ...globalStyles.mR8 },
      icon: <SVGS.SelectedNeon />,
    },
    Sending: {
      text: Strings.SENDING,
      textStyle: { color: colors['lightTheme'].dimGray },
      icon: (
        <LottieView
          source={LOTTIE.CampaignStatus}
          autoPlay
          loop
          style={[globalStyles.WH34]}
        />
      ),
    },
  };

  const messageSentStatus = (status: string) => {
    const statusComponent =
      messageStatusComponents[status as StatusType] ||
      messageStatusComponents.Sending;

    return (
      <View style={[globalStyles.flexRowAlCenter, statusComponent.viewStyle]}>
        <Text
          style={[
            globalStyles.ttHovesRegular12,
            globalStyles.mR4,
            statusComponent.textStyle,
          ]}
        >
          {statusComponent.text}
        </Text>
        {statusComponent.icon}
      </View>
    );
  };

  return (
    <View style={[globalStyles.mH16]}>
      <TouchableOpacity
        disabled={isDisabled}
        activeOpacity={0.7}
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pT16,
          globalStyles.pB10,
          index === 0 && globalStyles.borderRdTop12,
          index === datalength - 1 && globalStyles.borderRdBottom12,
          { backgroundColor: colors['lightTheme'].white },
          containerStyle,
        ]}
        onPress={() => onCustomerPress?.(item?.id)}
      >
        <View style={[globalStyles.flexRowAlCenter]}>
          {isLoading ? (
            <ShimmerView
              height={ACTUAL_HEIGHT * 0.05}
              width={ACTUAL_WIDTH * 0.11}
              style={[globalStyles.borderRd100, globalStyles.mH16]}
            />
          ) : (
            <Avatar profileUrl="" title={customerDetails?.name} size={38} />
          )}

          <View>
            <ShimmerView
              visible={!isLoading}
              height={ACTUAL_HEIGHT * 0.016}
              width={ACTUAL_WIDTH * 0.3}
              style={[globalStyles.borderRd8]}
            >
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  { color: colors['lightTheme'].black },
                ]}
              >
                {customerDetails?.name}
              </Text>
            </ShimmerView>
            <ShimmerView
              visible={!isLoading}
              height={ACTUAL_HEIGHT * 0.016}
              width={ACTUAL_WIDTH * 0.3}
              style={[globalStyles.borderRd8]}
            >
              <Text
                style={[
                  globalStyles.ttHovesRegular12,
                  { color: colors['lightTheme'].dimGray },
                ]}
              >
                {customerDetails?.telephone?.slice(3)}
              </Text>
            </ShimmerView>
          </View>
        </View>
        {showSelection && (
          <View style={[globalStyles.mR10]}>
            {isSelected ? <SVGS.SelectedCheck /> : <SVGS.UnselectedCheck />}
          </View>
        )}
        {showStatus &&
          (isLoading ? (
            <View style={[globalStyles.mR10]}>
              {messageSentStatus('Sending')}
            </View>
          ) : (
            <View style={[globalStyles.mR10]}>
              {messageSentStatus(String(item?.customerDetails?.status))}
            </View>
          ))}
      </TouchableOpacity>
      {index !== datalength - 1 && (
        <Divider
          style={[{ backgroundColor: colors['lightTheme'].snowColor }]}
        />
      )}
    </View>
  );
};
