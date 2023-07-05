import React from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import Popup from 'reactjs-popup';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { FilterIcon } from '../../Icons';
import { AnalyticsService } from '@zonofi/seller-utilities';

const RenderFilterOption = (props) => {
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;
  const { filterData, selectedFilter, onFilterSelection, setIsFilterOpen } =
    props;
  return (
    <TouchableOpacity style={styles.touchable}>
      <Popup
        trigger={
          <View style={styles.filterIconView}>
            <FilterIcon />
          </View>
        }
        onOpen={() => {
          setIsFilterOpen(true);
          AnalyticsService.logEvent({
            category: 'Payment',
            action: 'payment_filter_opened',
          });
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
            {filterData?.map((item, index) => {
              let isSelected = selectedFilter.get(item.type);
              return (
                <TouchableOpacity
                  style={styles.item}
                  key={index}
                  onPress={() => {
                    onFilterSelection(item);
                    AnalyticsService.logEvent({
                      category: 'Payment',
                      action: 'payment_filter_selected',
                    });
                  }}
                >
                  <Text style={[fonts.regular, styles.itemNameText]}>
                    {item.name}
                  </Text>

                  <View
                    style={[
                      styles.circleStyle,
                      isSelected
                        ? styles.selectedBackground
                        : styles.unSelectedBackground,
                    ]}
                  >
                    {isSelected && (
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
    width: '10%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterIconView: {
    width: '80%',
    height: '56%',
    borderRadius: 4,
    backgroundColor: '#34353e',
    justifyContent: 'center',
    alignItems: 'center',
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
    height: '180rem',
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

export default RenderFilterOption;
