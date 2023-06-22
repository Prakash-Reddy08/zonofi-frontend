/* eslint-disable react/jsx-no-useless-fragment */
import React, { useContext } from 'react';
import Popup from 'reactjs-popup';
import { ThemeContext, colors, Avatar, titleTruncate } from '@zonofi/shared';
import OrderStatusTags from '../order-status-tags/order-status-tags';
import { CustomPopUp, SVGS } from '@zonofi/commerce-design-system';
import moment from 'moment';
import Icon from 'react-native-easy-icon';
import { View, Text } from 'react-native';
import { CustomerGroups } from '@zonofi/seller-rtk-store';

export interface TableAccessorProps {}

export function TableAccessor(props: TableAccessorProps) {
  //@ts-ignore
  const renderAccessor = (key, rowData, currentColumnData) => {
    const { type, width, handleNavigate, render } = currentColumnData;
    const value = rowData[key];
    console.log(value, rowData, key, 'value rowdata key');

    const getStatus = (status: string) => {
      switch (status) {
        case 'P':
          return 'Invited';
        case 'N':
          return 'Not Invited';
        case 'A':
          return 'Accepted';
        default:
          return '';
      }
    };

    const renderContext = (color: string, status: string, icon: any[]) => (
      <div style={{ flexDirection: 'row', alignItems: 'center' }}>
        <span
          style={{
            fontSize: 12,
            fontFamily: theme.fontConfig.regular.fontFamily,
            color: color,
            marginRight: 5,
          }}
        >
          {status}
        </span>
        {icon?.length > 0 && (
          <Icon type={icon[0]} name={icon[1]} size={10} color={color} />
        )}
      </div>
    );
    const renderStatus = (value: string) => {
      const status = getStatus(value);
      switch (value) {
        case 'P':
          return renderContext('#F39C26', status, ['entypo', 'back-in-time']);
        case 'N':
          return renderContext(theme.text.primary, status, []);
        case 'A':
          return renderContext('#4F9E52', status, ['antdesign', 'checkcircle']);
        default:
          return '';
      }
    };

    const getStatusTag = (isActive: boolean) => {
      const color = isActive ? '#00C17F' : '#C93532';
      const iconName = isActive ? 'unlock' : 'lock';
      const text = isActive ? 'UNLOCKED' : 'LOCKED';
      return (
        <View
          style={{
            width: 75,
            height: 18,
            backgroundColor: isActive ? '#64E6BA1A' : '#E85B491A',
            borderRadius: 2,
            flexDirection: 'row',
            justifyContent: 'space-around',
            alignItems: 'center',
          }}
        >
          <Icon type={'evilicon'} name={iconName} size={14} color={color} />
          <Text style={{ fontSize: 10, opacity: 10, color }}>{text}</Text>
        </View>
      );
    };

    const renderGroups = (customerGroups: CustomerGroups[]) => {
      if (customerGroups.length) {
        return (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '15px 10px',
              flexDirection: 'row',
              width: '100%',
              flex: 'wrap',
            }}
          >
            {customerGroups?.map((group: CustomerGroups, index: number) => {
              const colors = ['#6C46A8', '#86D1FA', '#64E6BA', '#FD6159'];
              return (
                <div
                  key={index}
                  style={{
                    height: 20,
                    borderRadius: 4,
                    border: `1px solid ${colors[index]}`,
                    padding: 4,
                    backgroundColor: theme.table.tag,
                    paddingTop: 4,
                    marginRight: 6,
                    marginTop: 4,
                  }}
                >
                  <span
                    style={{
                      color: theme.text.primary,
                      fontSize: 10,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      textAlign: 'center',
                    }}
                  >
                    {group?.name}
                  </span>
                </div>
              );
            })}
          </div>
        );
      } else {
        return (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '15px 10px',
              flexDirection: 'row',
              flexWrap: 'wrap',
              width: '100%',
            }}
          >
            <span
              style={{
                color: theme.text.primary,
                fontSize: 10,
                textAlign: 'center',
              }}
            >
              -
            </span>
          </div>
        );
      }
    };

    switch (type) {
      case 'entityName':
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              // width: '12rem',
              alignItems: 'center',
              paddingBottom: 5,
              paddingTop: 5,
              marginLeft: '10px',
            }}
          >
            <span style={{ textDecoration: 'none', marginRight: 12 }}>
              <Avatar
                title={value.companyName}
                cfa={true}
                profileUrl={value.profilePic}
                size={32}
              />
            </span>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                // width: '12rem',
                maxWidth: '85%',
              }}
            >
              <span
                style={{
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  fontSize: 16,
                  color: theme.text.primary,
                  width: '12rem',
                  overflow: 'hidden',
                  whiteSpace: 'nowrap',
                  textOverflow: 'ellipsis',
                }}
              >
                {titleTruncate(value.companyName ?? '-', 12)}
              </span>
              {['P', 'N', 'A'].includes(rowData?.status) && (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginTop: 4,
                  }}
                >
                  {renderStatus(rowData.status)}
                </div>
              )}
            </div>
          </div>
        );
      case 'groups':
        return (
          <div
            style={{
              // width: '6rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: 34,
            }}
          >
            <span
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                fontWeight: 500,
                color: theme.text.primary,
                textAlign: 'center',
              }}
            >
              {value ? renderGroups(value) : ''}
            </span>
          </div>
        );
      case 'action':
        return <>{render}</>;
      case 'defaultFlexStart':
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'start',
              // width: `${width}vw`,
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
              // width: `${width}vw`,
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
      case 'customerStatus':
        return (
          <div
            style={{
              width: '6rem',
              display: 'flex',
              alignItems: 'center',
              // minWidth: 100,
              justifyContent: 'center',
              marginLeft: 30,
            }}
          >
            <span
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                fontWeight: 500,
                color: theme.text.primary,
                textAlign: 'center',
              }}
            >
              {getStatusTag(rowData?.isActive === 1 ? true : false)}
            </span>
          </div>
        );
      case 'defaultWithPopUp':
        return (
          <div
            style={{
              // width: '8rem',
              display: 'flex',
              alignItems: 'center',
              marginLeft: 16,
            }}
          >
            {value?.length < 13 ? (
              <span
                style={{
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  fontSize: 14,
                  fontWeight: 500,
                  color: theme.text.primary,
                }}
              >
                {value && value.length > 0 ? value : '-'}
              </span>
            ) : (
              <Popup
                trigger={
                  <span
                    style={{
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      fontSize: 14,
                      fontWeight: 500,
                      color: theme.text.primary,
                      textAlign: 'center',
                      width: '10rem',
                      flexWrap: 'wrap',
                      maxWidth: '70%',
                      overflow: 'hidden',
                      whiteSpace: 'nowrap',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {value ?? '-'}
                  </span>
                }
                on={'hover'}
                closeOnDocumentClick
              >
                <div
                  style={{
                    backgroundColor: '#21222b',
                    borderRadius: 5,
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '100%',
                    padding: 5,
                  }}
                >
                  <span
                    style={{
                      fontSize: 12,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      color: theme.text.primary,
                    }}
                  >
                    {value}
                  </span>
                </div>
              </Popup>
            )}
          </div>
        );
      case 'status':
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              // width: `${width}vw`,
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
              // width: `${width}vw`,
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
              // width: `${width}vw`,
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
              // width: `${width}vw`,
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
              justifyContent: 'center',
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
              {value ?? '-'}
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
