import { ThemeContext } from '@zonofi/shared';
import { NestedDropdown } from 'mui-nested-menu';
import * as React from 'react';

export interface IPopupItemProps {
  name: string;
  icon: JSX.Element; // Assuming JSX.Element for the icon, you can adjust it based on your Icon component type
  onClick: (() => void) | null;
  onListItemMoveHover?: () => void;
  onListItemMoveLeave?: () => void;
  menuItemsData: Record<any, any>;
  sectionEnd?: boolean;
}
export default function PopupItem(props: IPopupItemProps) {
  const { theme } = React.useContext(ThemeContext);
  const {
    name,
    icon,
    onClick,
    onListItemMoveHover,
    onListItemMoveLeave,
    menuItemsData,
    sectionEnd,
  } = props;

  return (
    <>
      {name !== 'Move' && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            padding: 12,
            cursor: 'pointer',
            width: '150px',
          }}
          onClick={() => {
            onClick && onClick();
          }}
          className="rightClickPopupItem"
          onMouseEnter={() => onListItemMoveHover && onListItemMoveHover()}
          onMouseLeave={() => onListItemMoveLeave && onListItemMoveLeave()}
        >
          <div
            style={{
              marginRight: 8,
              alignItems: 'center',
              display: 'flex',
            }}
          >
            {' '}
            {icon}
          </div>
          <div
            style={{
              ...theme.fontConfig.regular,
              fontSize: 14,
              color: 'black',
            }}
          >
            {' '}
            {name}{' '}
          </div>
        </div>
      )}
      {name === 'Move' && (
        <NestedDropdown
          menuItemsData={menuItemsData}
          MenuProps={{
            elevation: 3,
            style: { width: '250px' },
          }}
          ButtonProps={{
            variant: 'text',
            endIcon: null,
            style: {
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              padding: 12,
            },
          }}
          onClick={() => console.log('Clicked')}
        />
      )}
    </>
  );
}
