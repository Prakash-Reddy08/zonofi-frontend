import React, { ReactNode, useContext } from "react";
import { ThemeContext, colors, tableHeadersMap } from '@zonofi/shared';
import { TouchableOpacity } from "react-native";
import { SVGS } from 'libs/commerce/design-system/src/lib/assets';


interface TableHeaderProps {
  key: any;
  sortData: any;
}

export function TableCustomHeader({ key, sortData }: TableHeaderProps): JSX.Element {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const headerKey: string = key;
  return (
    <div
      style={{
        height: 45,
        borderBottomWidth: 2,
        borderBottomColor: '#292933',
        width: '6rem',
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center'
      }}
    >
      <span
        style={{
          fontWeight: 500,
          fontSize: 14,
          color: colors.manatee.color,
          fontFamily: theme.fontConfig.bold.fontFamily,
          // textAlign: 'left',
          paddingLeft: '25px',
        }}
      >
        {tableHeadersMap[headerKey]}      
      </span>
      {
          sortData[headerKey] ?    <TouchableOpacity>
                     <img
                        alt=""
                        src={SVGS.SortIcon}
                        style={{ marginLeft: 5 }}
                        onClick={() => {
                          sortData[key]();
                        }}
                      />
                    </TouchableOpacity> : <></>
          
        }
    </div>
  );
}

export default TableCustomHeader;