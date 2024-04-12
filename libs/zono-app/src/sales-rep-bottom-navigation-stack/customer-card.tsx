import {
  CustomerAssignedDetail,
  dispatch,
  getSelectedPrincipalAccount,
  getUserData,
  store,
  updateSelectedCustomerDetails,
  updateSelectedPrincipal,
} from '@zonofi/seller-rtk-store';
import { camelCase, startCase } from 'lodash';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Avatar } from '../common';
import { ACTUAL_WIDTH, Strings, ZONOAPPROUTES } from '../constants';
import moment from 'moment';
import Icon from 'react-native-easy-icon';
import { useNavigation } from '@react-navigation/native';

interface Props {
  data: CustomerAssignedDetail;
}

export const CustomerCard: React.FC<Props> = ({ data }) => {
  const { workspaceId } = getUserData(store.getState());
  // const [fetch, response] = useLazyGetCustomerRoutesQuery();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      onPress={() => {
        dispatch(
          updateSelectedPrincipal({
            ...selectedPrincipal,
            customerName: startCase(camelCase(data.name)),
            inviteId: data.id,
            principalWorkspaceId: workspaceId,
            // spaceName: _.startCase(_.camelCase(props.name)),
            workspaceId: workspaceId,
            referenceNumber: 0,
            profilePic: '',
            customerCode: '',
          })
        );

        dispatch(updateSelectedCustomerDetails(data));
        navigation.navigate(ZONOAPPROUTES.SALES_REP_PRINCIPAL_DETIALS_SCREEN);
      }}
      style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pH24]}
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
