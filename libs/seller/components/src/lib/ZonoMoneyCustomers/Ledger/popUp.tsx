import React, { useContext, useEffect, useState } from 'react';
//todo
import Popup from 'reactjs-popup';
import FilterIcon from '../../Icons/FilterIcon';
import { Text, View, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { useAppSelector, getCustomerState } from '@zonofi/seller-rtk-store';
import { getTransactionTypeEnum } from './DatePicker';
import { ThemeContext } from '@zonofi/shared';
import { CheckCircleIcon, CircleIcon } from '../../Icons';

export const PopUp = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const { setSelectedFilter, setPagination, pagination } = props;
  const themeDefault = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = themeDefault;
  const [filterOpen, setIsFilterOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState('All');
  const options = ['All', 'Payment', 'Invoice', 'Credit Note', 'Debit Note'];
  const customerState = useAppSelector(getCustomerState);

  const selectedFilter = (item) => {
    setPagination({
      ...pagination,
      pageNo: 1,
    });
    setSelectedValue(item);
    const val = getTransactionTypeEnum(item);
    setSelectedFilter(val);
  };
  return (
    <TouchableOpacity style={styles.touchable}>
      <Popup
        trigger={
          <View
            style={[
              styles.filterIconView,
              {
                backgroundColor: theme.table.secondRow,
              },
            ]}
          >
            <FilterIcon />
          </View>
        }
        onOpen={() => {
          setIsFilterOpen(true);
        }}
        position={['bottom right']}
        on={['click']}
        closeOnDocumentClick
      >
        <View
          style={[
            styles.popOver,
            {
              backgroundColor: theme.enableEdit
                ? 'rgb(52, 53, 62)'
                : theme.primary,
              borderColor: theme.enableEdit ? 'transperent' : '#C9CCD680',
              borderStyle: 'solid',
              shadowColor: '#0000000A',
              shadowOffset: { width: 0, height: 0 },
              shadowRadius: 20,
              borderRadius: 10,
              borderWidth: 1,
            },
          ]}
        >
          <Text
            style={[
              fonts.regular,
              fontSize.p10,
              styles.filterLabel,
              { color: theme.text.primary },
            ]}
          >
            FILTERS
          </Text>
          <View
            style={[
              styles.scrollViewBackground,
              {
                backgroundColor: theme.enableEdit
                  ? 'rgb(52, 53, 62)'
                  : theme.primary,
              },
            ]}
          >
            {options?.map((item, index) => {
              const isSelected = selectedValue;
              return (
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    flex: 1,
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                    marginBottom: 10,
                  }}
                  key={index}
                  onPress={() => selectedFilter(item)}
                >
                  {isSelected === item ? (
                    <CheckCircleIcon height="16" width="16" />
                  ) : (
                    <CircleIcon height="16" width="16" />
                  )}
                  <Text
                    style={{
                      fontFamily: 'Fira Sans',
                      fontSize: 14,
                      color: theme.text.primary,
                      marginLeft: 10,
                    }}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </Popup>
    </TouchableOpacity>
  );
};

const styles = EStyleSheet.create({
  touchable: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterIconView: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    background: '#34353E 0% 0% no-repeat padding-box',
    borderRadius: '4px',
    opacity: 1,
    backgroundColor: '#34353E',
    marginRight: '6rem',
  },
  filterLabel: {
    color: '#9295a5',
    marginTop: 15,
    marginBottom: 10,
    letterSpacing: 1,
  },
  item: {
    borderRadius: '20rem',
    paddingVertical: '6rem',
    paddingHorizontal: '6rem',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  circleStyle: {
    width: '22rem',
    height: '22rem',
    borderWidth: 1,
    borderRadius: '11rem',
    marginLeft: '8rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  popOver: {
    // backgroundColor: '#34353e',
    paddingLeft: 15,
    paddingRight: 15,
    paddingBottom: 15,
    borderRadius: 4,
    height: '192rem',
    width: '205rem',
  },
  iconStyle: {
    paddingHorizontal: '10rem',
    fontSize: '14px',
  },
  scrollViewBackground: {
    backgroundColor: '#34353e',
  },
  itemNameText: { color: '#ffffff', fontSize: 14 },
  selectedBackground: {
    backgroundColor: '#11d02f',
    borderColor: '#00c17f',
  },
  unSelectedBackground: {
    backgroundColor: '#0f0f12',
    borderColor: '#21222b',
  },
});
