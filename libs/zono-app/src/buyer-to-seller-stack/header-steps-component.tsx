import React, { useEffect, useRef } from 'react';
import { ColorValue, ScrollView, TouchableOpacity, View } from 'react-native';
import {
  dispatch,
  useAppSelector,
  getHeaderSteps,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '../assets';
import { ACTUAL_WIDTH } from '../constants';
import { getFormattedName } from '../helpers';
import { isIos, titleTruncate } from '@zonofi/common';
import { colors, globalStyles } from '../styles';
import { AnimatedSearchBar, Divider, Text, Toast } from '../common';

interface HeaderWithStepsProps {
  onCrossPress?: (() => void) | false;
  headerText: string;
  truncateText?: boolean;
  subHeaderText?: string;
  subHeaderTextWidth?: number;
  currentStep: number;
  stepsBackgroundColor?: ColorValue;
  isUpcomingBackgroundColor?: ColorValue;
  searchPlaceHolder?: string;
  showSearchBar?: boolean;
  autoFocus?: boolean;
  hideSteps?: boolean;

  onGoBack?: (() => void) | false;
  onSearchClick?: (() => void) | false;
  onRemoveSearch?: (() => void) | false;
  onPlusIconPress?: (() => void) | false;
  onCancelPress?: () => void;
}

export const HeaderWithSteps: React.FC<HeaderWithStepsProps> = ({
  headerText = '',
  currentStep = 1,
  truncateText = true,
  subHeaderText = '',
  subHeaderTextWidth,
  stepsBackgroundColor = colors['lightTheme'].white,
  isUpcomingBackgroundColor = colors['lightTheme'].white,
  searchPlaceHolder = '',
  showSearchBar = false,
  autoFocus = false,
  hideSteps = false,

  onGoBack,
  onCrossPress,
  onRemoveSearch,
  onSearchClick,
  onPlusIconPress,
  onCancelPress,
}) => {
  const scrollViewRef = useRef<ScrollView>(null);
  const steps = useAppSelector(getHeaderSteps) ?? [];

  useEffect(() => {
    if (currentStep >= 4) {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }
  }, [currentStep]);

  return (
    <View
      style={[
        globalStyles.shadowEffect,
        {
          backgroundColor: colors['lightTheme'].white,
          zIndex: 99,
          shadowOffset: {
            width: 2,
            height: 8,
          },
          shadowOpacity: 0.3,
        },
      ]}
    >
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pH12,
          isIos() ? globalStyles.mT6 : globalStyles.mT14,
        ]}
      >
        <View style={[globalStyles.flexRowAlCenter, globalStyles.gap12]}>
          {onGoBack && (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {
                onGoBack?.();
              }}
              hitSlop={globalStyles.hitSlopStyle}
            >
              <SVGS.BackIcon />
            </TouchableOpacity>
          )}
          {onCrossPress && (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {
                onCrossPress?.();
              }}
              hitSlop={globalStyles.hitSlopStyle}
            >
              <SVGS.CrossBlack />
            </TouchableOpacity>
          )}
        </View>
        <View
          style={[
            globalStyles.flex1,
            globalStyles.mL14,
            globalStyles.alignSelfFlexStart,
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {truncateText
              ? titleTruncate(getFormattedName(String(headerText)), 18)
              : headerText}
          </Text>
          {!!subHeaderText && (
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                {
                  color: colors['lightTheme'].textSecondary,
                  maxWidth: subHeaderTextWidth || ACTUAL_WIDTH * 0.5,
                },
              ]}
            >
              {subHeaderText}
            </Text>
          )}
        </View>

        <View style={[globalStyles.flexRowAlCenter, globalStyles.gap16]}>
          {onSearchClick && (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => onSearchClick?.()}
            >
              <SVGS.SearchIconBold />
            </TouchableOpacity>
          )}
          {onRemoveSearch && (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {
                onRemoveSearch?.();
              }}
              hitSlop={globalStyles.hitSlopStyle}
            >
              <SVGS.CrossBlack />
            </TouchableOpacity>
          )}
          {onPlusIconPress && (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => onPlusIconPress?.()}
            >
              <SVGS.PlusIconBlack />
            </TouchableOpacity>
          )}
        </View>
      </View>
      {showSearchBar && (
        <AnimatedSearchBar
          placeholder={searchPlaceHolder}
          hideCancel
          showSearchIcon
          iconColor={colors['lightTheme'].secondaryBlack}
          placeholderTextColor={colors['lightTheme'].textSecondary}
          placeHolderStyle={[globalStyles.pH10, globalStyles.height40]}
          ICON_SIZE={16}
          autoFocus={autoFocus}
          onPress={() => {
            dispatch(updateSearchKey(''));
            onCancelPress?.();
          }}
        />
      )}

      <Divider
        style={[
          { backgroundColor: colors['lightTheme'].grey50Opacity },
          globalStyles.mT12,
        ]}
      />
      {!hideSteps && (
        <>
          <ScrollView
            ref={scrollViewRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={[
              globalStyles.pV8,
              globalStyles.pH16,
              { backgroundColor: stepsBackgroundColor },
            ]}
          >
            {steps.map((item) => {
              const isCurrent = item.id === currentStep;
              const isPassed = item.id < currentStep;
              const isUpcoming = item.id > currentStep;

              return (
                <View key={item.id}>
                  <View>
                    <View
                      style={[
                        globalStyles.alCentJcCenter,
                        globalStyles.borderWidth1,
                        globalStyles.borderRd100,
                        globalStyles.WH20,
                        isCurrent && {
                          backgroundColor: colors['lightTheme'].black,
                          borderColor: colors['lightTheme'].black,
                        },
                        isUpcoming && {
                          backgroundColor: isUpcomingBackgroundColor,
                          borderStyle: 'dashed',
                          borderColor: colors['lightTheme'].ashGray,
                        },
                        isPassed && {
                          backgroundColor: colors['lightTheme'].limeGreen,
                          borderColor: colors['lightTheme'].limeGreen,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          globalStyles.ttHovesMedium10,
                          { color: colors['lightTheme'].black },
                          isCurrent && { color: colors['lightTheme'].white },
                          isPassed && { color: colors['lightTheme'].white },
                        ]}
                      >
                        {item.id}
                      </Text>
                    </View>
                    {item.id < steps.length && (
                      <View
                        style={[
                          globalStyles.borderRd8,
                          globalStyles.mL24,
                          globalStyles.mTMinus10,
                          globalStyles.mR4,
                          globalStyles.width72,
                          globalStyles.height2,
                          { backgroundColor: colors['lightTheme'].ashGray },
                          isPassed && {
                            backgroundColor: colors['lightTheme'].limeGreen,
                          },
                        ]}
                      />
                    )}
                  </View>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium10,
                      item.id < 5 && globalStyles.mT10,
                      { color: colors['lightTheme'].dimGray },
                      isPassed && { color: colors['lightTheme'].limeGreen },
                      isCurrent && { color: colors['lightTheme'].black },
                    ]}
                  >
                    {item.label}
                  </Text>
                </View>
              );
            })}
          </ScrollView>
          <Divider
            style={[{ backgroundColor: colors['lightTheme'].grey50Opacity }]}
          />
        </>
      )}

      <Toast />
    </View>
  );
};
