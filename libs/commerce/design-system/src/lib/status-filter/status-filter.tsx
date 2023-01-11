import { colors } from '@zonofi/shared';
import _ from 'lodash';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { SVGS } from '../assets';

/* eslint-disable-next-line */
export interface StatusFilterProps {
  statusList: StatusFilters[];
  selectedFilters: Map<string, string[]>;
  onFilterSelection?: (value: StatusFilters) => void;
  setFilterActive?: (state: boolean) => void;
}

export interface StatusFilters {
  name: string;
  value: string[];
}

export const StatusFilter: React.FC<StatusFilterProps> = ({
  statusList,
  selectedFilters,
  onFilterSelection,
  setFilterActive,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {statusList.map((item, index) => {
          let isSelected =
            !_.isUndefined(selectedFilters) && selectedFilters.get(item.name);
          return (
            <TouchableOpacity
              style={styles.item}
              key={index}
              onPress={() => onFilterSelection && onFilterSelection(item)}
            >
              <Text style={styles.regularText}>{item.name}</Text>
              <View
                style={[
                  styles.circleStyle,
                  {
                    backgroundColor: isSelected
                      ? colors.munsellGreen.color
                      : colors.chineseBlack.color,
                    borderColor: isSelected
                      ? colors.munsellGreen.secondary
                      : colors.darkGunmetal.secondary,
                  },
                ]}
              >
                {isSelected && (
                  <Icon
                    name="checkmark"
                    type="ionicon"
                    color={colors.white.color}
                    size={18}
                  />
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
      <TouchableOpacity
        style={{ marginHorizontal: 10 }}
        onPress={() => {
          setFilterActive && setFilterActive(false);
        }}
      >
        <img src={SVGS.CloseIcon} alt="" height={20} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  item: {
    backgroundColor: colors.eerieBlack.color,
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginTop: 14,
    marginHorizontal: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  regularText: {
    fontSize: 12,
    color: colors.metallicSilver.color,
  },
  circleStyle: {
    width: 22,
    height: 22,
    borderWidth: 1,
    borderRadius: 11,
    marginLeft: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default StatusFilter;
