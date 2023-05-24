import React from 'react';
import {
  Text,
  View,
  Pressable,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import EStyleSheet from 'react-native-extended-stylesheet';
import { isWeb } from '@zonofi/seller-utilities';

const LABEL_FONT_SIZE = isWeb() ? 18 : 16;
interface selectDropDownProps {
  data: string[];
  title: string;
  showDropdown: boolean;
  setShowDropdown: (value: boolean) => void;
  selectedValue?: string;
  changeSelected: (isValid: boolean, value: string) => void;
  editable: boolean
}

const SelectDropDown: React.FC<selectDropDownProps> = ({
  data,
  title,
  showDropdown,
  setShowDropdown,
  selectedValue,
  changeSelected,
  editable
}) => {
  const theme = useTheme() as any;
  const { colors, fonts } = theme;
  console.log("fonts",fonts)
  return (
    <View style={[
      styles['container'],

    ]}
    >
      <Pressable
        style={[
          styles['dropDownContainer'],
          {
            borderWidth: editable ? 0.5 : 0,
            borderColor: editable ? 'rgba(0,0,0,0.8)' : "#ffffff",
          }
        ]}
        onPress={() => {
          editable && setShowDropdown(!showDropdown);
        }}
      >
        <View>
          <Text style={[
            styles[editable ? 'editdropDownTextInputStyle' : 'dropDownTextInputStyle'],
            fonts.bold,
            {
              top:(editable && selectedValue) ? "-0.9rem" : "-1.5rem"
            }
          ]}
          >
            {title}
          </Text>
          <Text
            style={[
              fonts.regular,
              styles['selectedStyle'],
            ]}
          >
            {selectedValue}
          </Text>
        </View>
        {
          editable &&
          <Icon name="md-chevron-down-sharp" style={styles['iconStyle']} />
        }
      </Pressable>
      {showDropdown && (
        <ScrollView
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="always"
          nestedScrollEnabled={true}
          style={[styles['dropDown']]}
        >
          {data.map((label, index) => {
            return (
              <TouchableOpacity
                key={index}
                style={
                  [styles['dropDownListStyle']]
                }
                onPress={() => {
                  changeSelected(true, label);
                }}
              >
                <Text
                  style={[
                    fonts.regular,
                    styles['textStyle'],
                  ]}
                >
                  {label}
                </Text>
                {selectedValue === label ? (
                  <View
                    style={{
                      backgroundColor: colors.zonoWhite,
                      borderRadius: 100,
                    }}
                  >
                    {/* <CheckCircleIcon /> */}
                  </View>
                ) : (
                  // <CircleIcon />
                  <></>
                )}
              </TouchableOpacity>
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

const styles = EStyleSheet.create({
  container: {
    marginBottom: '25rem',
    marginTop: '15rem',
    borderRadius: '6rem',
  },
  dropDownContainer: {
    height: '57rem',
    borderRadius: '6rem',
    paddingTop: '2rem',
    paddingBottom: '2rem',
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
    fontSize: `20rem`,
    color: '#9295a5',
    paddingLeft: '15rem',
  },
  editdropDownTextInputStyle:{
    fontSize:'15rem',
    color:'#0000000',
    position: 'relative',
    left: '15rem',
    backgroundColor: '#ffffff',
    width: 'fit-content',
  },
  dropDown: {
    borderColor: 'rgba(0,0,0,0.8)',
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
  textStyle: {
    fontSize: `${LABEL_FONT_SIZE}rem`,
  },
  selectedStyle: {
    fontSize: `${LABEL_FONT_SIZE}rem`,
    marginLeft: '15rem',
    marginTop: '3rem',
  },
});

export default SelectDropDown;
