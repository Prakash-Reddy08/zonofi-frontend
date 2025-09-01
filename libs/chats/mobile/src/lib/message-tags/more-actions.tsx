import React, { forwardRef, Fragment, useCallback, useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { ChatActionItems, chatStyles } from '@zonofi/chats-common';
import { colors } from '@zonofi/common';
import { ACTUAL_WIDTH, conversationStyles } from '../styles';
import { MoreActionsItem } from './more-action-item';

interface MoreActionsProps {
  actions: ChatActionItems[];
  onClose: () => void;
}

export const MoreActions = forwardRef<BottomSheetModal, MoreActionsProps>(
  ({ onClose, actions }, ref) => {
    const snapPoints = useMemo(() => ['46%'], []);

    const blurBackdrop = useCallback(
      () => (
        <TouchableOpacity
          style={StyleSheet.absoluteFill}
          activeOpacity={1}
          onPress={onClose}
        >
          <View
            style={[
              { backgroundColor: 'rgba(0, 0, 0, 0.65)' },
              StyleSheet.absoluteFill,
            ]}
          />
        </TouchableOpacity>
      ),
      [],
    );

    return (
      <BottomSheetModal
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        handleIndicatorStyle={{
          backgroundColor: colors.silverSand,
          width: ACTUAL_WIDTH * 0.28,
        }}
        backdropComponent={blurBackdrop}
        enableDynamicSizing={false}
      >
        <View style={[conversationStyles.flex1, styles.container]}>
          <View
            style={[
              conversationStyles.flexRowAlCenterJcSpaceBetn,
              styles.header,
            ]}
          >
            <TouchableOpacity activeOpacity={0.7} onPress={onClose}>
              <Text style={[chatStyles.fontSemiBold16Highlight]}>
                {'Close'}
              </Text>
            </TouchableOpacity>
            <Text style={[chatStyles.fontSemiBold18Primary]}>
              {'More Actions'}
            </Text>
            <View />
          </View>
          <View style={styles.actionContainer}>
            {actions.map((item, index) => (
              <Fragment key={index}>
                <MoreActionsItem {...item} onClose={onClose} key={item.id} />
                {index !== actions.length - 1 && (
                  <View
                    style={{ height: 1, backgroundColor: colors.mistGray }}
                  />
                )}
              </Fragment>
            ))}
          </View>
        </View>
      </BottomSheetModal>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.cloudedPearl,
    gap: 16,
    paddingBottom: 16,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: colors.white,
  },
  actionContainer: {
    backgroundColor: colors.white,
    marginHorizontal: 16,
    borderRadius: 12,
    paddingVertical: 8,
  },
});
