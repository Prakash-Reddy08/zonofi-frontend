import {
  CheckListItem,
  colors,
  fontConfig,
  textInputValidate,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import React, { useState } from 'react';
import {
  FlatList,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { TextInput } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
/* eslint-disable-next-line */
export interface DropDownInputProps {
  label: string;
  labelStyle?: StyleProp<TextStyle>;
  optionList: {
    mainText: string;
    subText?: string;
    icon?: React.ReactChild;
    id: string;
  }[];
  onPress?: (selected: string) => void;
}

export const DropDownInput: React.FC<DropDownInputProps> = ({
  label,
  optionList,
  onPress,
  labelStyle,
}) => {
  const [focus, setFocus] = useState(false);
  const inputColor = focus ? colors.starCommandBlue.color : colors.onyx.color;
  const [value, setValue] = useState('');
  const [selectedItem, setSelectedItem] = useState<string[]>([]);
  const onItemPress = (id: string) => {
    setSelectedItem([id]);
    setValue(optionList.find((x) => x.id === id)?.mainText ?? '');
    if (onPress) {
      onPress(id);
    }
    setFocus(false);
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
          onChangeText={(text) => {
            if (textInputValidate(text).success) {
              setValue(text);
            }
          }}
          style={{ width: wp(70) }}
        />
        <Icon
          type={'entypo'}
          name={'chevron-down'}
          size={18}
          color={colors.manatee.color}
          onPress={() => setFocus(true)}
        />
      </View>
      {focus && (
        <View
          style={{
            borderRadius: 5,
            borderWidth: 1,
            borderColor: colors.manatee.color,
          }}
        >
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
            style={{ maxHeight: hp(30) }}
            scrollEnabled={true}
            nestedScrollEnabled={true}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 6,
    paddingRight: wvp(10),
    paddingLeft: wvp(5),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
