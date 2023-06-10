import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import DateSelectionOptionGroup from '../DateSelectionOptionGroup';
import { STRINGS } from '../strings';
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
    <div
      style={{
        flex: 1,
        flexDirection: 'column',
        width: 206,
        backgroundColor: theme.enableEdit
          ? 'rgb(52, 53, 62)'
          : theme.primary,
        padding: 12,
        border: theme.enableEdit ? 'none' : '1px solid #C9CCD680',
        boxShadow: '0px 0px 20px #0000000A',
        borderRadius: 10,
      }}
    >
      {/* <Text
        style={{
          fontFamily: 'Fira Sans',
          fontSize: 10,
          color: theme.datepicker.text,
        }}
      >
        {STRINGS.FILTERS}
      </Text> */}
      <DateSelectionOptionGroup
        getSelectedId={(selectedId) => getDateSelectedId(selectedId)}
        selectedId={selectedId}
      />
    </div>
  );
};

export default DateFilterPickerModal;
