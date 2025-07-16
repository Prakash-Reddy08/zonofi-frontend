import React, { useContext } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  StyleProp,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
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
          padding: 4,
          alignItems: 'center',
          gap: 6,
          // paddingLeft: eitherOr ? 9 : 7,
        },
        containerStyle,
      ]}
      onPress={() => {
        setSelectedValue(listItem?.id?.toString(), listItem?.value, !select);
        setSelect(!select);
      }}
    >
      {select ? (
        // <Icon
        //   type={eitherOr ? 'fontisto' : 'material'}
        //   name={eitherOr ? 'radio-btn-active' : 'check-circle'}
        //   color={theme.status.success}
        //   size={eitherOr ? 16.5 : 20}
        //   style={{ paddingRight: 8 }}
        // />
        <img
          src={SHARED_SVGS?.CheckBoxBlueSVG}
          width={16}
          height={16}
          sizes="16"
          alt="checkBoxSelect"
        />
      ) : (
        // <Icon
        //   type={eitherOr ? 'fontisto' : 'material'}
        //   name={eitherOr ? 'radio-btn-passive' : 'circle'}
        //   color={'#4481B480'}
        //   size={eitherOr ? 16.5 : 20}
        //   style={{ paddingRight: 8 }}
        // />
        <img
          src={SHARED_SVGS?.CheckBoxDefault}
          width={16}
          height={16}
          sizes="16"
          alt="UncheckedBox"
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
    fontSize: 14,
    // fontFamily: 'Fira Sans',
    // color: colors.white,
  },
});
