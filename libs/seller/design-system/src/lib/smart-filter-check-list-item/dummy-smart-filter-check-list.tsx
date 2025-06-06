import React, { useContext, useEffect } from 'react';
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
import { Avatar } from '@zonofi/shared';
import { ZoAvatar, AvatarSizeVariants } from '@zonofi/zo-components';

interface CheckListItemProps {
  listItem: InputItem;
  containerStyle: StyleProp<ViewStyle>;
  setSelectedValue: (id: string, value: string, isSelected: boolean) => void;
  eitherOr: boolean;
}

export const DummySmartFilterCheckListItem: React.FC<CheckListItemProps> = ({
  listItem,
  setSelectedValue,
  containerStyle,
  eitherOr = false,
}) => {
  const [select, setSelect] = React.useState(listItem?.selected);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  useEffect(() => {
    setSelect(listItem?.selected);
  }, [listItem]);
  const renderIcon = (select, eitherOr) => {
    if (select) {
      return eitherOr ? (
        // <Icon
        //   type="material"
        //   name="check-circle"
        //   color={theme.status.success}
        //   size={eitherOr ? 16.5 : 20}
        //   style={{ paddingRight: 8 }}
        // />
        <img
          src={SHARED_SVGS?.CheckBoxBlueSVG}
          width={16}
          height={16}
          sizes="16"
          alt="CheckBoxBlueSVG"
        />
      ) : (
        // <img src={SHARED_SVGS?.CheckBoxBlueSVG} alt="checkBoxSelect" />
        <img
          src={SHARED_SVGS?.CheckBoxBlueSVG}
          width={16}
          height={16}
          sizes="16"
          alt="CheckBoxBlueSVG"
        />
      );
    }

    return eitherOr ? (
      // <Icon
      //   type="fontisto"
      //   name="radio-btn-passive"
      //   color="#4481B480"
      //   size={eitherOr ? 16.5 : 20}
      //   style={{ paddingRight: 8 }}
      // />
      <img
        src={SHARED_SVGS?.CheckBoxDefault}
        width={16}
        height={16}
        sizes="16"
        alt="CheckBoxDefault"
      />
    ) : (
      // <img src={SHARED_SVGS?.CheckBoxDefault} alt="checkBoxSelect" />
      <img
        src={SHARED_SVGS?.CheckBoxDefault}
        width={16}
        height={16}
        sizes="16"
        alt="CheckBoxDefault"
      />
    );
  };
  return (
    <TouchableOpacity
      style={[
        {
          justifyContent: 'flex-start',
          flexDirection: 'row',
          padding: 4,
          gap: 8,
          height: 32,
          alignItems: 'center',

          // paddingLeft: eitherOr ? 9 : 7,
        },
        containerStyle,
      ]}
      onPress={() => {
        setSelectedValue(listItem?.id?.toString(), listItem?.value, !select);
        setSelect(!select);
      }}
    >
      {renderIcon(select, eitherOr)}
      {/* {!eitherOr &&
        // <Avatar size={24} cfa={true} title={listItem.value} 
        <ZoAvatar
          title={listItem.value}
          shape="round"
          variant={AvatarSizeVariants.LARGE}
        />} */}

      {/* {select ? (
        {eitherOr? <img src={SHARED_SVGS?.CheckBoxBlueSVG} alt="checkBoxSelect" />: <Icon
        type={'fontisto'}
        name={'radio-btn-passive'}
        color={'#4481B480'}
        size={eitherOr ? 16.5 : 20}
        style={{ paddingRight: 8 }}
      /> }
        
      ) : (
        <Icon
          type={'fontisto'}
          name={'radio-btn-passive'}
          color={'#4481B480'}
          size={eitherOr ? 16.5 : 20}
          style={{ paddingRight: 8 }}
        />
      )} */}
      <Text
        style={[
          styles.lightText,
          {
            color: theme.text.primary,
            fontFamily: theme.fontConfig.regular.fontFamily,
            fontSize: 14,
            textTransform: 'capitalize',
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
