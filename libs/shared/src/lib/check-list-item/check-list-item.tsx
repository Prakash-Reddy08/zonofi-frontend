import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '@zonofi/seller-design-system';
import Icon from 'react-native-easy-icon';

interface CheckListItemProps {
  listItem: {
    selected: boolean;
    // id: string;
    value: string;
  };
  // setSelectedValue: (id: string, value: string, isSelected: boolean) => void;
}

export const CheckListItem: React.FC<CheckListItemProps> = ({
  listItem,
  // setSelectedValue,
}) => {
  const [select, setSelect] = React.useState(listItem.selected);
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => {
        // setSelectedValue(listItem.id, listItem.value, !select);
        setSelect(!select);
      }}
    >
      <Text style={styles.lightText}>{listItem.value}</Text>
      {select ? (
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
  lightText: {
    fontSize: 12,
    fontFamily: 'Fira Sans',
    color: colors.white.color,
  },
  container: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    padding: 5,
  },
});
