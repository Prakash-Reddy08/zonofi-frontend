import * as React from 'react';
import { ThreadSearchItem, ThreadSearchItemProps } from './thread-search-item';
import { ThemeContext } from '@zonofi/shared';
import './styles.scss';

interface ThreadSearchViewProps {
  searchViewObj: { title: string; Items: ThreadSearchItemProps[] }[];
}

export const ThreadSearchView = (props: ThreadSearchViewProps) => {
  const { theme } = React.useContext(ThemeContext);
  const ItemFun = (items: ThreadSearchItemProps[]) => {
    return items?.map((item) => {
      return <ThreadSearchItem {...item} />;
    });
  };
  return (
    <div className="view-main-container">
      {props?.searchViewObj?.map((viewObj, index) => (
        <>
          <span
            className="position-event-none"
            style={{
              ...theme.fontConfig.regular,
              fontSize: '12px',
              color: '#8590A2',
              paddingLeft: '16px',
              paddingTop: '8px',
            }}
          >
            {viewObj?.title}
          </span>
          {ItemFun(viewObj?.Items)}
          {index !== props?.searchViewObj?.length && (
            <div style={{ border: '1px solid#F1F2F4' }} />
          )}
        </>
      ))}

      <div className="position-event-none last-section">
        <div className="keyboard-hint-rect ">
          <span
            className="keyboard-hint-text"
            style={{
              ...theme.fontConfig.regular,
            }}
          >
            Crtl+F
          </span>
        </div>
        <span
          className="keyboard-hint-text"
          style={{
            ...theme.fontConfig.regular,
          }}
        >
          to search •
        </span>
        <div className="keyboard-hint-rect">
          <span
            className="keyboard-hint-text"
            style={{
              ...theme.fontConfig.regular,
            }}
          >
            Esc
          </span>
        </div>
        <span
          className="keyboard-hint-text"
          style={{
            ...theme.fontConfig.regular,
          }}
        >
          to close search
        </span>
      </div>
    </div>
  );
};
