import React, { useContext } from 'react';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { InputItem } from '@zonofi/seller-rtk-store';

interface CheckListItemProps {
  listItem: InputItem;
  setSelectedValue: (id: string, value: string, isSelected: boolean) => void;
  eitherOr: boolean;
}

export const SmartFilterCheckListItem: React.FC<CheckListItemProps> = ({
  listItem,
  setSelectedValue,
  eitherOr = false,
}) => {
  const [select, setSelect] = React.useState(listItem?.selected);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <div
      style={{
        justifyContent: 'flex-start',
        flexDirection: 'row',
        padding: 5,
        display: 'flex',
        flex: 1,
        cursor: 'pointer',
      }}
      onClick={() => {
        setSelectedValue(listItem?.id?.toString(), listItem?.value, !select);
        setSelect(!select);
      }}
    >
      {eitherOr ? (
        <Icon
          type={'fontisto'}
          name={select ? 'radio-btn-active' : 'radio-btn-passive'}
          color={select ? theme.secondary : `${theme.secondary}80`}
          size={16.5}
          style={{ paddingRight: 8 }}
        />
      ) : (
        <img
          src={select ? SHARED_SVGS.CheckBoxBlueSVG : SHARED_SVGS.UncheckedBox}
          alt="checkbox-item"
          style={{ paddingRight: 8 }}
        />
      )}
      <div
        style={{
          color: theme.text.primary,
          ...theme.fontConfig.regular,
          fontSize: 12,
        }}
      >
        {listItem.value}
      </div>
    </div>
  );
};
