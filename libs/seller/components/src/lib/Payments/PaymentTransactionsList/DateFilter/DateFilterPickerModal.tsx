import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import { Colors } from '../../colors';
import DateSelectionOptionGroup from './DateSelectionOptionGroup';
import { STRINGS } from '../../strings';
import { ThemeContext } from '@zonofi/shared';

interface DateFilterPickerModalProps {
  getDateSelectedId: (dateSelectedId: string) => void;
  selectedId: string;
}

const DateFilterPickerModal: React.FC<DateFilterPickerModalProps> = ({
  getDateSelectedId,
  selectedId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'column',
        width: 228,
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
        borderRadius: 10,
      }}
    >
      {/* <Text
        style={{
          fontFamily: 'Fira Sans',
          fontSize: 10,
          color: Colors.zonoDarkGrey,
        }}
      >
        {STRINGS.FILTERS}
      </Text> */}
      <DateSelectionOptionGroup
        getSelectedId={(selectedId) => getDateSelectedId(selectedId)}
        selectedId={selectedId}
      />
    </View>
  );
};

export default DateFilterPickerModal;
