import React, { useContext } from 'react';
import Popup from 'reactjs-popup';
import { ThemeContext, colors } from '@zonofi/shared';
import OrderStatusTags from '../order-status-tags/order-status-tags';
import { CustomPopUp, SVGS } from '@zonofi/commerce-design-system';
import moment from 'moment';
/* eslint-disable-next-line */

export interface TableAccessorProps {}

export function TableAccessor(props: TableAccessorProps) {
  //@ts-ignore
  const renderAccessor = (key, rowData, currentColumnData) => {
    const { type, width, handleNavigate, render } = currentColumnData;
    const value = rowData[key];

    switch (type) {
      case 'action':
        return (
          // eslint-disable-next-line react/jsx-no-useless-fragment
          <>{render}</>
        );
      // case 'number':
      //   return (
      //     <div
      //       style={{
      //         display: 'flex',
      //         flexDirection: 'row',
      //         justifyContent: 'end',
      //         width: `${width}px`,
      //       }}
      //     >
      //       <p
      //         style={{
      //           fontSize: 16,
      //           color: theme.text.primary,
      //           fontFamily: theme.fontConfig.regular.fontFamily,
      //         }}
      //       >
      //         {value}
      //       </p>
      //     </div>
      //   );
      case 'defaultFlexStart':
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'start',
              width: `${width}vw`,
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
      case 'defaultFlexEnd':
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'end',
              width: `${width}vw`,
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
              width: `${width}vw`,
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
              width: `${width}vw`,
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {moment(value).format('DD/MM/YYYY')}
            </p>
          </div>
        );

      case 'entityNavigate':
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: `${width}vw`,
              paddingLeft: 10,
              cursor: 'pointer'
            }}
            onClick={() => {
              handleNavigate(value?.id);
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
              {value?.id}
              {value?.isSpecial && <img src={SVGS.Special} />}
            </p>
          </div>
        );
      case 'entityNumber':
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: `${width}vw`,
            }}
          >
            {Array.isArray(value) &&
              value?.map((x, index) =>
                index < 1 ? (
                  <p
                    style={{
                      fontSize: 16,
                      color: theme.text.primary,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                    }}
                  >
                    {x?.poNumber}
                  </p>
                ) : (
                  <CustomPopUp
                    icon={<>{value?.length - 1}</>}
                    event={'click'}
                    arrow={true}
                    color={'#9399B0'}
                    arrowColor={'#9399B0'}
                    content={
                      <span
                        style={{
                          color: colors.white.color,
                          fontSize: 16,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                        }}
                      >
                        {value?.map((x, index) =>
                          index >= 1 ? <>{x?.poNumber}</> : <></>
                        )}
                      </span>
                    }
                    padding={'10px'}
                    border={{
                      borderRadius: 3,
                    }}
                  />
                )
              )}
          </div>
        );

      default:
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: `${width}vw`,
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
