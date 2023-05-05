import {
  colors,
  DropDownOptions,
  fontConfig,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import SelectDropDown from '../select-drop-down/select-drop-down';
/* eslint-disable-next-line */
export interface PaginationProps {
  startRecord: number;
  endRecord: number;
  totalRecords: number;
  pageNo: number;
  setPageNo?: (value: number) => void;
  lastPage: number;
  optionList?: DropDownOptions[];
  enable?: boolean;
}

export const Pagination: React.FC<PaginationProps> = ({
  startRecord,
  endRecord,
  totalRecords,
  pageNo,
  setPageNo,
  lastPage,
  optionList,
  enable = false,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={
        enable
          ? [
              styles.container,
              styles.enable,
              { backgroundColor: theme.dropDown.background },
            ]
          : [styles.container]
      }
    >
      {totalRecords !== 0 && (
        <>
          {/* <View style={{ flexDirection: 'row' }}> */}
          <TouchableOpacity
            onPress={() => setPageNo && setPageNo(pageNo - 1)}
            disabled={pageNo === 1}
          >
            <Icon
              type="entypo"
              name="chevron-left"
              color={pageNo === 1 ? colors.quartz.color : colors.manatee.color}
              size={25}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setPageNo && setPageNo(pageNo + 1)}
            disabled={pageNo === lastPage}
          >
            <Icon
              type="entypo"
              name="chevron-right"
              color={
                pageNo === lastPage ? colors.quartz.color : colors.manatee.color
              }
              size={25}
            />
          </TouchableOpacity>
          {/* </View> */}
          <Text
            style={[
              styles.text,
              {
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              },
            ]}
          >
            {`${startRecord} - ${endRecord} of ${totalRecords}`}
          </Text>
          {enable && (
            <>
              <View
                style={{
                  width: 2,
                  height: hp(2.3),
                  backgroundColor: theme.highlight.divider.primary,
                }}
              ></View>
              <View
                style={{
                  maxWidth: wp(10),
                  // height: hp(3.5),
                  justifyContent: 'center',
                }}
              >
                <SelectDropDown optionList={optionList ?? []} height={10} />
              </View>
            </>
          )}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 6,
  },
  enable: {
    justifyContent: 'space-around',
    height: hp(4.2),
    width: wp(20),
  },
  text: {
    fontSize: 14,
    // color: colors.white.color,
    // ...fontConfig.default.regular,
  },
});

export default Pagination;
