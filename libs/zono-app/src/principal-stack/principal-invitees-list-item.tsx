import {
  SelectedPrincipal,
  dispatch,
  updateSelectedPrincipal,
} from '@zonofi/seller-rtk-store';
import {
  InviteModalDetails,
  PrincipalListItemType,
  PrincipalsModalListDetails,
} from '../types';
import { Strings, TourGuideConfig, ZONOAPPROUTES } from '../constants';
import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Avatar, Tag, Text } from '../common';
import _ from 'lodash';
import React, { useMemo } from 'react';
import { Divider } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { CopilotStep, walkthroughable } from 'react-native-copilot';

interface PrincipalInviteesListItemProps {
  item: string | PrincipalsModalListDetails;
  index: number;
  selectedPrincipalAccount: SelectedPrincipal;
  navigation: any;
  onPressInvite: (details: InviteModalDetails) => void;
  isLast?: boolean;
}
const CoPilotView = walkthroughable(View);
export const PrincipalInviteesListItem: React.FC<
  PrincipalInviteesListItemProps
> = ({
  index,
  item,
  selectedPrincipalAccount,
  navigation,
  onPressInvite,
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
          customerCode: workspace?.customerCode,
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
          globalStyles.ttHovesMedium14,
          globalStyles.mT12,
          globalStyles.mH20,
          globalStyles.pB10,
          {
            color: colors['lightTheme'].charcoal,
          },
        ]}
      >
        {item}
      </Text>
    );
  } else {
    return index === 1 ? (
      <CopilotStep
        text={TourGuideConfig.one.text}
        order={TourGuideConfig.one.order}
        name={TourGuideConfig.one.name}
      >
        <CoPilotView
          style={[
            // globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].transparent },
          ]}
        >
          <InviteListTouchableItem
            isSelected={isSelected}
            item={item}
            onItemPress={onItemPress}
          />
        </CoPilotView>
      </CopilotStep>
    ) : (
      <View key={index}>
        <InviteListTouchableItem
          isSelected={isSelected}
          item={item}
          onItemPress={onItemPress}
        />
        {!isLast && (
          <Divider style={[globalStyles.divider, globalStyles.mH20]} />
        )}
      </View>
    );
  }
};

interface InviteListTouchableItemProps {
  isSelected: boolean;
  item: PrincipalsModalListDetails;
  onItemPress: (item: PrincipalsModalListDetails) => void;
}
const InviteListTouchableItem: React.FC<InviteListTouchableItemProps> = ({
  isSelected,
  item,
  onItemPress,
}) => {
  return (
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
                globalStyles.ttHovesDemiBold16,

                {
                  color: colors['lightTheme'].textPrimary,
                },
              ]}
            >
              {_.startCase(item.spaceName)}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                { color: colors['lightTheme'].grey87Opacity },
              ]}
            >
              {(item.type === PrincipalListItemType.WORKSPACES
                ? item?.customerCode
                : item?.customerDetails?.distributorCode) || ''}
            </Text>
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
  );
};
