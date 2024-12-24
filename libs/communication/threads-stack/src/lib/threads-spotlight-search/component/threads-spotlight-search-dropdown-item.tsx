import React, { useEffect, useRef, useState } from 'react';
import '../threads-spotlight-search-style.scss'
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { Avatar } from '../../avatar/avatar';
import { env } from 'process';

interface ThreadsSpotlightSearchDropdownItemProps {
  index: number,
  // onFocusItem: (index: number) => void,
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
  // onFocusItem,
  item,
  handleMouseEnter,
  handleMouseLeave
}) => {

  useEffect(()=>{
    setFocusedIndex(0);
  },[isFocusedItem])

  const [focusedIndex, setFocusedIndex] = useState<number>(0);

  const handleMousehoverBtn = (index: number)=>{
    setFocusedIndex(index);
    console.log(`btn hover ${index}`)
  }

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.shiftKey && event.key=="Tab"){
      event.preventDefault();
      setFocusedIndex((focusedIndex-1+3)%3);
    } else if (event.key == "Tab"){
      event.preventDefault();
      setFocusedIndex((focusedIndex+1)%3);
    } else if (event.key == "Escape") {
      setFocusedIndex(0);
    }

    console.log(focusedIndex)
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
            <span className='primary-font-semibold'>{item.organization}</span>
            <span className='primary-font-regular comms-font-size-small' style={{ color: '#8C8C8C' }}>{item.mobile}・{item.customer}・{item.state} - {item.pincode}</span>
          </div>
        </div>

        {isFocusedItem && (
          <div 
            className='threads-spotlight-search-dropdown-item-details-buttons'
          >
              <div className={`threads-spotlight-search-dropdown-item-details-btn ${focusedIndex==0?"focused":""}`}>
                <button
                  onMouseEnter={()=>handleMousehoverBtn(0)}
                  
                >
                  <strong>Create Order</strong>
                </button>
              </div>
              <div className={`threads-spotlight-search-dropdown-item-details-btn ${focusedIndex==1?"focused":""}`}>
                <button
                  onMouseEnter={()=>handleMousehoverBtn(1)}
                  
                >
                  <strong>Send Invoice</strong>
                </button>
              </div>
              <div className={`threads-spotlight-search-dropdown-item-details-btn ${focusedIndex==2?"focused":""}`}>
                <button
                  onMouseEnter={()=>handleMousehoverBtn(2)}
                  
                >
                  <strong>Send Payment Request</strong>
                </button>
              </div>
          </div>
        )}
      </div>
      {isFocusedItem && <COMMS_SVGS.RightArrow />}

    </div>
  )
}