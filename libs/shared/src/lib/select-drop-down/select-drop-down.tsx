import _ from 'lodash';
import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  StyleProp,
  FlatList,
  ViewStyle,
  Modal,
  TextInput as Input,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { Divider, TextInput } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { CheckListItem } from '../check-list-item/check-list-item';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';
import { hash, titleTruncate } from '../helpers';
import { DropDownOptions } from '../types';
import { ThemeContext } from '../contexts/ThemeContext';

/* eslint-disable-next-line */
export interface SelectDropDownProps {
  title?: string;
  onSelect?: (value: string) => void;
  optionList: DropDownOptions[];
  multiSelect?: boolean;
  disabled?: boolean;
  initialValue?: DropDownOptions[] | null;
  color?: string;
  enableSearch?: boolean;
  maxLimit?: number;
  height?: number;
  style?: StyleProp<ViewStyle>;
}

export const SelectDropDown: React.FC<SelectDropDownProps> = ({
  title,
  onSelect,
  optionList,
  multiSelect = false,
  disabled = false,
  initialValue,
  color,
  enableSearch = false,
  maxLimit = 2,
  height,
  style,
}) => {
  const DropdownButton = useRef(undefined);
  const [focus, setFocus] = useState(false);
  const [value, setValue] = useState<DropDownOptions[]>([]);
  const [selectedItem, setSelectedItem] = useState<string[]>([]);
  const [options, setOptions] = useState(optionList);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [searchKey, setSearchKey] = useState('');

  useEffect(() => {
    if (initialValue) {
      console.log(initialValue, 'initialValue');
      setValue(initialValue);
      setSelectedItem(initialValue.map((x) => x?.id));
      setSearchKey('');
      setOptions(optionList);
    }
  }, [initialValue]);

  const [dropdown, setDropdown] = useState({ top: 0, left: 0, width: 0 });

  const toggleDropdown = (): void => {
    focus ? setFocus(false) : openDropdown();
  };

  const openDropdown = (): void => {
    if (DropdownButton && DropdownButton.current) {
      DropdownButton?.current?.measure(
        (
          _fx: number,
          _fy: number,
          w: number,
          h: number,
          px: number,
          py: number
        ) => {
          setDropdown({ top: py + h - 40, left: px, width: w });
        }
      );
    }
    setFocus(true);
  };

  const onItemPress = (id: string) => {
    if (multiSelect) {
      if (selectedItem.includes(id)) {
        setSelectedItem(selectedItem.filter((x) => x !== id));
      } else {
        setSelectedItem([...selectedItem, id]);
      }
    } else {
      setSelectedItem([id]);
    }
    setSearchKey('');
    if (onSelect) {
      onSelect(id);
    }
    setFocus(false);
  };

  useEffect(() => {
    setValue(options?.filter((x) => selectedItem.includes(x.id)));
  }, [selectedItem]);

  useEffect(() => {
    if (searchKey.length > 2) {
      const searchOptionList: DropDownOptions[] = optionList.filter((x) =>
        x.mainText.toLowerCase().includes(searchKey.toLowerCase())
      );
      searchOptionList.length === 0
        ? setOptions(optionList)
        : setOptions(searchOptionList);
    } else setOptions(optionList);
  }, [searchKey]);

  const backGrounds = [
    colors.colorVarient.varientA,
    colors.colorVarient.varientC,
    colors.colorVarient.varientD,
    colors.colorVarient.varientE,
    colors.colorVarient.varientF,
    colors.colorVarient.varientG,
    colors.colorVarient.varientH,
    colors.colorVarient.varientI,
    colors.colorVarient.varientJ,
    colors.colorVarient.varientK,
    colors.colorVarient.varientB,
  ];

  const getTag = (item: DropDownOptions) => {
    const bgColor =
      color ?? backGrounds[hash(item.mainText, backGrounds.length)];
    return (
      <View
        style={[
          { backgroundColor: bgColor, borderColor: bgColor },
          styles.tagContainer,
        ]}
      >
        <Text style={styles.tagText}>{titleTruncate(item.mainText, 12)}</Text>
        {!disabled && (
          <>
            <Divider
              style={{
                width: 1,
                height: 20,
                marginLeft: 5,
                backgroundColor: '#FFFFFF',
              }}
            />
            <Icon
              type="entypo"
              name="cross"
              size={15}
              color={colors.white.color}
              onPress={() => onItemPress(item.id)}
            />
          </>
        )}
      </View>
    );
  };
  const top = enableSearch ? 30 : 0;
  const renderDropdown = () => (
    <View
      style={[
        styles.list,
        {
          backgroundColor: theme.linearGradient.primary,
          top: dropdown.top - top,
          left: dropdown.left,
          width: dropdown.width,
        },
      ]}
    >
      {enableSearch ? (
        <View
          style={{
            // borderColor: colors.onyx.color,
            // borderWidth: 1,
            // borderRadius: 6,
            marginVertical: hp(0.5),
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <Icon
            type="evilicon"
            name="search"
            size={20}
            color={colors.white.color}
          />
          <TextInput
            label={
              <Text style={styles.regularText14Grey}>{`Search ${title}`}</Text>
            }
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
            value={searchKey}
            style={{ width: '88%', height: 45 }}
            onChangeText={setSearchKey}
          />
          <Icon
            type="entypo"
            name="cross"
            size={20}
            color={colors.white.color}
            onPress={() => {
              setSearchKey('');
              toggleDropdown();
            }}
            style={{ marginHorizontal: 3 }}
          />
        </View>
      ) : null}
      <FlatList
        data={options}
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
        scrollEnabled={true}
        nestedScrollEnabled={true}
      />
    </View>
  );
  const textStyle = !_.isUndefined(value[0])
    ? styles.regularText14Grey
    : styles.boldText;
  return (
    <>
      <TouchableOpacity
        ref={DropdownButton}
        style={[
          styles.container,
          { paddingVertical: multiSelect && !_.isEmpty(value) ? hp(0.5) : 0, borderColor: theme.input.border },
          style,
        ]}
        onPress={toggleDropdown}
        disabled={disabled}
      >
        {multiSelect && !_.isEmpty(value) ? (
          <View style={{ width: '95%' }}>
            <Text style={styles.regularText14Grey}>{title}</Text>
            <View style={styles.row}>
              <View style={{ flexDirection: 'row' }}>
                {value.slice(0, maxLimit).map((item) => getTag(item))}
                {value.length > maxLimit && (
                  <View
                    style={[
                      styles.tagContainer,
                      {
                        backgroundColor: color ?? colors.transparent.color,
                        borderColor: color ?? colors.transparent.color,
                      },
                    ]}
                  >
                    <Text style={styles.extraValue}>
                      {`+ ${value.length - maxLimit}`}
                    </Text>
                  </View>
                )}
              </View>
              {!disabled && (
                <Icon
                  type="entypo"
                  name="cross"
                  size={15}
                  color={colors.white.color}
                  onPress={() => setSelectedItem([])}
                />
              )}
            </View>
          </View>
        ) : (
          <View
            style={{
              backgroundColor: colors.transparent.color,
              height: 60,
              justifyContent: 'center',
              flexDirection: 'column',
              marginLeft: -3,
            }}
          >
            <Text style={[textStyle, { color: theme.input.label }]}>
              {title}
            </Text>
            <Text
              style={[
                styles.boldText16,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  maxWidth: '90%',
                  width: 200,
                },
              ]}
            >
             {!_.isUndefined(value) && Object.keys(value).length > 0 ? value[0].mainText : ''}
            </Text>
          </View>
          //   <TextInput
          //   label={<Text style={styles.regularText14Grey}>{title}</Text>}
          //   theme={{
          //     colors: {
          //       primary: colors.transparent.color,
          //       text: colors.white.color,
          //       accent: colors.transparent.color,
          //       background: colors.transparent.color,
          //     },
          //     fonts: {
          //       regular: styles.boldText16,
          //     },
          //   }}
          //   value={!_.isUndefined(value[0]) ? value[0].mainText : ''}
          //   editable={false}
          //   style={{ width: '80%' }}
          //   underlineColor={colors.transparent.color}
          // />
        )}
        {!disabled &&
          (focus ? (
            <Icon
              type={'antdesign'}
              name={'caretup'}
              size={15}
              color={colors.manatee.color}
              onPress={toggleDropdown}
              style={{marginRight: 3}}
            />
          ) : (
            <Icon
              type={'antdesign'}
              name={'caretdown'}
              size={15}
              color={colors.manatee.color}
              onPress={toggleDropdown}
              style={{marginRight: 3}}
            />
          ))}
      </TouchableOpacity>
      <Modal visible={focus} animationType="none" transparent>
        {enableSearch ? (
          <View style={styles.overlay}>{renderDropdown()}</View>
        ) : (
          <TouchableOpacity style={styles.overlay} onPress={toggleDropdown}>
            {renderDropdown()}
          </TouchableOpacity>
        )}
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 10,
    // paddingRight: wp(2),
    paddingLeft: wp(1),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // borderColor: colors.onyx.color,
    marginVertical: hp(1),
  },
  regularText14Grey: {
    // ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.manatee.color,
  },
  boldText: {
    ...fontConfig.default.semiBold,
    fontSize: 16,
    color: colors.white.color,
  },
  boldText16: {
    ...fontConfig.default.semiBold,
    fontSize: 16,
    color: colors.white.color,
  },
  tagContainer: {
    borderWidth: 0.5,
    borderRadius: 2,
    paddingHorizontal: 6,
    paddingVertical: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 3,
    marginVertical: 3,
    alignItems: 'center',
  },
  tagText: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.white.color,
    lineHeight: 25,
  },
  list: {
    maxHeight: hp(30),
    position: 'absolute',
    // backgroundColor: colors.darkGunmetal.color,
    width: '100%',
    borderColor: colors.manatee.color,
    borderRadius: 6,
    shadowColor: '#000000',
    shadowRadius: 4,
    shadowOffset: { height: 4, width: 0 },
    shadowOpacity: 0.5,
    paddingHorizontal: wp(1),
  },
  overlay: {
    width: '100%',
    height: '100%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  extraValue: {
    color: colors.white.color,
    fontSize: 14,
    ...fontConfig.default.regular,
  },
  regularText: {
    fontSize: 12,
    color: colors.white.color,
    ...fontConfig.default.regular,
  },
});

export default SelectDropDown;
