import React, { useContext } from 'react';
import Popup from 'reactjs-popup';
import { ThemeContext } from '@zonofi/shared';
import OrderStatusTags from '../order-status-tags/order-status-tags';
/* eslint-disable-next-line */

export interface TableAccessorProps {}

export function TableAccessor(props: TableAccessorProps) {
  //@ts-ignore
  const renderAccessor = (key, rowData, columnData) => {
    const { type, width, handleNavigate, render } = columnData;
    const value = rowData[key];

    switch (type) {
      case 'action':
        return (
          <>
                    {render}
          </>
        )
      case 'number':
        return (
          <div
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      justifyContent: 'end',
                      width: width,
                    }}
                  >
                    <p
                      style={{
                        fontSize: 16,
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                      }}
                    >
                      {value}
                    </p>
                  </div>

        );
      case 'status':
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: width,
            }}
          >
           
            <OrderStatusTags orderStatus={value} inList={true} />
          </div>
        );
      case 'date':
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: width,
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {value}
            </p>
          </div>
        );
      case 'link':
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: width,
              // paddingLeft: 10,
            }}
            onClick={() => {
              handleNavigate(rowData?.id);
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.table.underline,
                fontFamily: theme.fontConfig.regular.fontFamily,
                textDecoration: 'underline',
              }}
            >
              {value}
            </p>
          </div>
        );

      default:
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: width,
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {value}
            </p>
          </div>
        );
    }
  };

  const currentTheme = useContext(ThemeContext);
  //@ts-ignore
  const { theme } = currentTheme;
  //@ts-ignore
  const { key, rowData, columnData } = props;

  return renderAccessor(key, rowData, columnData);
}

export default TableAccessor;
