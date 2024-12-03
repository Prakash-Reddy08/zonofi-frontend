import React, { useContext } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  StyleProp,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { ThemeContext } from '@zonofi/shared';
import { InputItem } from '@zonofi/seller-rtk-store';

interface CheckListItemProps {
  listItem: InputItem;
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
  const [select, setSelect] = React.useState(listItem?.selected);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <TouchableOpacity
      style={[
        {
          justifyContent: 'flex-start',
          flexDirection: 'row',
          padding: 5,
          paddingLeft: eitherOr ? 9 : 7,
        },
        containerStyle,
      ]}
      onPress={() => {
        setSelectedValue(listItem?.id?.toString(), listItem?.value, !select);
        setSelect(!select);
      }}
    >
      {select ? (
        <Icon
          type={eitherOr ? 'fontisto' : 'material'}
          name={eitherOr ? 'radio-btn-active' : 'check-circle'}
          color={theme.status.success}
          size={eitherOr ? 16.5 : 20}
          style={{ paddingRight: 8 }}
        />
      ) : (
        <Icon
          type={eitherOr ? 'fontisto' : 'material'}
          name={eitherOr ? 'radio-btn-passive' : 'circle'}
          color={'#4481B480'} 
          size={eitherOr ? 16.5 : 20}
          style={{ paddingRight: 8 }}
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
