import React, { useContext } from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';
import { ThemeContext } from '../contexts/ThemeContext';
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
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <TouchableOpacity
      onPress={() => {
        onPress(listItem.id);
      }}
      style={styles.container}
    >
      {listItem.icon && listItem.icon}
      <View>
        <Text
          style={[
            styles.regularText,
            {
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
          ]}
        >
          {listItem.value}
        </Text>
        {listItem.subHeader && (
          <Text
            style={[
              styles.regularText10,
              {
                fontFamily: theme.fontConfig.regular.fontFamily,
              },
            ]}
          >
            {listItem.subHeader}
          </Text>
        )}
      </View>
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
    // ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.white.color,
    maxWidth: '90%',
    width: 230,
  },
  regularText10: {
    // ...fontConfig.default.regular,
    fontSize: 10,
    color: colors.manatee.color,
    maxWidth: '90%',
    width: 230,
  },
  container: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    padding: 5,
    width: '100%'
  },
});
