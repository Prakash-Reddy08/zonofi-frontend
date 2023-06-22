import { ColumnConfig, ColumnKey } from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/commerce-design-system';
import { ThemeContext, colors } from '@zonofi/shared';
import React, { useContext } from 'react';

export const tableHeader = (headerConfig: ColumnConfig, handleSort: (headerText: string) => void) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  if (headerConfig.isAdditional) {
    return null;
  }

  const headerText = headerConfig.name;
  const paddingLeft = headerText === 'PO Number' ? 10 : 0;
  const isSortable = !!headerConfig.sortField;

  const standardHeaderStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'row',
  };

  const standardHeaderTextStyle: React.CSSProperties = {
    fontSize: 14,
    color: colors.manatee.color,
    fontFamily: theme.fontConfig.bold.fontFamily,
  };

  return (
    <div style={{ ...standardHeaderStyle, paddingLeft }}>
      <p style={standardHeaderTextStyle}>
        {headerText}
        {isSortable && (
          <img
            alt=""
            src={SVGS.SortIcon}
            style={{ marginLeft: 10 }}
            onClick={()=>handleSort(headerText)}
          />
        )}
      </p>
    </div>
  );
};
