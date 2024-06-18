import React from 'react';
import './list-message.scss';
import { ThemeContext } from '@zonofi/shared';
import _ from 'lodash';

export interface DataKeys {
  keyName: string;
  isTitle?: boolean;
  format?: (val: string) => string;
}

interface ListMessageWrapperProps<T> {
  headerText: string;
  note?: string;
  data: T[];
  dataKeys: DataKeys[];
  title: string;
  extra?: JSX.Element;
  onItemClick?: (id: string) => void;
  isOwn?: boolean;
}

export const ListMessageWrapper = <T,>({
  headerText,
  note,
  data,
  dataKeys,
  title,
  extra,
  onItemClick,
  isOwn = false,
}: ListMessageWrapperProps<T>) => {
  const { theme } = React.useContext(ThemeContext);

  const displayData = Object.fromEntries(
    data.map((item) => [
      item?.['id'] as string,
      dataKeys
        .map(({ keyName, format, isTitle }) => {
          const value = item?.[keyName] as string;
          return format
            ? { value: format(value), isTitle }
            : { value, isTitle };
        })
        .filter((x) => !_.isEmpty(x.value)),
    ])
  );

  return (
    <div className="list-message">
      <div className="header">
        <div style={theme.fontConfig.bold} className="comms-font-size-regular">
          {headerText}
        </div>
      </div>
      <div className={`content ${isOwn ? 'content__isOwn' : ''}`}>
        <div
          className="title comms-font-size-regular"
          style={theme.fontConfig.bold}
        >
          {title}
        </div>
        <ol>
          {Object.entries(displayData).map(([id, item], index) => (
            <li
              className="comms-font-size-regular"
              style={{ ...theme.fontConfig.regular }}
              key={index}
            >
              {`${index + 1}. `}
              {item.map(({ value, isTitle }, i) => (
                <>
                  {isTitle ? (
                    <span
                      className="title comms-font-size-regular"
                      style={theme.fontConfig.semiBold}
                      onClick={() => onItemClick && onItemClick(id)}
                      key={i}
                    >
                      {value}
                    </span>
                  ) : (
                    <span className="comms-font-size-regular" key={i}>
                      {value}
                    </span>
                  )}
                  {i !== item.length - 1 && '  |  '}
                </>
              ))}
            </li>
          ))}
        </ol>
        {note?.length !== 0 && (
          <div
            className="title  comms-font-size-regular"
            style={theme.fontConfig.bold}
          >
            {note}
          </div>
        )}
        {extra}
      </div>
    </div>
  );
};
