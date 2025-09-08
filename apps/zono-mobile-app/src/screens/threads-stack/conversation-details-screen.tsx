import React, { useRef, useState } from 'react';
import { Linking, ScrollView, TouchableOpacity, View } from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ConversationData,
  dispatch,
  getCurrentConversation,
  getWorkspaceId,
  TagsIcon,
  TagsKey,
  updateAlreadyAssignedMembers,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  colors,
  Divider,
  findStatusCategory,
  globalStyles,
  ScreenWrapper,
  StatusClassMap,
  ThreadsStackNavProps,
  TopHeader,
  Text,
  TagClassMap,
  findTagType,
  AssignTeamMembersModal,
  CurrentConversationCard,
  ConversationInfoModal,
} from '@zonofi/zono-app';
import { camelCase, startCase } from 'lodash';
import Icon from 'react-native-easy-icon';

export const ConversationDetailsScreen: React.FC<
  ThreadsStackNavProps<'ConversationDetailsScreen'>
> = ({ navigation }) => {
  const assignMembersModalRef = useRef<BottomSheetModal>(null);
  const conversationInfoModalRef = useRef<BottomSheetModal>(null);

  const workspaceId = useAppSelector(getWorkspaceId);
  const currentConversation = useAppSelector(getCurrentConversation);
  const {
    conversationId = '',
    customerName = '',
    customerPhone = '',
    metadata: { assignedTo = [], tags = [] },
  } = currentConversation as ConversationData;

  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  return (
    <ScreenWrapper
      containerStyle={{ backgroundColor: colors['lightTheme'].cloudedPearl }}
      backgroundColor={colors['lightTheme'].white}
    >
      <TopHeader
        headerText={customerName}
        onGoBack={handleGoBack}
        onClikInfoIcon={() => conversationInfoModalRef.current?.present()}
        onshowCallClick={() => {
          Linking.openURL(`tel:${customerPhone?.slice(3) || ''}`);
        }}
        onWhatsAppClick={() => {
          Linking.openURL(
            `whatsapp://send?phone=${customerPhone?.slice(1) || ''}`,
          );
        }}
        showActionsStyle={{ gap: 0 }}
        titleTruncateLength={35}
      />
      <ScrollView>
        {/* Current convo header */}
        {currentConversation && (
          <CurrentConversationCard
            conversation={currentConversation}
            onAssignMemberPress={() => {
              dispatch(updateAlreadyAssignedMembers(assignedTo));
              assignMembersModalRef.current?.present();
            }}
          />
        )}
      </ScrollView>

      <AssignTeamMembersModal
        ref={assignMembersModalRef}
        onClose={() => {
          assignMembersModalRef?.current?.dismiss();
        }}
        id={conversationId}
        name={customerName}
      />

      <ConversationInfoModal
        ref={conversationInfoModalRef}
        handleClose={() => conversationInfoModalRef.current?.dismiss()}
        conversation={currentConversation as ConversationData}
      />
    </ScreenWrapper>
  );
};
