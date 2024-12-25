import React, { forwardRef, useEffect, useState } from 'react';
import '../threads-spotlight-search-style.scss';
import { ThreadsSpotlightSearchDropdownItem } from './threads-spotlight-search-dropdown-item';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';

interface SpotlightSearchDropdownProps {
  data: {
    organization: string,
    mobile: string,
    customer: string,
    state: string,
    pincode: string
  }[],
  activeData : {
    organization: string,
    mobile: string,
    customer: string,
    state: string,
    pincode: string
  }[],
  focusedIndex: number,
  setFocusedIndex: (value: React.SetStateAction<number>) => void
  handleMouseEnter: (index: number) => void
  handleMouseLeave: () => void
}

export const ThreadsSpotlightSearchDropdown = forwardRef<HTMLDivElement, SpotlightSearchDropdownProps>(({
  data,
  activeData,
  focusedIndex,
  setFocusedIndex,
  handleMouseEnter,
  handleMouseLeave
}) => {

  useEffect(()=>{
    console.log(focusedIndex);
  },[focusedIndex])

  const dataLen = data.length;
  const activeDataLen = activeData.length;
  const handleKeyDown = (event: React.KeyboardEvent) => {
    const totalLen = dataLen+activeDataLen;
    switch (event.key){
      case "ArrowDown":
        setFocusedIndex((prevIndex)=>(prevIndex<totalLen-1 ? prevIndex+1 : 0));
        break;
      case "ArrowUp":
        setFocusedIndex((prevIndex)=>(prevIndex>0 ? prevIndex-1 : totalLen - 1));
        break;
      case "Escape":
        setFocusedIndex(-1);
        break;
      default:
        break;
    }
  }

  return (
    <div
      className="threads-spotlight-search-dropdown"
      onKeyDown={handleKeyDown}
      onClick={(e)=>e.stopPropagation()}
      tabIndex={0}
    >
      <div className="threads-spotlight-search-dropdown-header">
        <span className='comms-font-size-regular primary-font-semibold'>Threads</span>
        <div className='threads-spotlight-search-dropdown-header-keyboard'>
          <div className="threads-spotlight-search-dropdown-header-keyboard-shortcut">
            <COMMS_SVGS.EnterKey />
            <span className='comms-font-size-regular primary-font-regular'>Enter to select</span>
          </div>
          <div className='threads-spotlight-search-dropdown-header-keyboard-shortcut'>
            <COMMS_SVGS.DownKey />
            <COMMS_SVGS.UpKey />
            <span className='comms-font-size-regular primary-font-regular'>Arrows to move</span>
          </div>
          <div className="threads-spotlight-search-dropdown-header-keyboard-shortcut">
            <COMMS_SVGS.TabKey />
            <span className='comms-font-size-regular primary-font-regular'>Tab to choose</span>
          </div>
        </div>
      </div>
      <div className='threads-spotlight-search-dropdown-item-container'>
        {data.map((item, index) => (
          <ThreadsSpotlightSearchDropdownItem
            key={index}
            index={index}
            isFocusedItem={focusedIndex === index}
            item={item}
            handleMouseEnter={()=>handleMouseEnter(index)}
            handleMouseLeave={handleMouseLeave}
          />
        ))}
      </div>
      <div className="threads-spotlight-search-dropdown-header">
        <span className='comms-font-size-regular primary-font-semibold'>Active Threads</span>
      </div>
      <div className='threads-spotlight-search-dropdown-item-container'>
        {activeData.map((item, index) => (
          <ThreadsSpotlightSearchDropdownItem
            key={dataLen+index}
            index={dataLen+index}
            isFocusedItem={focusedIndex === dataLen+index}
            item={item}
            handleMouseEnter={()=>handleMouseEnter(dataLen+index)}
            handleMouseLeave={handleMouseLeave}
          />
        ))}
      </div>
    </div>
  );
});

