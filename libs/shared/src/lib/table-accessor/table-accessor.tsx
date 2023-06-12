import React, { useContext } from "react";
import Popup from "reactjs-popup";
import { ThemeContext } from "../contexts/ThemeContext";
/* eslint-disable-next-line */

export interface TableAccessorProps {}

export function TableAccessor(props: TableAccessorProps) {
  const currentTheme = useContext(ThemeContext);
  //@ts-ignore
  const  { theme } = currentTheme;
  //@ts-ignore
  const  { key, data } = props;
  let value = data && data[key];
  console.log(data, key , props, 'row render debug')
  if(typeof value === 'number'){
    value = value.toString()
    console.log(value, key , data, 'number debug' )
  }
  if(typeof value === 'string')
  {return (
    <div
            style={{
              width: '10%',
              minWidth: 100,
              display: 'flex',
              alignItems: 'center',
              marginLeft: -2,
            }}
          >
            {value.length < 13 ? (
              <span
                style={{
                  // fontFamily: theme.fontConfig.regular.fontFamily,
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
                      // fontFamily: theme.fontConfig.regular.fontFamily,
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
                    {value}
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
                      // fontFamily: theme.fontConfig.regular.fontFamily,
                      color: theme.text.primary,
                    }}
                  >
                    {value}
                  </span>
                </div>
              </Popup>
            )}
          </div>
  );}
  return (<div>-</div>)
}

export default TableAccessor;
