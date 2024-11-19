import React from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { Divider, Text } from '../common';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { getFormattedName } from '../helpers';
import { ACTUAL_WIDTH } from '../constants';
import { titleTruncate } from '@zonofi/common';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface HeaderWithStepsProps {
  onCrossPress?: (() => void) | false;
  headerText: string;
  truncateText?: boolean;
  subHeaderText?: string;
  subHeaderTextWidth?: number;
  currentStep: number;
  onGoBack?: (() => void) | false;
  onSearchClick?: (() => void) | false;
  onMenuOptionClick?: (() => void) | false;
}

const steps = [
  { id: 1, label: 'Seller Account' },
  { id: 2, label: 'Add Customers' },
  { id: 3, label: 'Campaign' },
  { id: 4, label: 'Add Products' },
  { id: 5, label: 'Review' },
];

export const HeaderWithSteps: React.FC<HeaderWithStepsProps> = ({
  headerText = '',
  currentStep = 1,
  truncateText = true,
  subHeaderText = '',
  subHeaderTextWidth,
  onGoBack,
  onCrossPress,
  onSearchClick,
  onMenuOptionClick,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        paddingTop: insets.top,
        backgroundColor: colors['lightTheme'].white,
      }}
    >
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pH12,
          globalStyles.pV20,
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
            { alignItems: 'flex-start' },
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
                  letterSpacing: -0.12,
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
          {onMenuOptionClick && (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => onMenuOptionClick?.()}
            >
              <SVGS.MenuList />
            </TouchableOpacity>
          )}
        </View>
      </View>
      <Divider
        style={[{ backgroundColor: colors['lightTheme'].grey50Opacity }]}
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[globalStyles.pV8, globalStyles.pH16]}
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
                    globalStyles.borderWidth1plus,
                    globalStyles.borderRd100,
                    globalStyles.WH20,
                    isCurrent && {
                      backgroundColor: colors['lightTheme'].black,
                      borderColor: colors['lightTheme'].black,
                    },
                    isUpcoming && {
                      backgroundColor: colors['lightTheme'].white,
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
                  { color: colors['lightTheme'].smokeGray },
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
    </View>
  );
};
