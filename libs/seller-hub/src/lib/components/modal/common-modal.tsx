import React, { CSSProperties, useCallback, useEffect, useState } from 'react';
import './common-modal.scss';
import { TouchableOpacity, View, Text } from '../../common';
import { Divider } from '../divider';
import { CommonButton } from '../button';
import { DividerColorVariant } from '../../constants';

interface CommonModalProps {
  title?: string;
  leftText?: string;
  onLeftAction?: () => void;
  onClose?: () => void;
  children: React.ReactNode;
  dividerColor?: DividerColorVariant;
  rightText?: string;
  showDivider?: boolean;
  onRightAction?: () => void;
  bottomButton?: string;
  onBottomAction?: () => void;
  isVisible?: boolean;
  showHeader?: boolean;
  modalContainerStyles?: CSSProperties;
}

export const CommonModal: React.FC<CommonModalProps> = ({
  showHeader = true,
  title = '',
  leftText = '',
  onLeftAction = () => {},
  onClose = () => {},
  children,
  rightText,
  showDivider = true,
  onRightAction,
  dividerColor = DividerColorVariant.DEFAULT,
  bottomButton = '',
  onBottomAction,
  isVisible,
  modalContainerStyles = {},
}) => {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setIsAnimating(true);
    }
  }, [isVisible]);

  const handleClose = useCallback(() => {
    setIsAnimating(false);
    setTimeout(() => {
      onClose();
    }, 300);
  }, [isVisible]);

  if (!isVisible && !isAnimating) return null;

  return (
    <>
      <View
        className={`modal-overlay ${
          isAnimating ? 'modal-overlay-visible' : ''
        }`}
        onPress={handleClose}
      />
      <View
        className={`modal-container ${
          isAnimating ? 'modal-container-visible' : ''
        }`}
        style={modalContainerStyles}
      >
        <View className="modal-container-bar" onPress={handleClose} />
        {/* Top Header component */}
        {showHeader && (
          <View className="modal-header-view">
            <TouchableOpacity onPress={handleClose}>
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
