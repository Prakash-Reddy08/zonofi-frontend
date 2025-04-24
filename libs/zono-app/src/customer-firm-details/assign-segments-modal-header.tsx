import React from 'react';
import { StyleSheet, TextInput, ViewStyle } from 'react-native';
import { StyleProp, TextStyle, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from '../common/text';
import { Strings } from '../constants';
import { SVGS } from '../assets';

interface Props {
  onClose: () => void;
  headerText: string;
  headerStyle?: StyleProp<TextStyle>;
  isContainerFlex?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  isRightBtn?: boolean;
  rightBtnText?: string;
  onPressRightBtn?: () => void;
  subHeaderText: string;
  onSearchTextChange: (text: string) => void;
  searchText: string;
}

const INPUT_HEIGHT = 36;

export const AssignSegmentsModalHeader: React.FC<Props> = ({
  onClose,
  headerText,
  headerStyle,
  isContainerFlex = true,
  containerStyle,
  isRightBtn = false,
  rightBtnText,
  onPressRightBtn,
  subHeaderText,
  onSearchTextChange,
  searchText,
}) => {
  return (
    <View
      style={[
        {
          borderBottomLeftRadius: 24,
          borderBottomRightRadius: 24,
          backgroundColor: colors['lightTheme'].white,
        },
      ]}
    >
      <View
        style={[
          globalStyles.flexRowAlCenter,
          isContainerFlex && globalStyles.flex1,
          globalStyles.borderBWith1,
          globalStyles.pH16,
          globalStyles.pB16,
          {
            borderBottomColor: colors['lightTheme'].grey25Opacity,
          },
          containerStyle,
        ]}
      >
        <TouchableOpacity onPress={onClose} style={[globalStyles.flex1]}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              {
                color: colors['lightTheme'].brandiesBlue,
              },
            ]}
          >
            {Strings.CLOSE}
          </Text>
        </TouchableOpacity>

        <View
          style={[
            globalStyles.alCentJcCenter,
            {
              pointerEvents: 'none', // allows clicks to pass through
            },
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold18,
              {
                color: colors['lightTheme'].primaryTextBlack,
                textAlign: 'center',
              },
              headerStyle,
            ]}
          >
            {headerText}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesRegular14,
              {
                color: colors['lightTheme'].primaryTextBlack,
                textAlign: 'center',
              },
              headerStyle,
            ]}
          >
            {subHeaderText}
          </Text>
        </View>

        <TouchableOpacity
          disabled={!isRightBtn}
          onPress={() => onPressRightBtn?.()}
          style={[globalStyles.flex1, globalStyles.flexColumnAlFlexEnd]}
        >
          {isRightBtn && (
            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                {
                  color: colors['lightTheme'].brandiesBlue,
                },
              ]}
            >
              {rightBtnText}
            </Text>
          )}
        </TouchableOpacity>
      </View>
      <View style={styles.container}>
        <View style={styles.searchBar}>
          <SVGS.SearchCircle width={44} height={36} />
          <TextInput
            style={styles.input}
            onChangeText={onSearchTextChange}
            placeholder={Strings.SEARCH_SEGMENTS}
            value={searchText}
          />
          {searchText && (
            <TouchableOpacity onPress={() => onSearchTextChange('', true)}>
              <SVGS.CrossBlack />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...globalStyles.pH16,
    ...globalStyles.pV12,
    ...globalStyles.flexRowAlCenter,
    ...globalStyles.gap9,
  },
  searchBar: {
    ...globalStyles.flex1,
    ...globalStyles.flexRowAlCenter,
    ...globalStyles.borderRd6,
    ...globalStyles.borderWidth1,
    ...globalStyles.pR12,
    backgroundColor: colors['lightTheme'].whiteSmoke,
    // borderColor: colors['lightTheme'].mistGray,
  },
  input: {
    flex: 1,
    height: INPUT_HEIGHT,
    backgroundColor: colors['lightTheme'].whiteSmoke,
    ...globalStyles.ttHovesRegular16,
    marginTop: 2,
    color: colors['lightTheme'].black,
    paddingVertical: 0,
  },
  cancel: {
    ...globalStyles.ttHovesMedium16,
    color: colors['lightTheme'].black,
  },
});
