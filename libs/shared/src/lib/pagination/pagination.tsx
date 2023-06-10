import React, { useContext, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { ThemeContext } from '../contexts/ThemeContext';
import { colors } from '../colors/colors';
import PaginationDropDown from '../pagination-drop-down/pagination-drop-down';

/* eslint-disable-next-line */
export interface PaginationProps {
  startRecord: number;
  endRecord: number;
  totalRecords: number;
  pageNo: number;
  setPageNo?: (value: number) => void;
  lastPage: number;
  enable?: boolean;
  onSelect?: (value: number) => void;
  setPageSize?: (value: number) => void;
  pageDetails?: number;
}

export const Pagination: React.FC<PaginationProps> = ({
  startRecord,
  endRecord,
  totalRecords,
  pageNo,
  setPageNo,
  lastPage,
  enable = false,
  onSelect,
  setPageSize,
  pageDetails,
}) => {
  const perPage = [
    {
      id: '10',
      mainText: '10 / page',
    },
    {
      id: '15',
      mainText: '15 / page',
    },
    {
      id: '20',
      mainText: '20 / page',
    },
    {
      id: '25',
      mainText: '25 / page',
    },
    {
      id: '30',
      mainText: '30 / page',
    },
    {
      id: '35',
      mainText: '35 / page',
    },
    {
      id: '40',
      mainText: '40 / page',
    },
  ];
  const result = perPage.find((x) => x.id === pageDetails?.toString());
  const finalValue = result ? perPage.indexOf(result) : 0;
  const [value, setValue] = useState(perPage[finalValue]);
  const onSelectPage = (id: string) => {
    const value = perPage.find((x) => x?.id === id);
    console.log(value, 'onSelect');
    setPageSize && setPageSize(Number(id));
    value && setValue(value);
  };
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={
        enable
          ? [
              styles.container,
              styles.enable,
              // { backgroundColor: theme.dropDown.background },
            ]
          : [styles.container]
      }
    >
      {/* {totalRecords !== 0 && ( */}
      <>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <TouchableOpacity
            onPress={() => setPageNo && setPageNo(pageNo - 1)}
            disabled={pageNo === 1}
          >
            <Icon
              type="entypo"
              name="chevron-thin-left"
              color={
                pageNo === 1
                  ? theme.enableEdit
                    ? theme.input.placeHolder
                    : colors.gray.primary
                  : theme.enableEdit
                  ? colors.white.color
                  : colors.eerieBlack.teritiary
              }
              size={16}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setPageNo && setPageNo(pageNo + 1)}
            disabled={pageNo === lastPage}
          >
            <Icon
              type="entypo"
              name="chevron-thin-right"
              color={
                pageNo === lastPage
                  ? theme.enableEdit
                    ? theme.input.placeHolder
                    : colors.gray.primary
                  : theme.enableEdit
                  ? colors.white.color
                  : colors.eerieBlack.teritiary
              }
              size={16}
            />
          </TouchableOpacity>
          <View style={{ marginLeft: 15 }}>
            <Text
              style={[
                styles.text,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  fontSize: 16,
                },
              ]}
            >
              {totalRecords !== 0
                ? `${startRecord} - ${endRecord} of ${totalRecords}`
                : `0 - 0 of 0`}
            </Text>
          </View>
        </View>
        {enable && (
          <>
            {/* <View
                style={{
                  width: 2,
                  height: hp(2.3),
                  backgroundColor: theme.filter.divider,
                }}
              ></View> */}
            <View
              style={{
                justifyContent: 'center',
                marginLeft: 15,
              }}
            >
              {/* <SelectDropDown
                  optionList={perPage}
                  height={hp(1)}
                  onSelect={onSelectPage}
                  initialValue={[value]}
                  multiSelect={false}
                /> */}
              <PaginationDropDown
                optionList={perPage}
                onSelect={onSelectPage}
                initialValue={[value]}
                totalRecords={totalRecords}
              />
            </View>
          </>
        )}
      </>
      {/* )} */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  enable: {
    justifyContent: 'space-around',
    // height: hp(4.2),
    // justifyContent: 'space-between',
    // width: wp(20),
    borderRadius: 6,
    // paddingVertical: 2,
    // marginVertical: 10,
  },
  text: {
    fontSize: 14,
  },
});

export default Pagination;
