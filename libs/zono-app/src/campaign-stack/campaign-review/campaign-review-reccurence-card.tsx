import React from 'react';
import { View } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_WIDTH } from '../../constants';
import { Text, TextInput } from '../../common';
import { InputKeyboardType } from '../../types';
import { onlyDigits } from '@zonofi/common';

interface CampaignReviewReccurenceCardProps {
  title: string;
  repeatCount: string;
  onChangeCount: (value: string) => void;
  recurrenceType: string;
  onChangeRecurrence: (value: string) => void;
  recurrenceTypesData: { label: string; value: string }[];
}

export const CampaignReviewReccurenceCard: React.FC<
  CampaignReviewReccurenceCardProps
> = ({
  title,
  repeatCount,
  onChangeCount,
  recurrenceType,
  onChangeRecurrence,
  recurrenceTypesData,
}) => {
  return (
    <View>
      <Text
        style={[
          globalStyles.ttHovesMedium12,
          globalStyles.mB4,
          { color: colors['lightTheme'].textSecondary },
        ]}
      >
        {title}
      </Text>

      <View
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.gap16]}
      >
        {/* Count Input */}
        <TextInput
          style={[
            globalStyles.height50,
            globalStyles.borderWidth1,
            globalStyles.borderRd8,
            globalStyles.pH12,
            globalStyles.ttHovesMedium16,
            {
              borderColor: colors['lightTheme'].textSecondary,
              color: colors['lightTheme'].black,
              width: ACTUAL_WIDTH * 0.48,
            },
          ]}
          placeholder="Enter count"
          placeholderTextColor={'#00000066'}
          value={repeatCount}
          onChangeText={onChangeCount}
          keyboardType={InputKeyboardType.NUMBER}
          validateInput={onlyDigits}
        />

        {/* Dropdown */}
        <View
          style={[
            globalStyles.borderRd8,
            globalStyles.borderWidth1,
            globalStyles.flex1,
            { borderColor: colors['lightTheme'].textSecondary },
          ]}
        >
          <Dropdown
            data={recurrenceTypesData}
            labelField="label"
            valueField="value"
            value={recurrenceType}
            onChange={(item) => onChangeRecurrence(item.value)}
            style={[globalStyles.height47, globalStyles.pH12]}
            itemTextStyle={{
              fontFamily: globalStyles.ttHovesMedium16.fontFamily,
              color: colors['lightTheme'].black,
            }}
            selectedTextStyle={{
              fontFamily: globalStyles.ttHovesMedium16.fontFamily,
              color: colors['lightTheme'].black,
            }}
            activeColor={colors['lightTheme'].snowColor}
            containerStyle={{
              borderRadius: 8,
              backgroundColor: colors['lightTheme'].white,
            }}
          />
        </View>
      </View>
    </View>
  );
};
