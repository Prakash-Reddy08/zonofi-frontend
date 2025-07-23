import React, { CSSProperties, useCallback, useEffect, useState } from 'react';
import './common-modal.scss';
import { TouchableOpacity, View, Text } from '../../common';
import { Divider } from '../divider';
import { CommonButton } from '../button';
import { DividerColorVariant } from '../../constants';

interface CommonModalProps {
  isVisible?: boolean;
  title?: string;
  leftText?: string;
  onLeftAction?: () => void;
  children: React.ReactNode;
  dividerColor?: DividerColorVariant;
  rightText?: string;
  showDivider?: boolean;
  onRightAction?: () => void;
  bottomButton?: string;
  onBottomAction?: () => void;
  showHeader?: boolean;
  modalContainerStyles?: CSSProperties;
  modalChildrenStyles?: CSSProperties;
}

export const CommonModal: React.FC<CommonModalProps> = ({
  isVisible = false,
  showHeader = true,
  title = '',
  leftText = '',
  onLeftAction = () => {},
  children,
  rightText,
  showDivider = true,
  onRightAction,
  dividerColor = DividerColorVariant.DEFAULT,
  bottomButton = '',
  onBottomAction,
  modalContainerStyles = {},
  modalChildrenStyles = {},
}) => {
  if (!isVisible) return null;

  return (
    <>
      <View className={'modal-overlay'} onPress={onLeftAction} />
      <View className={`modal-container`} style={modalContainerStyles}>
        <View className="modal-container-bar" onPress={onLeftAction} />
        {/* Top Header component */}
        {showHeader && (
          <View className="modal-header-view">
            <TouchableOpacity
              onPress={() => {
                onLeftAction?.();
              }}
            >
              <Text className="modal-header-view-text font-semibold">
                {leftText}
              </Text>
            </TouchableOpacity>

            <Text className="modal-header-view-title font-semibold">
              {title}
            </Text>

            {rightText && (
              <TouchableOpacity onPress={onRightAction}>
                <Text className="modal-header-view-text font-semibold">
                  {rightText}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {showDivider && <Divider colorVariant={dividerColor} />}

        {/* Children component */}
        <View className="modal-container-component" style={modalChildrenStyles}>
          {children}
        </View>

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
