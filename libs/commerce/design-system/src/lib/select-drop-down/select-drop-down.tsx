import React, { useContext } from 'react';
import {
  Text,
  View,
  Pressable,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleProp,
  TextStyle,
  ViewStyle,
} from 'react-native';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import EStyleSheet from 'react-native-extended-stylesheet';
import { ThemeContext, isWeb } from '@zonofi/shared';
import { SVGS } from '../assets';
import _ from 'lodash';
const LABEL_FONT_SIZE: number = isWeb() ? 18 : 16;
interface selectDropDownProps {
  data: string[];
  label?: string;
  title: string;
  showDropdown: boolean;
  setShowDropdown: (value: boolean) => void;
  selectedValue?: string;
  changeSelected: (value: string) => void;
  onOpen?: () => void;
  labelStyle?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  iconStyle?: StyleProp<TextStyle>;
}
export const SelectDropDown: React.FC<selectDropDownProps> = ({
  data,
  title,
  label,
  showDropdown,
  setShowDropdown,
  selectedValue,
  changeSelected,
  onOpen,
  containerStyle,
  labelStyle,
  textStyle,
  iconStyle,
}) => {
  const theme2 = useTheme() as any;
  const { colors, fonts } = theme2;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const fontSize = !_.isEmpty(selectedValue) ? 14 : LABEL_FONT_SIZE;
  const color = !_.isEmpty(selectedValue) ? '#9295a5' : '#ffffff';
  const paddingTop = !_.isEmpty(selectedValue) ? undefined : 20;
  return (
    <View style={[styles['container'], containerStyle]}>
      {' '}
      {!_.isUndefined(label) && (
        <Text style={[styles['label'], labelStyle]}>{label}</Text>
      )}{' '}
      <Pressable
        style={styles['dropDownContainer']}
        onPress={() => {
          setShowDropdown(!showDropdown);
          !_.isUndefined(onOpen) && onOpen();
        }}
      >
        {' '}
        <View>
          {' '}
          <Text
            style={[
              {
                ...fonts.regular,
                fontSize,
                paddingTop,
                color,
                paddingLeft: 15,
              },
              textStyle,
            ]}
          >
            {' '}
            {title}{' '}
          </Text>{' '}
          <Text
            style={[
              fonts.regular,
              styles['selectedStyle'],
              {
                color: theme.enableEdit
                  ? theme.text.primary
                  : theme.input.label,
                fontFamily: theme.fontConfig.medium.fontFamily,
              },
            ]}
          >
            {' '}
            {selectedValue}{' '}
          </Text>{' '}
        </View>{' '}
        <Icon
          name="md-chevron-down-sharp"
          style={[styles['iconStyle'], iconStyle]}
        />{' '}
      </Pressable>{' '}
      {showDropdown && (
        <ScrollView
          showsHorizontalScrollIndicator={true}
          keyboardShouldPersistTaps="always"
          nestedScrollEnabled={true}
          style={[styles['dropDown']]}
        >
          {' '}
          {data.map((label, index) => {
            return (
              <TouchableOpacity
                key={index}
                style={[styles['dropDownListStyle']]}
                onPress={() => {
                  changeSelected(label);
                }}
              >
                {' '}
                <Text
                  style={[
                    fonts.regular,
                    styles['textStyle'],
                    {
                      color: theme.enableEdit
                        ? theme.text.primary
                        : theme.input.label,
                      fontFamily: theme.fontConfig.medium.fontFamily,
                    },
                  ]}
                >
                  {' '}
                  {label}{' '}
                </Text>{' '}
                {selectedValue === label ? (
                  <SVGS.CheckCircleIconPrimary />
                ) : (
                  <SVGS.CircleIconPrimary />
                )}
              </TouchableOpacity>
            );
          })}{' '}
          <View>
            {' '}
            <Text></Text>{' '}
          </View>{' '}
        </ScrollView>
      )}{' '}
    </View>
  );
};
import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  container: { marginBottom: '25rem', marginTop: '-10rem' },
  dropDownContainer: {
    borderColor: '#34353e',
    borderWidth: 1,
    height: '65rem',
    borderRadius: '6rem',
    paddingTop: '20rem',
    paddingBottom: '20rem',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconStyle: {
    color: '#9295a5',
    fontSize: '30rem',
    alignItems: 'center',
    marginRight: '10rem',
  },
  dropDownTextInputStyle: {
    paddingLeft: '15rem',
  },
  dropDown: {
    borderColor: '#34353e',
    borderWidth: 1,
    maxHeight: '200rem',
    borderRadius: '6rem',
    paddingTop: '15rem',
  },
  dropDownListStyle: {
    paddingHorizontal: '15rem',
    paddingVertical: '10rem',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  textStyle: { fontSize: `${LABEL_FONT_SIZE}rem` },
  label: {
    fontSize: `${LABEL_FONT_SIZE}rem`,
    color: '#9295A5',
    marginBottom: 10,
  },
  selectedStyle: {
    fontSize: `${LABEL_FONT_SIZE}rem`,
    marginLeft: '15rem',
    marginTop: '3rem',
  },
  dropDownCircleIcon: { height: 25, width: 25 },
});
export default SelectDropDown;
