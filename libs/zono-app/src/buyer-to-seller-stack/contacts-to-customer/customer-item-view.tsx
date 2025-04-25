import { useMemo, useState } from 'react';
import { View, ViewStyle, TouchableOpacity, TextStyle } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import {
  useAppSelector,
  AllContactsData,
  getBuyerSelectedIds,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '../../assets';
import { colors, globalStyles } from '../../styles';
import { Avatar, Divider, Text } from '../../common';
import { CampaignaCustomerStatus } from '../../types';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import { CustomerItemActions } from './customer-item-actions';
import { CustomerOrderActions } from './customer-order-actions';

interface CustomerItemView {
  item: AllContactsData;
  index: number;
  datalength?: number;
  onCustomerPress?: (
    id: string,
    isSingleSelection?: boolean,
    customerId?: string
  ) => void;
  isDisabled?: boolean;
  showSelection?: boolean;
  showStatus?: boolean;
  containerStyle?: ViewStyle;
  loading?: boolean;
  selectedCustomer?: string;
  needTopRadius?: boolean;
  localSelectedIds?: (string | number)[];
  showRemove?: boolean;
  onRemovePress?: (id: string) => void;
  removeLoader?: boolean;
  checkMode?: string;
  labelStyles?: TextStyle;
  selectionMode?: 'single' | 'multiple';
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
  localSelectedIds = [],
  showRemove = false,
  onRemovePress,
  removeLoader,
  checkMode = '',
  labelStyles,
  selectionMode = 'multiple',
}) => {
  const allSelectedCustomerIds = useAppSelector(getBuyerSelectedIds) ?? [];
  const isSelected = allSelectedCustomerIds?.includes(item?.id);
  const { customerDetails } = item || {};
  const localSelected = localSelectedIds?.includes(item?.id);
  const [removeCustomerId, setRemoveCustomerId] = useState<string>('');

  const handleCustomerPress = (id: string, customerId?: string) => {
    if (onCustomerPress) {
      onCustomerPress(id, selectionMode === 'single', customerId);
    }
  };

  const isSingleAndSelected = useMemo(
    () => selectionMode === 'single' && isSelected,
    [selectionMode, isSelected]
  );

  const messageStatusComponents: Record<
    CampaignaCustomerStatus,
    {
      text: string;
      textStyle: object;
      icon?: JSX.Element;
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

  const singleSelectionStyles = useMemo(() => {
    if (isSingleAndSelected) {
      return {
        container: [
          globalStyles.mH8,
          globalStyles.mV12,
          globalStyles.borderRd8,
          globalStyles.pH0,
          { backgroundColor: colors['lightTheme'].whiteSmoke },
        ],
      };
    }
    return { container: [] };
  }, [isSingleAndSelected]);

  return (
    <View
      style={[
        {
          backgroundColor:
            (isDisabled && isSelected) || !customerDetails?.isActive
              ? colors['lightTheme'].lightGray
              : colors['lightTheme'].white,
        },
      ]}
    >
      <TouchableOpacity
        disabled={(isDisabled && isSelected) || !customerDetails?.isActive}
        activeOpacity={0.8}
        style={[
          globalStyles.pV12,
          globalStyles.pH6,
          needTopRadius && index === 0 && globalStyles.borderRdTop12,
          index === datalength - 1 && globalStyles.borderRdBottom12,
          containerStyle,
          ...singleSelectionStyles.container,
        ]}
        onPress={() =>
          handleCustomerPress(item?.id, item?.customerDetails?.customerId)
        }
      >
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          <View style={[globalStyles.flexRowAlCenter]}>
            {loading && item?.id === selectedCustomer ? (
              <ActivityIndicator
                size={'large'}
                color={colors['lightTheme'].mistGray}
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
                labelStyles={labelStyles}
              />
            )}
            <View>
              <View style={[globalStyles.flexRowAlCenter]}>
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
                {!customerDetails?.isActive && (
                  <View style={[globalStyles.mL5]}>
                    <SVGS.LockIcon width={12} height={12} />
                  </View>
                )}
              </View>
              {customerDetails?.telephone && (
                <Text
                  style={[
                    globalStyles.ttHovesRegular12,
                    { color: colors['lightTheme'].dimGray },
                  ]}
                >
                  {customerDetails.telephone?.slice(3)}
                </Text>
              )}
            </View>
          </View>

          <CustomerItemActions
            showSelection={showSelection}
            showStatus={showStatus}
            showRemove={showRemove}
            isDisabled={isDisabled}
            isSelected={isSelected}
            localSelected={localSelected}
            checkMode={checkMode}
            customerDetails={customerDetails}
            onRemovePress={onRemovePress}
            removeLoader={removeLoader}
            itemId={item?.id}
            removeCustomerId={removeCustomerId}
            setRemoveCustomerId={setRemoveCustomerId}
            messageSentStatus={messageSentStatus}
          />
        </View>
        {isSingleAndSelected && <CustomerOrderActions />}
      </TouchableOpacity>
      {index !== datalength - 1 && (
        <Divider
          style={{
            width: ACTUAL_WIDTH * 0.76,
            alignSelf: 'flex-end',
            backgroundColor: colors['lightTheme'].snowColor,
          }}
        />
      )}
    </View>
  );
};
