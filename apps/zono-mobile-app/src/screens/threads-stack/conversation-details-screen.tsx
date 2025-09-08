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
} from '@zonofi/zono-app';
import { camelCase, startCase } from 'lodash';
import React, { useRef, useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';

export const ConversationDetailsScreen: React.FC<
  ThreadsStackNavProps<'ConversationDetailsScreen'>
> = ({ navigation }) => {
  const assignMembersModalRef = useRef<BottomSheetModal>(null);

  const workspaceId = useAppSelector(getWorkspaceId);
  const currentConversation = useAppSelector(getCurrentConversation);
  const {
    conversationId = '',
    customerName = '',
    status = '',
    summary = '',
    metadata: { assignedTo = [], tags = [] },
  } = currentConversation as ConversationData;

  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  const statusClass = StatusClassMap[findStatusCategory(status)];

  return (
    <ScreenWrapper
      containerStyle={{ backgroundColor: colors['lightTheme'].cloudedPearl }}
      backgroundColor={colors['lightTheme'].white}
    >
      <TopHeader
        headerText={customerName}
        onGoBack={handleGoBack}
        onClikInfoIcon={() => {}}
        onshowCallClick={() => {}}
        onWhatsAppClick={() => {}}
        showActionsStyle={{ gap: 0 }}
        titleTruncateLength={35}
      />
      <ScrollView>
        {currentConversation && (
          <View
            style={[
              globalStyles.p20,
              globalStyles.gap16,
              globalStyles.borderWidth1,
              globalStyles.borderRdBottom12,
              {
                backgroundColor: colors['lightTheme'].white,
                borderBottomColor: colors['lightTheme'].mistGray,
                borderTopColor: colors['lightTheme'].white,
                borderLeftColor: colors['lightTheme'].white,
                borderRightColor: colors['lightTheme'].white,
              },
            ]}
          >
            <Text
              style={[
                globalStyles.ttHovesDemiBold12,
                { color: statusClass.color },
              ]}
            >
              {startCase(status)}
            </Text>
            <View
              style={[
                globalStyles.borderBWith1,
                {
                  borderStyle: 'dashed',
                  borderColor: colors['lightTheme'].ashGray,
                },
              ]}
            />
            {summary && (
              <Text
                style={[
                  globalStyles.ttHovesDemiBold20,
                  { color: colors['lightTheme'].jetBlack },
                ]}
              >
                {summary}
              </Text>
            )}
            {tags.length > 0 && (
              <View
                style={[
                  globalStyles.flexRowAlCenter,
                  globalStyles.mT4,
                  globalStyles.gap6,
                ]}
              >
                {tags?.map((tag, index) => {
                  const tagKey = TagClassMap[findTagType(tag)];

                  return (
                    <View
                      key={index}
                      style={[
                        globalStyles.pH6,
                        globalStyles.pV2,
                        globalStyles.borderRd4,
                        { backgroundColor: tagKey.backgroundColor },
                      ]}
                    >
                      <Text
                        style={[
                          globalStyles.ttHovesDemiBold12,
                          { color: tagKey.color },
                        ]}
                      >
                        {TagsIcon[tagKey?.key as TagsKey]}{' '}
                        {startCase(camelCase(tag))}
                      </Text>
                    </View>
                  );
                })}
              </View>
            )}

            {assignedTo?.length === 0 ? (
              <TouchableOpacity
                activeOpacity={0.7}
                style={[
                  globalStyles.flexRowAlCenter,
                  globalStyles.alignSelfFlexStart,
                  globalStyles.pH12,
                  globalStyles.pV8,
                  globalStyles.borderRd50,
                  { backgroundColor: colors['lightTheme'].black },
                ]}
              >
                <Icon
                  type={'simple-line-icon'}
                  name={'plus'}
                  color={colors['lightTheme'].white}
                />
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold14,
                    { color: colors['lightTheme'].white },
                  ]}
                >
                  {'Assign Team Member'}
                </Text>
              </TouchableOpacity>
            ) : (
              <View style={[globalStyles.flexRowAlCenter, globalStyles.gap4]}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    { color: colors['lightTheme'].dimGray },
                  ]}
                >
                  {'Assigned to'}
                </Text>
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    { color: colors['lightTheme'].jetBlack },
                  ]}
                >
                  {assignedTo
                    .map(({ teamMemberName }) => teamMemberName)
                    .join(', ')}
                </Text>
                <TouchableOpacity
                  hitSlop={globalStyles.hitSlopStyle}
                  activeOpacity={0.7}
                  onPress={() => {
                    dispatch(updateAlreadyAssignedMembers(assignedTo));

                    assignMembersModalRef.current?.present();
                  }}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesMedium12,
                      { color: colors['lightTheme'].brandiesBlue },
                    ]}
                  >
                    {'Modify'}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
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
    </ScreenWrapper>
  );
};
