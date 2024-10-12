import React, { useContext, useState } from 'react';
import './accordian.scss';
import { ThemeContext } from '@zonofi/shared';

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
        <span
          style={theme.fontConfig.semiBold}
          className="comms-font-size-regular"
        >
          {title}
        </span>
        <img />
      </div>
      {showAccordian && (
        <div className="threads-filter-accordian-list">{body}</div>
      )}
    </div>
  );
};
