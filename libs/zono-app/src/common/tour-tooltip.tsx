import React from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { useCopilot } from 'react-native-copilot';
import { Strings } from '../constants';
import { TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import { storeDataInAsyncStorage } from '../helpers';
import { AsyncStorageKeys } from '../types';
import { Text } from './text';

interface TourTooltipProps {
  emit: () => void;
  onLastStepEmit: () => void;
}
export const TourTooltip: React.FC<TourTooltipProps> = ({
  emit,
  onLastStepEmit,
}) => {
  const { goToNext, stop, currentStep, currentStepNumber } = useCopilot();

  const isLastStep = currentStepNumber === 6;

  const onPress = async () => {
    if (isLastStep) {
      stop();
      onLastStepEmit();
      await storeDataInAsyncStorage(
        'true',
        AsyncStorageKeys.GUDIDEDTOURCOMPLETE
      );
    } else {
      if (currentStepNumber === 1) {
        emit();
      } else {
        goToNext();
      }
    }
  };
  return (
    <View style={[globalStyles.flex1]}>
      <View style={[globalStyles.flexRow]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold16,
            globalStyles.mB16,
            globalStyles.flex1,
            globalStyles.flexWrap,
            globalStyles.flexShrink1,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {currentStep.text}
        </Text>
      </View>

      <View
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mB12]}
      >
        <View style={[globalStyles.flexRowAlCenterJcCenter]}>
          <Text
            style={[
              globalStyles.ttHovesRegular10,
              { color: colors['lightTheme'].spanishGray },
            ]}
          >
            <Text
              style={[
                globalStyles.ttHovesBold12,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {currentStep.order}
            </Text>
            {Strings.OUT_OF_X_STEPS.replace('X', '6')}
          </Text>
        </View>

        <TouchableOpacity
          onPress={onPress}
          style={[globalStyles.flexRowAlCenterJcCenter]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              { color: colors['lightTheme'].tourColor },
              globalStyles.mR6,
            ]}
          >
            {isLastStep ? Strings.DONE : Strings.NEXT}
          </Text>
          {!isLastStep && (
            <Icon
              type="fontisto"
              name="arrow-right-l"
              size={22}
              color={colors['lightTheme'].tourColor}
            />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};
