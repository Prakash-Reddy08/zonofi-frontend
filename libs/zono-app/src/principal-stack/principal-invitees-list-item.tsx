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
import { Strings, ZONOAPPROUTES } from '../constants';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Avatar, Tag } from '../common';
import _ from 'lodash';
import React, { useMemo } from 'react';
import { Divider } from 'react-native-paper';
import Icon from 'react-native-easy-icon';

interface PrincipalInviteesListItemProps {
  item: string | PrincipalsModalListDetails;
  index: number;
  selectedPrincipalAccount: SelectedPrincipal;
  navigation: any;
  onPressInvite: (details: InviteModalDetails) => void;
  customerSummaryData: CustomerSummaryResponse[];
  customerSummaryResponseSuccess: boolean;
  isLast?: boolean;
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
  isLast = false,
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

  const onItemPress = (item: PrincipalsModalListDetails) => {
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
  };

  const isSelected = useMemo(
    () =>
      !_.isString(item) &&
      item?.principalWorkspaceId ===
        selectedPrincipalAccount?.principalWorkspaceId,

    [selectedPrincipalAccount, item]
  );

  if (typeof item === 'string') {
    // Rendering header
    return (
      <Text
        style={[
          globalStyles.poppinMedium14,
          globalStyles.mT12,
          globalStyles.mH20,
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
      <View key={index}>
        <TouchableOpacity
          style={[
            globalStyles.flex1,

            {
              backgroundColor: isSelected
                ? colors['lightTheme'].aliceBlue
                : colors['lightTheme'].transparent,
              borderRadius: isSelected ? 60 : 0,
            },
          ]}
          onPress={() => onItemPress(item)}
        >
          <View
            style={[
              globalStyles.flex1,
              globalStyles.flexRowAlCenter,
              globalStyles.flexRowAlCenterJcSpaceBetn,
              globalStyles.mH20,
              globalStyles.pV6,
              globalStyles.mV6,
            ]}
          >
            <View style={[globalStyles.flexRowAlCenter]}>
              <Avatar
                profileUrl={item?.profilePic}
                title={item?.spaceName}
                styles={{ marginLeft: 0, marginRight: 12 }}
              />
              <View style={[globalStyles.flexColumn]}>
                <Text
                  style={[
                    globalStyles.poppinSemiBold16,

                    {
                      color: colors['lightTheme'].textPrimary,
                    },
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
            </View>
            <View style={[globalStyles.flexRowAlCenter]}>
              {item?.type === PrincipalListItemType?.INVITES && (
                <Tag
                  backgroundColor={colors['lightTheme'].apple}
                  textColor={colors['lightTheme'].textTertiary}
                  text={_.capitalize(Strings.NEW)}
                  containerStyle={[
                    globalStyles.borderRd10,
                    globalStyles.pV4,
                    globalStyles.pH8,
                  ]}
                  variant="small"
                />
              )}
              <Icon
                type="simple-line-icon"
                name="arrow-right"
                color={colors['lightTheme'].textSecondary}
                size={22}
                style={globalStyles.mL8}
              />
            </View>
          </View>
        </TouchableOpacity>
        {!isLast && (
          <Divider style={[globalStyles.divider, globalStyles.mH20]} />
        )}
      </View>
    );
  }
};
