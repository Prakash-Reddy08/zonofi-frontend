import React, { useContext } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  StyleProp,
} from 'react-native';
import { colors } from './colors';
import Icon from 'react-native-easy-icon';
import { ThemeContext } from '@zonofi/shared';

interface CheckListItemProps {
  listItem: {
    selected: boolean;
    id: string;
    value: string;
  };
  containerStyle: StyleProp<ViewStyle>;
  setSelectedValue: (id: string, value: string, isSelected: boolean) => void;
}

export const SmartFilterCheckListItem: React.FC<CheckListItemProps> = ({
  listItem,
  setSelectedValue,
  containerStyle,
}) => {
  const [select, setSelect] = React.useState(listItem.selected);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <TouchableOpacity
      style={[
        {
          justifyContent: 'flex-start',
          flexDirection: 'row',
          padding: 5,
        },
        containerStyle,
      ]}
      onPress={() => {
        setSelectedValue(listItem.id, listItem.value, !select);
        setSelect(!select);
      }}
    >
      {select ? (
        <Icon
          type="material"
          name="check-circle"
          color={theme.status.success}
          size={20}
          style={{ paddingRight: 10 }}
        />
      ) : (
        <Icon
          type="material"
          name="circle"
          color={colors.chineseBlack}
          size={20}
          style={{ paddingRight: 10 }}
        />
      )}
      <Text
        style={[
          styles.lightText,
          {
            color: theme.text.primary,
            fontFamily: theme.fontConfig.regular.fontFamily,
          },
        ]}
      >
        {listItem.value}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  lightText: {
    fontSize: 12,
    // fontFamily: 'Fira Sans',
    // color: colors.white,
  },
});
