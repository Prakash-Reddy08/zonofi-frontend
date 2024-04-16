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
} from '@zonofi/seller-rtk-store';
import { camelCase, startCase } from 'lodash';
import {
  StyleProp,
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

interface Props {
  data: CustomerAssignedDetail;
  onOpenCheckInModal: () => void;
  onPressHandle?: () => void;
  containerStyle?: StyleProp<ViewStyle>;
}

export const CustomerCard: React.FC<Props> = ({
  data,
  onOpenCheckInModal,
  onPressHandle,
  containerStyle,
}) => {
  const { workspaceId } = getUserData(store.getState());
  // const [fetch, response] = useLazyGetCustomerRoutesQuery();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const navigation = useNavigation();
  // const selectedAssignedCustomer = useAppSelector(getSelectedAssignedCustomer);
  const visitedCustomers = useAppSelector(getVisitedCustomers);
  // const foundCurrentCustomerInVisitedCustomersList = visitedCustomers.find(
  //   (visitedCustomer) => visitedCustomer?.customerId === data?.id
  // );
  return (
    <TouchableOpacity
      onPress={() => {
        dispatch(updateSelectedAssignedCustomer(data));
        dispatch(
          updateSelectedPrincipal({
            ...selectedPrincipal,
            customerName: startCase(camelCase(data.name)),
            inviteId: data.id,
            principalWorkspaceId: workspaceId,
            spaceName: startCase(camelCase(data.name)),
            workspaceId: workspaceId,
            referenceNumber: 0,
            profilePic: '',
            customerCode: '',
          })
        );
        // if (foundCurrentCustomerInVisitedCustomersList) {
        navigation.navigate(ZONOAPPROUTES.SALES_REP_PRINCIPAL_DETIALS_SCREEN);
        // } else {
        //   onOpenCheckInModal();
        // }
        onPressHandle && onPressHandle?.();
      }}
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.pH24,
        containerStyle,
      ]}
    >
      <View style={[globalStyles.flexRowAlCenter]}>
        <Avatar profileUrl="" title={data.name} styles={[globalStyles.mR12]} />
        <View style={[globalStyles.flexColumnAlFlexStart]}>
          <Text style={[globalStyles.ttHovesMedium16, , { color: '#091E42' }]}>
            {startCase(camelCase(data.name))}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              { color: '#44546F', maxWidth: ACTUAL_WIDTH * 0.6 },
            ]}
          >
            {startCase(
              camelCase(Object.values(data.physicalAddress).join(', '))
            )}
          </Text>
          {data.DueAmount > 0 && (
            <Text
              style={[globalStyles.poppinMedium12]}
            >{`${Strings.RUPEE_X.replace(
              'X',
              data.DueAmount.toLocaleString()
            )}`}</Text>
          )}
          {data.DueDate && (
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                globalStyles.lineHeight24,
                { color: '#8C3CFF' },
              ]}
            >{`Ordered ${moment().diff(
              moment(data.DueDate),
              'days'
            )} days ago`}</Text>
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
