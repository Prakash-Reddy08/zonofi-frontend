import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from './colors';
import Icon from 'react-native-easy-icon';

interface CheckListItemProps {
  listItem: {
    selected: boolean;
    id: string;
    value: string;
  };
  setSelectedValue: (id: string, value: string, isSelected: boolean) => void;
}

export const SmartFilterCheckListItem: React.FC<CheckListItemProps> = ({
  listItem,
  setSelectedValue,
}) => {
  const [select, setSelect] = React.useState(listItem.selected);
  return (
    <TouchableOpacity
      style={{
        justifyContent: 'space-between',
        flexDirection: 'row',
        padding: 5,
      }}
      onPress={() => {
        setSelectedValue(listItem.id, listItem.value, !select);
        setSelect(!select);
      }}
    >
      <Text style={styles.lightText}>{listItem.value}</Text>
      {select ? (
        <Icon
          type="material"
          name="check-circle"
          color={colors.jade}
          size={20}
        />
      ) : (
        <Icon
          type="material"
          name="circle"
          color={colors.chineseBlack}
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
    color: colors.white,
  },
});
