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
                marginTop:
                  customerState.ledgerSearchFilterInputs.type === 'Date Range'
                    ? '0.1%'
                    : '-1%',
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
        <View style={styles.popOver}>
          <Text style={[fonts.regular, fontSize.p10, styles.filterLabel]}>
            FILTERS
          </Text>
          <View style={styles.scrollViewBackground}>
            {options?.map((item, index) => {
              const isSelected = selectedValue;
              return (
                <TouchableOpacity
                  style={styles.item}
                  key={index}
                  onPress={() => selectedFilter(item)}
                >
                  <Text style={[fonts.regular, styles.itemNameText]}>
                    {item}
                  </Text>

                  <View
                    style={[
                      styles.circleStyle,
                      isSelected === item
                        ? styles.selectedBackground
                        : styles.unSelectedBackground,
                    ]}
                  >
                    {isSelected === item && (
                      <Icon
                        type="ionicon"
                        name="checkmark"
                        //@ts-ignore
                        color={colors.white}
                        style={styles.iconStyle}
                      />
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.popOver}>
          <Text style={[fonts.regular, fontSize.p10, styles.filterLabel]}>
            FILTERS
          </Text>
          <View style={styles.scrollViewBackground}>
            {options?.map((item, index) => {
              const isSelected = selectedValue;
              return (
                <TouchableOpacity
                  style={styles.item}
                  key={index}
                  onPress={() => selectedFilter(item)}
                >
                  <Text style={[fonts.regular, styles.itemNameText]}>
                    {item}
                  </Text>

                  <View
                    style={[
                      styles.circleStyle,
                      isSelected === item
                        ? styles.selectedBackground
                        : styles.unSelectedBackground,
                    ]}
                  >
                    {isSelected === item && (
                      <Icon
                        type="ionicon"
                        name="checkmark"
                        //@ts-ignore
                        color={colors.white}
                        style={styles.iconStyle}
                      />
                    )}
                  </View>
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
    backgroundColor: '#34353e',
    paddingLeft: 15,
    paddingRight: 15,
    paddingBottom: 15,
    borderRadius: 4,
    height: '212rem',
    width: '250rem',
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
