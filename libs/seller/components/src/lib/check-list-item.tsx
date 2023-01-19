import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { colors } from './floating-label-colors';
// import { fontConfig } from '../fonts/fonts';
interface CheckListItemProps {
  listItem: {
    id: string;
    value: string;
    icon?: string;
    subHeader?: string;
  };
  onPress: (id: string) => void;
  selectedIds: string[];
}

export const CheckListItem: React.FC<CheckListItemProps> = ({
  listItem,
  onPress,
  selectedIds,
}) => {
  return (
    <TouchableOpacity
      onPress={() => {
        onPress(listItem.id);
      }}
      style={styles.container}
    >
      {listItem.icon && listItem.icon}
      {selectedIds.includes(listItem.id) ? (
        <Icon
          type="material"
          name="check-circle"
          color={colors.jade.secondary}
          size={20}
        />
      ) : (
        <Icon
          type="material"
          name="circle"
          color={colors.chineseBlack.secondary}
          size={20}
        />
      )}
      <View>
        <Text style={styles.regularText}>{listItem.value}</Text>
        {listItem.subHeader && (
          <Text style={styles.regularText10}>{listItem.subHeader}</Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  regularText: {
    fontFamily: 'Fira Sans, Regular',
    fontSize: 15,
    color: colors.borderGray.secondary,
    marginLeft: 10,
  },
  regularText10: {
    fontFamily: 'Fira Sans, Regular',
    fontSize: 10,
    color: colors.manatee.color,
  },
  container: {
    flexDirection: 'row',
    padding: 5,
  },
});
