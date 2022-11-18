import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';
interface CheckListItemProps {
  listItem: {
    selected?: boolean;
    id: string;
    value: string;
  };
  // selectedId: string;
  onPress: (id: string) => void;
  selectedIds: string[];
  // setSelectedValue: (id: string, value: string, isSelected: boolean) => void;
}

export const CheckListItem: React.FC<CheckListItemProps> = ({
  listItem,
  // setSelectedValue,
  // selectedId,
  onPress,
  selectedIds,
}) => {
  // const [select, setSelect] = React.useState(listItem.selected);

  return (
    <TouchableOpacity
      onPress={() => {
        onPress(listItem.id);
      }}
      style={styles.container}
    >
      <Text style={styles.regularText}>{listItem.value}</Text>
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
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.white.color,
  },
  container: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    padding: 5,
  },
});
