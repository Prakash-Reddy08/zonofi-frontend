import React, { useContext } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Colors } from '../../colors';
import DaySelectionOptionGroup from '../day-selection-option-group/day-selection-option-group';
import { ThemeContext } from '@zonofi/shared';

interface DayFilterPickerModalProps {
  getDateSelectedId: (dateSelectedId: string) => void;
  selectedId: string;
}

export const DayFilterPickerModal: React.FC<DayFilterPickerModalProps> = ({
  getDateSelectedId,
  selectedId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  
  return (
    <ScrollView
      style={{
        flex: 1,
        flexDirection: 'column',
        width: '100%',
        backgroundColor: theme.enableEdit
          ? 'rgb(52, 53, 62)'
          : theme.primary,
        padding: 12,
        borderWidth: 1,
        borderColor: theme.enableEdit ? 'none' : '#C9CCD680',
        borderStyle: 'solid',
        shadowColor: '#0000000A',
        shadowOffset: {width: 0, height: 0},
        shadowRadius: 20,
        borderRadius: 10
      }}
    >
      {/* <Text
        style={{
          fontFamily: 'Fira Sans',
          fontSize: 10,
          color: Colors.zonoDarkGrey,
        }}
      >
        Filters
      </Text> */}
      <DaySelectionOptionGroup
        getSelectedId={(selectedId) => getDateSelectedId(selectedId)}
        selectedId={selectedId}
      />
    </ScrollView>
  );
};

export default DayFilterPickerModal;
