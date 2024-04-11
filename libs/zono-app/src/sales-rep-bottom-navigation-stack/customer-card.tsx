import {
  dispatch,
  getSelectedPrincipalAccount,
  getUserData,
  store,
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
  name: string;
  id: string;
  inviteId: string;
  dueAmount: number;
  dueDate: string | null;
  address: string;
}

export const CustomerCard: React.FC<Props> = (props) => {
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
            customerName: startCase(camelCase(props.name)),
            inviteId: props.id,
            principalWorkspaceId: workspaceId,
            // spaceName: _.startCase(_.camelCase(props.name)),
            workspaceId: workspaceId,
            referenceNumber: 0,
            profilePic: '',
            customerCode: '',
          })
        );

        navigation.navigate(ZONOAPPROUTES.SALES_REP_PRINCIPAL_DETIALS_SCREEN, {
          params: {
            address: startCase(camelCase(props.address || '')),
          },
        });
      }}
      style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pH24]}
    >
      <View style={[globalStyles.flexRowAlCenter]}>
        <Avatar profileUrl="" title={props.name} styles={[globalStyles.mR12]} />
        <View style={[globalStyles.flexColumnAlFlexStart]}>
          <Text style={[globalStyles.ttHovesMedium16, , { color: '#091E42' }]}>
            {startCase(camelCase(props.name))}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              { color: '#44546F', maxWidth: ACTUAL_WIDTH * 0.6 },
            ]}
          >
            {startCase(camelCase(props.address))}
          </Text>
          {props.dueAmount > 0 && (
            <Text
              style={[globalStyles.poppinMedium12]}
            >{`${Strings.RUPEE_X.replace(
              'X',
              props.dueAmount.toLocaleString()
            )}`}</Text>
          )}
          {props.dueDate && (
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                globalStyles.lineHeight24,
                { color: '#8C3CFF' },
              ]}
            >{`Ordered ${moment().diff(
              moment(props.dueDate),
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
