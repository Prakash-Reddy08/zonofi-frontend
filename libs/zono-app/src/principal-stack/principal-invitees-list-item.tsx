import {
  CustomerSummaryResponse,
  SelectedPrincipal,
  dispatch,
  updateSelectedPrincipal,
} from '@zonofi/seller-rtk-store';
import {
  InviteModalDetails,
  PrincipalListItemType,
  PrincipalsModalListDetails,
} from '../types';
import { ZONOAPPROUTES } from '../constants';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Avatar } from '../common';
import _ from 'lodash';

interface PrincipalInviteesListItemProps {
  item: string | PrincipalsModalListDetails;
  index: number;
  selectedPrincipalAccount: SelectedPrincipal;
  navigation: any;
  onPressInvite: (details: InviteModalDetails) => void;
  customerSummaryData: CustomerSummaryResponse[];
  customerSummaryResponseSuccess: boolean;
}
export const PrincipalInviteesListItem: React.FC<
  PrincipalInviteesListItemProps
> = ({
  index,
  item,
  selectedPrincipalAccount,
  navigation,
  onPressInvite,
  customerSummaryResponseSuccess,
  customerSummaryData,
}) => {
  const onPressWorkspace = (workspace: PrincipalsModalListDetails) => {
    if (workspace.id !== selectedPrincipalAccount?.id) {
      dispatch(
        updateSelectedPrincipal({
          customerName: workspace?.spaceName,
          id: workspace?.id,
          inviteId: workspace?.inviteId,
          principalWorkspaceId: workspace?.principalWorkspaceId,
          spaceName: workspace?.spaceName,
          workspaceId: workspace?.workspaceId,
          profilePic: workspace?.profilePic,
        })
      );
    }
    navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
      screen: ZONOAPPROUTES.HOME_SCREEN,
    });
  };

  if (typeof item === 'string') {
    // Rendering header
    return (
      <Text
        style={[
          globalStyles.poppinMedium14,
          {
            color: colors['lightTheme'].charcoal,
          },
        ]}
      >
        {item}
      </Text>
    );
  } else {
    return (
      <TouchableOpacity
        key={index}
        style={[
          globalStyles.flexRowAlCenter,
          globalStyles.mV12,
          globalStyles.pV12,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
        onPress={() => {
          item.type === PrincipalListItemType.WORKSPACES
            ? onPressWorkspace(item)
            : onPressInvite({
                customerCode: item?.customerDetails?.distributorCode,
                emailId: item?.customerDetails?.email,
                firmName: item?.customerDetails?.companyName,
                gstNumber: item?.customerDetails?.gstin,
                id: item?.id,
                mobileNumber: item?.mobileNumber,
                profilePic: item?.profilePic,
                spaceName: item?.spaceName,
                numberVerified: item?.numberVerified,
              });
        }}
      >
        <Avatar profileUrl={item?.profilePic} title={item?.spaceName} />
        <View style={[globalStyles.flexColumn]}>
          <Text
            style={[
              globalStyles.poppinMedium16,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {_.startCase(item.spaceName)}
          </Text>
          {customerSummaryResponseSuccess && (
            <Text
              style={[
                globalStyles.poppinMedium12,
                { color: colors['lightTheme'].grey87Opacity },
              ]}
            >
              {item.type === PrincipalListItemType.WORKSPACES
                ? customerSummaryData?.find(
                    (x) => x?.workspaceId === item?.principalWorkspaceId
                  )?.distributerCode ?? ''
                : item?.customerDetails?.distributorCode}
            </Text>
          )}
        </View>
      </TouchableOpacity>
    );
  }
};
