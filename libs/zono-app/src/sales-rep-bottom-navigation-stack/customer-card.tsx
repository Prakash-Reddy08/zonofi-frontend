import {
  CustomerAssignedDetail,
  dispatch,
  getSelectedAssignedCustomer,
  getSelectedPrincipalAccount,
  getUserData,
  getVisitedCustomers,
  store,
  updateSelectedAssignedCustomer,
  updateSelectedCustomerDetails,
  updateSelectedPrincipal,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { camelCase, isEmpty, startCase } from 'lodash';
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { Avatar } from '../common';
import { ACTUAL_WIDTH, Strings, ZONOAPPROUTES } from '../constants';
import moment from 'moment';
import Icon from 'react-native-easy-icon';
import { useNavigation } from '@react-navigation/native';
import { SVGS } from '../assets';

interface Props {
  index?: number;
  data: CustomerAssignedDetail;
  onOpenCheckInModal: () => void;
  onPressHandle?: () => void;
  navigationScreen?: string;
  containerStyle?: StyleProp<ViewStyle>;
}

export const CustomerCard: React.FC<Props> = ({
  index,
  data,
  onOpenCheckInModal,
  onPressHandle,
  containerStyle,
  navigationScreen,
}) => {
  const { workspaceId } = getUserData(store.getState());
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const navigation = useNavigation();
  // const selectedAssignedCustomer = useAppSelector(getSelectedAssignedCustomer);

  const loggedInUserType = useGetLoggedInUserType();
  const isSales = loggedInUserType === 'sales';
  const isPrincipal = loggedInUserType === 'principal';

  const getLatestOrderMessage = (date: string) => {
    const value = moment().diff(moment(date), 'days');
    if (value === 0) return 'Ordered today';
    if (value === 1) return 'Ordered yesterday';

    return `Ordered ${value} days ago`;
  };

  const handleUpdateAndNavigate = () => {
    dispatch(updateSelectedAssignedCustomer(data));
    dispatch(
      updateSelectedPrincipal({
        ...selectedPrincipal,
        customerName: startCase(camelCase(data?.name)),
        inviteId: data?.id,
        principalWorkspaceId: workspaceId,
        spaceName: startCase(camelCase(data?.name)),
        workspaceId: workspaceId,
        referenceNumber: 0,
        profilePic: '',
        customerCode: '',
      })
    );

    if (navigationScreen) {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
        screen: navigationScreen,
      });
    } else {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.SALES_REP_PRINCIPAL_DETIALS_SCREEN);
    }
  };

  const onCardPress = () => {
    if (
      (isPrincipal && data?.status === 'A' && Boolean(data.isActive)) ||
      isSales
    ) {
      handleUpdateAndNavigate();
    }
    onPressHandle && onPressHandle?.();
  };

  return (
    <TouchableOpacity
      onPress={onCardPress}
      disabled={
        (isPrincipal && data?.status !== 'A') ||
        (isSales && !Boolean(data?.isActive))
      }
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.pH16,
        containerStyle,
        index === 0 && globalStyles.pT10,
      ]}
    >
      <View style={[globalStyles.flexRowAlCenter]}>
        <View>
          <Avatar
            profileUrl=""
            title={data?.name}
            styles={[globalStyles.mR12]}
          />
          {!data?.isActive && (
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
        <View style={[globalStyles.flexColumnAlFlexStart, globalStyles.gap2]}>
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              { color: colors['lightTheme'].primaryTextBlack },
            ]}
          >
            {startCase(camelCase(data?.name))}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              {
                color: colors['lightTheme'].deepIndigo,
                maxWidth: ACTUAL_WIDTH * 0.6,
              },
            ]}
          >
            {!isEmpty(data?.physicalAddress) &&
              startCase(
                camelCase(Object.values(data?.physicalAddress).join(', '))
              )}
          </Text>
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
      </View>
      <Icon
        type="entypo"
        name="chevron-thin-right"
        size={20}
        color={colors['lightTheme'].textFour}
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
