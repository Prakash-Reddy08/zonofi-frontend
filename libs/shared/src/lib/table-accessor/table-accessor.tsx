import React, { useContext } from 'react';
import Popup from 'reactjs-popup';
import { ThemeContext } from '../contexts/ThemeContext';
// import { OrderStatusTags } from '@zonofi/commerce-masters-stack';
/* eslint-disable-next-line */

export interface TableAccessorProps {}

export function TableAccessor(props: TableAccessorProps) {
  //@ts-ignore
  const renderAccessor = (key, rowData, columnData) => {
    const { type, width, handleNavigate } = columnData;
    const value = rowData[key];

    switch (type) {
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
            {value}
            {/* <OrderStatusTags orderStatus={value} inList={true} /> */}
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
