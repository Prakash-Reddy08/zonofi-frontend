import React, { forwardRef, useState } from 'react';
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
  focusedIndex: number,
  setFocusedIndex: (value: React.SetStateAction<number>) => void
  handleMouseEnter: (index: number) => void
  handleMouseLeave: () => void
}

export const ThreadsSpotlightSearchDropdown = forwardRef<HTMLDivElement, SpotlightSearchDropdownProps>(({
  data,
  focusedIndex,
  setFocusedIndex,
  handleMouseEnter,
  handleMouseLeave
}, ref) => {

  // const [focusedIndex, setFocusedIndex] = useState<number>(-1);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key == "ArrowDown" && focusedIndex < data.length - 1) {
      setFocusedIndex(focusedIndex + 1);
    } else if (event.key == "ArrowUp" && focusedIndex > 0) {
      setFocusedIndex(focusedIndex - 1);
    } else if (event.key == "Escape") {
      setFocusedIndex(-1);
    }
  }

  // const handleFocusItem = (index: number) => {
  //   setFocusedIndex(index);
  // }

  return (
    <div
      ref = {ref}
      className="threads-spotlight-search-dropdown"
      onKeyDown={handleKeyDown}
      onClick={(e)=>e.stopPropagation()}
      tabIndex={0}
    >
      <div className="threads-spotlight-search-dropdown-header">
        <span className='comms-font-size-regular primary-font-regular'>Threads</span>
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
      <div

      >
        <div className='threads-spotlight-search-dropdown-item-container'>
          {data.map((item, index) => (
            <ThreadsSpotlightSearchDropdownItem
              index={index}
              // onFocusItem={handleFocusItem}
              isFocusedItem={focusedIndex == index}
              item={item}
            handleMouseEnter={()=>handleMouseEnter(index)}
            handleMouseLeave={handleMouseLeave}
            />
          ))}
          
        </div>
        <div className="threads-spotlight-search-dropdown-header">
          <span className='comms-font-size-regular primary-font-regular'>Active Threads</span>
        </div>
        
      </div>
    </div>
  );
});

