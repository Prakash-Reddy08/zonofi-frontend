import React from 'react';
import './common-modal.scss';
import { TouchableOpacity, View, Text } from '../../common';
import { Divider } from '../divider';
import { CommonButton } from '../button';
import { DividerColorVariant } from '../../constants';

interface CommonModalProps {
  title: string;
  leftText: string;
  onLeftAction: () => void;
  children: React.ReactNode;
  dividerColor?: DividerColorVariant;
  rightText?: string;
  showDivider?: boolean;
  onRightAction?: () => void;
  bottomButton?: string;
  onBottomAction?: () => void;
}

export const CommonModal: React.FC<CommonModalProps> = ({
  title = '',
  leftText = '',
  onLeftAction,
  children,
  rightText,
  showDivider = true,
  onRightAction,
  dividerColor = DividerColorVariant.DEFAULT,
  bottomButton = '',
  onBottomAction,
}) => {
  return (
    <>
      <View className="modal-overlay" onPress={onLeftAction} />
      <View className="modal-container">
        <View className="modal-container-bar" />
        {/* Top Header component */}
        <View className="modal-header-view">
          <TouchableOpacity onPress={onLeftAction}>
            <Text className="modal-header-view-text font-semibold">
              {leftText}
            </Text>
          </TouchableOpacity>

          <Text className="modal-header-view-title font-semibold">{title}</Text>

          {rightText && (
            <TouchableOpacity onPress={onRightAction}>
              <Text className="modal-header-view-text font-semibold">
                {rightText}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {showDivider && <Divider colorVariant={dividerColor} />}

        {/* Children component */}
        <View className="modal-container-component">{children}</View>

        {/* Bottom button component */}
        {bottomButton && (
          <View className="modal-container-bottom-view">
            <CommonButton
              text={bottomButton}
              onPress={() => onBottomAction?.()}
            />
          </View>
        )}
      </View>
    </>
  );
};
