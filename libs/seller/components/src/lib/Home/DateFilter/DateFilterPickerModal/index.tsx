import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Colors } from '../../colors';
import DateSelectionOptionGroup from '../DateSelectionOptionGroup';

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
  const [showDropdown, setShowDropdown] = React.useState(false);
  return (
    <>
      {!showDropdown && (
        <TouchableOpacity
          style={{
            flex: 1,
            flexDirection: 'column',
            width: '11vw',
            backgroundColor: Colors.zonoMidnightSkyBackground,
            padding: 12,
            borderRadius: 10,
            zIndex: 9999,
            position: 'absolute',
            top: 55,
            marginRight: 20,
          }}
          onPress={() => {
            setShowDropdown(!showDropdown);
          }}
        >
          <Text
            style={{
              fontFamily: 'Fira Sans',
              fontSize: 10,
            }}
          >
            Filters
          </Text>
          <TouchableOpacity>
            <DateSelectionOptionGroup
              getSelectedId={(selectedId) => getDateSelectedId(selectedId)}
              selectedId={selectedId}
              showDropdown={showDropdown}
              setShowDropdown={setShowDropdown}
            />
          </TouchableOpacity>
        </TouchableOpacity>
      )}
    </>
  );
};

export default DateFilterPickerModal;
