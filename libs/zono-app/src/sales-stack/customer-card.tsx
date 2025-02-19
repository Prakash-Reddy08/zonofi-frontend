import {
  CustomerAssignedDetail,
  dispatch,
  getSelectedPrincipalAccount,
  getUserData,
  store,
  updateCheckinCustomer,
  updateSelectedPrincipal,
  updateSellerCustomerDetails,
  useCartSummaryMutation,
  useGetLoggedInUserType,
  useLazyGetVisitsQuery,
  useLazySearchCustomerQuery,
} from '@zonofi/seller-rtk-store';
import { camelCase, isEmpty, startCase } from 'lodash';
import {
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { Avatar, Text } from '../common';
import { ACTUAL_WIDTH, ZONOAPPROUTES } from '../constants';
import moment from 'moment';
import Icon from 'react-native-easy-icon';
import { useNavigation } from '@react-navigation/native';
import { SVGS } from '../assets';
import { formatAddress, getFormattedName } from '../helpers';
import { InviteUserType } from '../types';
import { Strings } from '../locales';

interface Props {
  index?: number;
  data: CustomerAssignedDetail;
  onPressHandle?: () => void;
  navigationScreen?: string;
  containerStyle?: StyleProp<ViewStyle>;
  isLast?: boolean;
}

export const CustomerCard: React.FC<Props> = ({
  index,
  data,
  onPressHandle,
  containerStyle,
  navigationScreen,
  isLast = false,
}) => {
  const { workspaceId, inviteId = '' } = getUserData(store.getState());
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const navigation = useNavigation();
  const [getCustomerDetails] = useLazySearchCustomerQuery();
  const [fetchCartSummary] = useCartSummaryMutation();
  const [fetchVisits] = useLazyGetVisitsQuery();

  const loggedInUserType = useGetLoggedInUserType();
  const isSales = loggedInUserType === InviteUserType.SALES_LOWER;
  const isPrincipalOrIsCfa =
    loggedInUserType === InviteUserType.PRINCIPAL ||
    loggedInUserType === InviteUserType.CFA_LOWER;

  const getLatestOrderMessage = (date: string) => {
    const value = moment().diff(moment(date), 'days');
    if (value === 0) return 'Ordered today';
    if (value === 1) return 'Ordered yesterday';

    return `Ordered ${value} days ago`;
  };

  const handleUpdateAndNavigate = () => {
    dispatch(
      updateCheckinCustomer({
        id: data?.id,
        name: data?.name,
        physicalAddress: data?.physicalAddress,
      })
    );
    dispatch(
      updateSelectedPrincipal({
        ...selectedPrincipal,
        customerName: startCase(
          camelCase(isPrincipalOrIsCfa ? data?.companyName : data?.name)
        ),
        inviteId: data?.id,
        principalWorkspaceId: workspaceId,
        spaceName: startCase(
          camelCase(isPrincipalOrIsCfa ? data?.companyName : data?.name)
        ),
        workspaceId: String(workspaceId),
        referenceNumber: 0,
        profilePic: '',
        customerCode: '',
        address: isPrincipalOrIsCfa
          ? //@ts-ignore
            formatAddress(JSON.parse(data?.physicalAddress), data.cityName)
          : formatAddress(data?.physicalAddress),
        phone: data?.phone ? `+91 ${data?.phone.slice(3)}` : '',
      })
    );
    fetchCartSummary({
      sellerWorkspaceId: workspaceId || '',
      customerId: data?.id || '',
    });

    if (isSales) {
      fetchVisits({
        sellerWorkspaceId: workspaceId || '',
        isSeller: false,
        startDate: moment().format('YYYY-MM-DD').toString(),
        endDate: moment().format('YYYY-MM-DD').toString(),
        teamMemberId: inviteId,
      });
    }
    if (navigationScreen) {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
        screen: navigationScreen,
      });
    } else {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
        screen: ZONOAPPROUTES.PRINCIPAL_HOME_SCREEN,
      });
    }
  };

  const onCardPress = () => {
    if (data?.isActive) {
      handleUpdateAndNavigate();
    } else {
      getCustomerDetails({
        workspaceId: String(workspaceId),
        inviteId: String(data?.id),
        includeInactive: true,
        includeCFA: true,
      })
        .unwrap()
        .then((data) => {
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.CUSTOMER_STACK, {
            screen: ZONOAPPROUTES.SELLER_CUSTOMER_SCREEN,
          });
          dispatch(updateSellerCustomerDetails(data));
        });
    }
    onPressHandle && onPressHandle?.();
  };

  const CustomerStatus = () => {
    if (data?.status === 'A') {
      return <SVGS.Verified />;
    } else if (data?.status === 'P') {
      return (
        <Icon
          type={'entypo'}
          name={'back-in-time'}
          color={colors['lightTheme'].pumpkinOrange}
          size={14}
        />
      );
    }
  };

  return (
    <TouchableOpacity
      onPress={onCardPress}
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.pH12,
        containerStyle,
        index === 0 && [globalStyles.pT14, globalStyles.borderRdTop16],
        isLast && [globalStyles.pB14, globalStyles.borderRdBottom16],
        {
          backgroundColor: colors['lightTheme'].white,
        },
      ]}
      activeOpacity={0.7}
    >
      <View style={[globalStyles.flexRowAlCenter]}>
        <View>
          <Avatar
            profileUrl=""
            title={isPrincipalOrIsCfa ? data?.companyName : data?.name}
            styles={[globalStyles.mR12]}
          />
          {!Boolean(data?.isActive) && (
            <View
              style={[
                globalStyles.flexColAlCenterJcCenter,
                globalStyles.p4,
                globalStyles.posAbsolute,
                globalStyles.borderRd100,
                styles.lock,
              ]}
            >
              <SVGS.LockIcon />
            </View>
          )}
        </View>
        <View
          style={[
            globalStyles.gap2,
            globalStyles.justifyContentCenter,
            globalStyles.flex95Percent,
          ]}
        >
          <View style={[globalStyles.flexRowAlCenter]}>
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                globalStyles.mR4,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {(() => {
                if (isSales && !isEmpty(data?.name)) {
                  return getFormattedName(data?.name);
                }
                if (isPrincipalOrIsCfa && !isEmpty(data?.companyName)) {
                  return getFormattedName(data?.companyName);
                }
                return 'NA';
              })()}
            </Text>

            {isPrincipalOrIsCfa && <CustomerStatus />}
          </View>

          {isPrincipalOrIsCfa && (
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                {
                  color: colors['lightTheme'].textPrimaryGrey,
                },
              ]}
            >
              {data?.phone ? `+91 ${data?.phone?.slice(3)}` : '-'}
            </Text>
          )}
          {isPrincipalOrIsCfa &&
            (() => {
              //@ts-ignore
              const address = JSON.parse(data?.physicalAddress);
              if (address?.address1 || address?.address2) {
                return (
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Icon
                      type={'feather'}
                      name={'map-pin'}
                      color={colors['lightTheme'].textPrimaryGrey}
                      style={[globalStyles.mR3]}
                      size={13}
                    />
                    <Text
                      style={[
                        globalStyles.ttHovesMedium12,
                        {
                          color: colors['lightTheme'].textPrimaryGrey,
                          maxWidth: ACTUAL_WIDTH * 0.6,
                        },
                      ]}
                    >
                      {formatAddress(address, data?.cityName)}
                    </Text>
                  </View>
                );
              }
              return null;
            })()}

          {isSales &&
            (!isEmpty(data?.physicalAddress?.address1) ||
              !isEmpty(data?.physicalAddress?.address2)) && (
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  {
                    color: colors['lightTheme'].deepIndigo,
                    maxWidth: ACTUAL_WIDTH * 0.6,
                  },
                ]}
              >
                {formatAddress(data?.physicalAddress)}
              </Text>
            )}

          {isSales && (
            <View>
              {data?.DueAmount > 0 && (
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    { color: colors['lightTheme'].textPrimaryGrey },
                  ]}
                >{`${Strings.RUPEE_X.replace(
                  'X',
                  data?.DueAmount.toLocaleString()
                )} Outstanding`}</Text>
              )}
              {data?.latestOrderDate && (
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    { color: colors['lightTheme'].lightPurple },
                  ]}
                >
                  {getLatestOrderMessage(data?.latestOrderDate)}
                </Text>
              )}
              {!data?.isActive && (
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    { color: colors['lightTheme'].danger },
                  ]}
                >
                  {Strings.USER_LOCKED}
                </Text>
              )}
            </View>
          )}
        </View>
      </View>
      <Icon
        type="entypo"
        name="chevron-thin-right"
        size={20}
        color={
          isPrincipalOrIsCfa
            ? colors['lightTheme'].textPrimaryGrey
            : colors['lightTheme'].textFour
        }
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  lock: {
    backgroundColor: colors['lightTheme'].peachyBlush,
    right: 6,
    bottom: -6,
    borderWidth: 1,
    borderColor: colors['lightTheme'].white,
  },
});
