import React, { useContext, useRef, useState } from 'react';
import { ScrollView, View } from 'react-native';
import DaySelectionOptionGroup from './DaySelectionOptionGroup';
import { ThemeContext } from '@zonofi/shared';
import { Button } from '@zonofi/seller-design-system';

interface DayFilterPickerModalProps {
  getDateSelectedId: (dateSelectedId: string) => void;
  selectedId: string;
  applyDateRangeFilter: () => void;
}

export const DayFilterPickerModal: React.FC<DayFilterPickerModalProps> = ({
  getDateSelectedId,
  selectedId,
  applyDateRangeFilter,
}) => {
  const ref = useRef() as any;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [id, setId] = useState<string>(
    selectedId
  );

  return (
    <ScrollView
      style={{
        flex: 1,
        flexDirection: 'column',
        width: 180,
        backgroundColor: theme.enableEdit ? 'rgb(52, 53, 62)' : theme.primary,
        padding: 12,
        borderWidth: 1,
        borderColor: theme.enableEdit ? 'none' : '#C9CCD680',
        borderStyle: 'solid',
        shadowColor: '#0000000A',
        shadowOffset: { width: 0, height: 0 },
        shadowRadius: 20,
        borderRadius: 10,
        marginTop: -8,
        marginLeft: 5,
      }}
    >
      <DaySelectionOptionGroup
        getSelectedId={(selectedId) => setId(selectedId)}
        selectedId={id}
      />
      <View
        style={{
          paddingTop: 15,
          alignSelf: 'center',
        }}
      >
        <Button
          variant="gradient"
          gradientColors={Object.values(theme.gradientFilter)}
          text={'Apply'}
          style={{
            height: 36,
            width: 148,
            borderRadius: 4,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          textStyle={[
            {
              color: '#fff',
              fontSize: 14,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
            },
          ]}
          onPress={() => {
            ref?.current?.close();
            getDateSelectedId(id);
            applyDateRangeFilter();
          }}
        />
      </View>
    </ScrollView>
  );
};

export default DayFilterPickerModal;
