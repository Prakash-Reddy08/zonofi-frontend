import {
  CheckListItem,
  colors,
  fontConfig,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import React, { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { TextInput } from 'react-native-paper';

/* eslint-disable-next-line */
export interface DropDownInputProps {
  label: string;
  optionList: {
    mainText: string;
    subText?: string;
    icon?: React.ReactChild;
    id: string;
  }[];
}

export const DropDownInput: React.FC<DropDownInputProps> = ({
  label,
  optionList,
}) => {
  const [focus, setFocus] = useState(false);
  const inputColor = focus ? colors.starCommandBlue.color : colors.onyx.color;
  const [value, setValue] = useState('');
  const [selectedItem, setSelectedItem] = useState<string[]>([]);
  const onItemPress = (id: string) => {
    setSelectedItem([id]);
    setValue(optionList.find((x) => x.id === id)?.mainText ?? '');
  };
  return (
    <View>
      <View
        style={[
          styles.container,
          {
            borderColor: inputColor,
          },
        ]}
      >
        <TextInput
          onFocus={() => setFocus(true)}
          label={<Text style={styles.regularText14Grey}>{label}</Text>}
          selectionColor={colors.white.color}
          theme={{
            colors: {
              primary: colors.transparent.color,
              text: colors.white.color,
              accent: colors.transparent.color,
              background: colors.transparent.color,
            },
            fonts: {
              regular: styles.boldText16,
            },
          }}
          value={value}
          onChangeText={(text) => setValue(text)}
        />
      </View>
      {focus && (
        <FlatList
          data={optionList}
          renderItem={({ item }) => (
            <CheckListItem
              listItem={{
                id: item.id,
                value: item.mainText,
              }}
              onPress={onItemPress}
              selectedIds={selectedItem}
            />
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: wvp(10),
  },
  regularText14Grey: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.manatee.color,
  },
  boldText16: {
    ...fontConfig.default.semiBold,
    fontSize: 16,
  },
});

export default DropDownInput;
