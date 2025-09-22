import { forwardRef, Ref } from 'react';
import { View } from 'react-native';
import { BottomSheetModal, BottomSheetFlatList } from '@gorhom/bottom-sheet';
import {
  AnimatedSearchBar,
  BottomSheetModalWrapper,
  Text,
} from '../../../../common';
import { colors, globalStyles } from '../../../../styles';
import { SVGS } from '../../../../assets';
import Icon from 'react-native-easy-icon';
import { Strings } from '../../../../locales';
import { ModalHeaderWithClose } from './modal-header-with-close';
import { ActivityIndicator } from 'react-native-paper';
import { TeamMemberCard } from './team-member-card';
import { CampaignCustomerLoader } from '../../../../campaign-stack';
import { ACTUAL_WIDTH } from '../../../../constants';
import { useAssignTeamMembers } from '../../hooks';

interface AssignTeamMembersModalProps {
  id: string;
  name: string;
  onClose?: () => void;
}

export const AssignTeamMembersModal = forwardRef(
  (props: AssignTeamMembersModalProps, ref: Ref<BottomSheetModal>) => {
    const { id, name, onClose } = props;
    const {
      assignedMembers,
      suggestedMembers,
      loadingMemberId,
      handleEndReached,
      handleClose,
      onTeamMemberPress,
      onRemovePress,
      isLoading,
      pageLoading,
    } = useAssignTeamMembers({ conversationId: id, onClose });

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={['96%']}
        enablePanDownToClose={false}
        enableDynamicSizing={false}
        onBackdropPress={handleClose}
        handleComponent={null}
        onDismiss={handleClose}
      >
        <View
          style={[
            globalStyles.flex1,
            globalStyles.borderRdTop16,
            globalStyles.pV20,
            globalStyles.pH16,
            { backgroundColor: colors['lightTheme'].whisperBlue },
          ]}
        >
          {/* Header */}
          <ModalHeaderWithClose
            title={Strings.ASSIGN_TEAM_MEMBER_LOWER}
            subTitle={name}
            handleClose={handleClose}
          />

          {/* Search */}
          <AnimatedSearchBar
            placeholder={Strings.SEARCH}
            showSearchIcon
            iconColor={colors['lightTheme'].dimGray}
            placeholderTextColor={colors['lightTheme'].dimGray}
            placeHolderStyle={[
              globalStyles.ttHovesRegular16,
              globalStyles.height40,
            ]}
            ICON_SIZE={18}
            autoFocus={false}
            searchParentViewStyle={{
              ...globalStyles.pH0,
              ...globalStyles.pB16,
            }}
            searchContainerStyle={{
              ...globalStyles.borderWidth1,
              borderColor: colors['lightTheme'].mistGray,
              backgroundColor: colors['lightTheme'].white,
            }}
            hideVerticalSpace
            hideCancel
          />

          <View style={[globalStyles.gap20, globalStyles.flex1]}>
            {/* Assigned */}
            <View style={[globalStyles.gap8]}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold12,
                  globalStyles.mL16,
                  { color: colors['lightTheme'].dimGray },
                ]}
              >
                {Strings.ASSIGNED}
              </Text>

              {assignedMembers?.length > 0 ? (
                <View
                  style={[
                    globalStyles.borderRd12,
                    {
                      backgroundColor: colors['lightTheme'].white,
                      maxHeight: ACTUAL_WIDTH * 0.5,
                    },
                  ]}
                >
                  {isLoading ? (
                    <CampaignCustomerLoader
                      length={3}
                      containerStyle={{ ...globalStyles.borderRdTop12 }}
                    />
                  ) : (
                    <BottomSheetFlatList
                      data={assignedMembers}
                      keyExtractor={(item) => item.id}
                      renderItem={({ item, index }) => (
                        <TeamMemberCard
                          key={item.id}
                          item={item}
                          isDisable
                          isNotLast={index !== assignedMembers.length - 1}
                          showRemove
                          onRemovePress={onRemovePress}
                          removeLoading={loadingMemberId === item?.id}
                        />
                      )}
                      contentContainerStyle={[
                        assignedMembers.length > 3 ? globalStyles.pB26 : null,
                      ]}
                      style={[globalStyles.pT16, globalStyles.pB12]}
                    />
                  )}
                </View>
              ) : (
                <View
                  style={[
                    globalStyles.flexRowAlCenterJcSpaceBetn,
                    globalStyles.pV12,
                    globalStyles.pL12,
                    globalStyles.pR16,
                    globalStyles.borderRd12,
                    { backgroundColor: colors['lightTheme'].white },
                  ]}
                >
                  <View
                    style={[globalStyles.flexRowAlCenter, globalStyles.gap12]}
                  >
                    <SVGS.UserGrayFrame />
                    <Text
                      style={[
                        globalStyles.ttHovesDemiBold16,
                        { color: colors['lightTheme'].ironGray },
                      ]}
                    >
                      {Strings.NONE_SELECTED}
                    </Text>
                  </View>

                  <Icon
                    type={'ionicon'}
                    name={'checkmark-circle'}
                    color={colors['lightTheme'].checkGreen}
                    size={22}
                  />
                </View>
              )}
            </View>

            {/* Suggested */}
            <View style={[globalStyles.gap8, globalStyles.flex1]}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold12,
                  globalStyles.mL16,
                  { color: colors['lightTheme'].dimGray },
                ]}
              >
                {Strings.SUGGESTED}
              </Text>

              <View
                style={[
                  { backgroundColor: colors['lightTheme'].white },
                  globalStyles.borderRd12,
                  globalStyles.flex1,
                ]}
              >
                {isLoading ? (
                  <CampaignCustomerLoader
                    length={7}
                    containerStyle={{ ...globalStyles.borderRdTop12 }}
                  />
                ) : (
                  <BottomSheetFlatList
                    data={suggestedMembers}
                    keyExtractor={(item) => item?.id}
                    renderItem={({ item, index }) => (
                      <TeamMemberCard
                        item={item}
                        onPress={onTeamMemberPress}
                        isNotLast={index !== suggestedMembers.length - 1}
                        isLoading={loadingMemberId === item?.id}
                      />
                    )}
                    onEndReachedThreshold={0.1}
                    onEndReached={handleEndReached}
                    contentContainerStyle={[globalStyles.pB60]}
                    style={[
                      globalStyles.pR10,
                      globalStyles.pL4,
                      globalStyles.pT16,
                    ]}
                    ListFooterComponent={
                      pageLoading ? (
                        <ActivityIndicator
                          color={colors['lightTheme'].jetBlack}
                          size={'small'}
                          style={[globalStyles.mT10]}
                        />
                      ) : null
                    }
                    keyboardShouldPersistTaps={'handled'}
                  />
                )}
              </View>
            </View>
          </View>
        </View>
      </BottomSheetModalWrapper>
    );
  }
);
