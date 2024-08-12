import React from 'react';
import { View } from 'react-native';
import { globalStyles, colors } from '../styles';
import { Text } from './text';

interface RowInputFieldsProps {
  fields: {
    label: string;
    value: string;
  }[];
}

export const RowInputFields: React.FC<RowInputFieldsProps> = ({ fields }) => {
  return (
    <View
      style={[
        globalStyles.flexRowJcSpaceBetn,
        globalStyles.pV8,
        {
          marginHorizontal: '14%',
        },
      ]}
    >
      {fields.map((field, index) => (
        <View key={index} style={{ marginRight: '24%' }}>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {field.label}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              globalStyles.mT2,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {field.value}
          </Text>
        </View>
      ))}
    </View>
  );
};
