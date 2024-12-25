import React, { useCallback, useEffect, useRef, useState } from 'react';
import '../threads-spotlight-search-style.scss'
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { Avatar } from '../../avatar/avatar';

interface ThreadsSpotlightSearchDropdownItemProps {
  index: number,
  isFocusedItem: boolean,
  item: {
    organization: string,
    mobile: string,
    customer: string,
    state: string,
    pincode: string
  },
  handleMouseEnter: (index: number) => void
  handleMouseLeave: () => void
}

export const ThreadsSpotlightSearchDropdownItem: React.FC<ThreadsSpotlightSearchDropdownItemProps> = ({
  index,
  isFocusedItem,
  item,
  handleMouseEnter,
  handleMouseLeave
}) => {

  useEffect(()=>{
    if (!isFocusedItem) setFocusedIndex(0);
  },[isFocusedItem])

  const [focusedIndex, setFocusedIndex] = useState<number>(0);

  const handleMousehoverBtn = useCallback((index: number)=>{
    setFocusedIndex(index);
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const btnCount = 3;
    if (event.shiftKey && event.key === "Tab"){
      event.preventDefault();
      setFocusedIndex((focusedIndex-1+btnCount)%btnCount);
    } else if (event.key === "Tab"){
      event.preventDefault();
      setFocusedIndex((focusedIndex+1)%btnCount);
    } else if (event.key === "Escape") {
      setFocusedIndex(0);
    }

  }

  return (
    <div
      className={`threads-spotlight-search-dropdown-item ${isFocusedItem ? "focused" : ""}`}
      onMouseEnter={() => handleMouseEnter(index)}
      onMouseLeave={handleMouseLeave}
      onKeyDown={handleKeyDown}
    >
      <div className='threads-spotlight-search-dropdown-item-details'>
        <div className='threads-spotlight-search-dropdown-item-with-avatar'>
          <Avatar
            title={item.organization}
          />
          <div className='threads-spotlight-search-dropdown-item-details-data'>
            <span className='primary-font-semibold comms-font-size-sub-heading'>{item.organization}</span>
            <span className='primary-font-regular comms-font-size-regular' style={{ color: '#8C8C8C' }}>{item.mobile}・{item.customer}・{item.state} - {item.pincode}</span>
          </div>
        </div>

        {isFocusedItem && (
          <div 
            className='threads-spotlight-search-dropdown-item-details-buttons'
          >
            {["Create Order", "Send Invoice", "Send Payment Request"].map((label, btnIndex)=>(
              <div 
                key={`${btnIndex}-${label}`}
                className={`threads-spotlight-search-dropdown-item-details-btn ${focusedIndex==btnIndex?"focused":""}`}
              >
                <button
                  onMouseEnter={()=>handleMousehoverBtn(btnIndex)}
                >
                  <strong>{label}</strong>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      {isFocusedItem && <COMMS_SVGS.Menu />}

    </div>
  )
}