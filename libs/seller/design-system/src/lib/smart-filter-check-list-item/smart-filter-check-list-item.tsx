import React, { useContext } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  StyleProp,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { ThemeContext, colors } from '@zonofi/shared';

interface CheckListItemProps {
  listItem: {
    selected: boolean;
    id: string;
    value: string;
  };
  containerStyle: StyleProp<ViewStyle>;
  setSelectedValue: (id: string, value: string, isSelected: boolean) => void;
  eitherOr: boolean;
}

export const SmartFilterCheckListItem: React.FC<CheckListItemProps> = ({
  listItem,
  setSelectedValue,
  containerStyle,
  eitherOr = false,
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
          alignItems: 'center',
          padding: 5,
          paddingLeft: eitherOr ? 9 : 7, 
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
          type={eitherOr ? 'fontisto' : 'material'}
          name={eitherOr ? 'radio-btn-active' : 'check-circle'}
          color={theme.status.success}
          size={eitherOr ? 16.5 : 20}
          style={{ paddingRight: 6 }}
        />
      ) : (
        <Icon
          type={eitherOr ? 'fontisto' : 'material'}
          name={eitherOr ? 'radio-btn-passive' : 'circle'}
          color={'#4481B480'}
          size={eitherOr ? 16.5 : 20}
          style={{ paddingRight: 6 }}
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
