import React from 'react';
import './common-modal.scss';
import { TouchableOpacity, View, Text } from '../../common';

interface CommonModalProps {
  title: string;
  leftText: string;
  onLeftAction: () => void;
  children: React.ReactNode;
  topPosition?: number | string;
  backgroundColor?: string;
  dividerColor?: string;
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
  topPosition = 55,
  backgroundColor = '#ffffff',
  rightText,
  showDivider = true,
  onRightAction,
  dividerColor = '#dfe0e0',
  bottomButton = '',
  onBottomAction,
}) => {
  return (
    <>
      <View className="modal-overlay" onPress={onLeftAction} />
      <View
        className="modal-container"
        style={{
          backgroundColor,
          top: topPosition,
        }}
      >
        <View className="modal-container-bar" />
        {/* Top Header component */}
        <View flexDirection="row" className="modal-header-view">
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

        {showDivider && (
          <View
            className="modal-container-divider"
            style={{ backgroundColor: dividerColor }}
          />
        )}

        {/* Children component */}
        <View className="modal-container-component">{children}</View>

        {/* Bottom button component */}
        <View className="modal-container-bottom-view">
          <TouchableOpacity
            className="modal-container-button-view"
            onPress={onBottomAction}
          >
            <Text className="modal-container-button-view-text font-semibold">
              {bottomButton}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};
