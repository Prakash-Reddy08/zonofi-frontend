import React from 'react';
import {
  Text,
  View,
  Pressable,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useTheme } from 'react-native-paper';
import { SVGS } from '../Assets';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { isWeb } from '@zonofi/seller-helpers';
import { CircleIcon, CheckCircleIcon } from '../Icons';

const LABEL_FONT_SIZE = isWeb() ? 18 : 16;

const DropDown = (props) => {
  const theme = useTheme() as any;
  const { colors, fonts } = theme;
  const {
    data,
    title,
    showDropdown,
    setShowDropdown,
    selectedValue,
    selectedId,
    changeSelected,
    setSelectedTeamMemberId,
  } = props;
  return (
    <View style={styles.container}>
      <Pressable
        style={styles.dropDownContainer}
        onPress={() => {
          setShowDropdown(!showDropdown);
        }}
      >
        <View>
          <Text style={[styles.dropDownTextInputStyle, fonts.regular]}>
            {title}
          </Text>
          <Text
            style={[
              fonts.regular,
              styles.selectedStyle,
              { color: colors.white },
            ]}
          >
            {selectedValue}
          </Text>
        </View>
        <img
          src={SVGS.DropdownIcon}
          height={10}
          width={17}
          style={{ marginRight: 15 }}
        />
      </Pressable>
      {showDropdown && (
        <View style={styles.dropDownList}>
          <ScrollView
            showsHorizontalScrollIndicator={false}
            keyboardShouldPersistTaps="always"
            nestedScrollEnabled={true}
            style={[styles.dropDown]}
          >
            {data.map((item, index) => {
              return (
                <TouchableOpacity
                  key={index}
                  style={[styles.dropDownListStyle]}
                  onPress={() => {
                    changeSelected(item.name);
                    setSelectedTeamMemberId(item.id);
                    setShowDropdown(!showDropdown);
                  }}
                >
                  <Text
                    style={[
                      fonts.regular,
                      styles.textStyle,
                      { color: colors.white },
                    ]}
                  >
                    {item.name ?? 'Unknown'}
                  </Text>
                  {selectedId === item.id ? (
                    <View
                      style={{
                        backgroundColor: colors.zonoWhite,
                        borderRadius: 100,
                      }}
                    >
                      <CheckCircleIcon />
                    </View>
                  ) : (
                    <CircleIcon />
                  )}
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    width: '66%',
    zIndex: 9999,
  },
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
    fontSize: `${LABEL_FONT_SIZE}rem`,
    color: '#9295a5',
    paddingLeft: '15rem',
  },
  dropDownList: {
    position: 'relative',
    zIndex: 99999,
  },
  dropDown: {
    borderColor: '#34353e',
    backgroundColor: '#21222b',
    borderWidth: 1,
    maxHeight: '200rem',
    borderRadius: '6rem',
    paddingTop: '15rem',
    width: '100%',
    position: 'absolute',
  },
  dropDownListStyle: {
    paddingHorizontal: '15rem',
    paddingVertical: '10rem',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  textStyle: {
    fontSize: `${LABEL_FONT_SIZE}rem`,
  },
  selectedStyle: {
    fontSize: `${LABEL_FONT_SIZE}rem`,
    marginLeft: '15rem',
    marginTop: '3rem',
  },
});

export default DropDown;
