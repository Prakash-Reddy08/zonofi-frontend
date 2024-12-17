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
  const [showAccordian, setShowAccordian] = useState(false);
  return (
    <div className="threads-filter-accordian">
      <div
        className="threads-filter-accordian-header"
        onClick={() => setShowAccordian(!showAccordian)}
      >
        {showAccordian ? (
          <img
            src={COMMS_SVGS?.AccordionDownImage}
            alt="arrowImage"
            style={{ marginRight: 4 }}
          />
        ) : (
          <img
            src={COMMS_SVGS?.AccordionImage}
            alt="downArrow"
            style={{ marginRight: 4 }}
          />
        )}
        {/* <COMMS_SVGS.GreyArrowRight
          className={`threads-filter-accordian-arrow ${
            showAccordian ? ' threads-filter-accordian-arrow-show' : ''
          }`}
        /> */}
        <span
          style={theme.fontConfig.semiBold}
          className="comms-font-size-regular"
        >
          {title}
        </span>
      </div>
      {showAccordian && (
        <div className="threads-filter-accordian-list">{body}</div>
      )}
      {showAccordian && (
        <Divider
          style={{
            width: '100%',
          }}
        />
      )}
    </div>
  );
};
