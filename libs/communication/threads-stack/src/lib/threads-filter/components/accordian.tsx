import React, { useContext, useState } from 'react';
import './accordian.scss';
import { ThemeContext } from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { Divider } from 'react-native-paper';

interface ThreadFilterAccordianProps {
  title: string;
  body: any[];
}

export const ThreadFilterAccordian: React.FC<ThreadFilterAccordianProps> = ({
  title,
  body,
}) => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className="threads-filter-accordian">
      <div className="threads-filter-accordian-header">
        {/* <COMMS_SVGS.GreyArrowRight
          className={`threads-filter-accordian-arrow ${
            showAccordian ? ' threads-filter-accordian-arrow-show' : ''
          }`}
        /> */}
        <span
          style={{ ...theme.fontConfig.semiBold, fontWeight: 500 }}
          className="comms-font-size-regular"
        >
          {title}
        </span>
      </div>

      <div className="threads-filter-accordian-list">{body}</div>

      <Divider
        style={{
          width: '92%',
          backgroundColor: '#d9d9d9',
          margin: 'auto',
        }}
      />
    </div>
  );
};
