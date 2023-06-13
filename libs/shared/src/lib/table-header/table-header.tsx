import React, { ReactNode, useContext } from 'react';
import { ThemeContext, colors, tableHeadersMap } from '@zonofi/shared';
import { TouchableOpacity } from 'react-native';
// import { SVGS } from 'libs/commerce/design-system/src/lib/assets';

interface TableHeaderProps {
  key: any;
  columnData: any;
}

export function TableCustomHeader({
  key,
  columnData,
}: TableHeaderProps): JSX.Element {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const headerKey: string = key;
  const { isNumberList, isSortBy, name, width } = columnData;
  const justifyContent = isNumberList ? 'end' : 'flex-start';
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: justifyContent,
        width: width,
        // paddingLeft,
      }}
    >
      <p
        style={{
          fontSize: 14,
          color: colors.manatee.color,
          fontFamily: theme.fontConfig.bold.fontFamily,
        }}
      >
        {isSortBy ? (
          <>
            {name}
            <img
            //  src={SVGS.SortIcon}
              style={{ marginLeft: 10 }} />
          </>
        ) : (
          <>{name}</>
        )}
      </p>
    </div>
  );
}

export default TableCustomHeader;
