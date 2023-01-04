import React from 'react';
import {
  Text,
  View,
  Pressable,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';

const LABEL_FONT_SIZE = 16;

const SelectDropDown = (props) => {
  const theme = useTheme() as any;
  const { colors, fonts } = theme;
  const {
    data,
    title,
    showDropdown,
    setShowDropdown,
    selectedValue,
    changeSelected,
  } = props;
  return (
    <View style={styles.container}>
      <Pressable
        style={[styles.dropDownContainer]}
        onPress={() => {
          setShowDropdown(!showDropdown);
          // onOpen();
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
        <Icon name="md-chevron-down-sharp" style={styles.iconStyle} />
      </Pressable>
      {showDropdown && (
        <ScrollView
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="always"
          nestedScrollEnabled={true}
          style={[styles.dropDown]}
        >
          {data?.map((label, index) => {
            return (
              <Pressable key={index} style={[styles.dropDownListStyle]}>
                <TouchableOpacity
                  onPress={() => {
                    changeSelected(label?.fulfillmentLocationCode);
                  }}
                  style={[
                    fonts.regular,
                    styles.textStyle,
                    { color: colors.white },
                  ]}
                >
                  {label?.fulfillmentLocationCode}
                </TouchableOpacity>
                {selectedValue === label?.fulfillmentLocationCode ? (
                  <View
                    style={{
                      backgroundColor: colors.zonoWhite,
                      borderRadius: 100,
                    }}
                  >
                    <></>
                    {/* <CheckCircleIcon /> */}
                  </View>
                ) : (
                  <></>
                  // <CircleIcon />
                )}
              </Pressable>
            );
          })}
          <View>
            <Text></Text>
          </View>
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 4,
  },
  dropDownContainer: {
    height: 35,
    borderRadius: 6,
    paddingTop: 10,
    paddingBottom: 10,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconStyle: {
    color: '#9295a5',
    fontSize: 30,
    alignItems: 'center',
    marginRight: 10,
  },
  dropDownTextInputStyle: {
    fontSize: 16,
    color: '#A1A3B4',
  },
  dropDown: {
    borderColor: '#34353e',
    borderWidth: 1,
    maxHeight: 200,
    borderRadius: 6,
  },
  dropDownListStyle: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    justifyContent: 'space-between',
    flexDirection: 'row',
    backgroundColor: 'rgb(33, 34, 43)',
  },
  textStyle: {
    fontSize: 16,
    color: 'white',
  },
  selectedStyle: {
    fontSize: LABEL_FONT_SIZE,
    marginLeft: 15,
    marginTop: 3,
  },
});

export default SelectDropDown;
