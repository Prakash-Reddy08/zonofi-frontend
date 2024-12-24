import React, { useEffect, useState, useRef } from "react";
import './threads-spotlight-search-style.scss';
import { COMMS_SVGS } from "@zonofi/communication-chats-stack";
import { ThreadsSpotlightSearchDropdown } from "./component/threads-spotlight-search-dropdown";
import IconButton from "@mui/material/IconButton";

export const ThreadsSpotlightSearch: React.FunctionComponent = ({ }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const searchRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);

  const openSearch = () => setIsSearchOpen(true);
  const closeSearch = () => setIsSearchOpen(false);

  const customerData = [
    {
      organization: "Mahalakshmi PVT LTD",
      mobile: "+91 6453627272",
      customer: "Murari Chaudari",
      state: "Uttar Pradesh",
      pincode: "110001"
    },
    {
      organization: "Mahalakshmi PVT LTD",
      mobile: "+91 6453627272",
      customer: "Murari Chaudari",
      state: "Uttar Pradesh",
      pincode: "110001"
    },
    {
      organization: "Mahalakshmi PVT LTD",
      mobile: "+91 6453627272",
      customer: "Murari Chaudari",
      state: "Uttar Pradesh",
      pincode: "110001"
    },
    {
      organization: "Mahalakshmi PVT LTD",
      mobile: "+91 6453627272",
      customer: "Murari Chaudari",
      state: "Uttar Pradesh",
      pincode: "110001"
    },
  ]

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (isDropdownVisible) {
          setIsDropdownVisible(false);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    const handleClickOutside = (event: MouseEvent) => {
      if ((searchRef.current && !searchRef.current.contains(event.target as Node)) && 
          (dropdownRef.current && !dropdownRef.current.contains(event.target as Node))
      ) {
        console.log(searchRef.current);
        setIsDropdownVisible(false);
      }
      console.log(searchRef.current);
    };
    window.addEventListener('click', handleClickOutside);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('click', handleClickOutside);
    };
  }, []);

  const handleFocus = () => {
    setIsDropdownVisible(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key == "ArrowDown") {
      if (focusedIndex < customerData.length - 1) {
        setFocusedIndex(focusedIndex + 1);
      }
      else {
        setFocusedIndex(0);
      }
    } else if (event.key == "ArrowUp") {
      if (focusedIndex > 0) {
        setFocusedIndex(focusedIndex - 1);
      }
      else {
        setFocusedIndex(customerData.length - 1);
      }
    } else if (event.key == "Escape") {
      setFocusedIndex(-1);
    }
  }

  const handleMouseEnter = (index: number) => {
    setFocusedIndex(index);
  };

  const handleMouseLeave = () => {
    setFocusedIndex(-1);
  };

  return (
    <>
      <div className="tooltip-container">
        <button
          onClick={openSearch}
          className="threads-spotlight-search-icon-btn"
        >
          <COMMS_SVGS.Search 
            className="threads-spotlight-search-icon-btn-svg"
          />
        </button>
        <span className="tooltip-text comms-font-size-medium primary-font-regular">Spotlight search</span>
      </div>
      

      {isSearchOpen && (
        <div
          className="threads-spotlight-search-display"
          onClick={closeSearch}
        >
          <div
            ref={searchRef}
            onClick={(e) => e.stopPropagation()}
            className={`threads-spotlight-search-bar ${isDropdownVisible ? "dropdown-visible" : ""}`}
            onKeyDown={handleKeyDown}
          >
            <COMMS_SVGS.Search className="thread-search-icon" style={{ marginLeft: '10px' }} />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search Customer"
              onFocus={handleFocus}
              onChange={handleInputChange}
              style={{
                flex: '1',
                fontSize: '20px',
                border: 'none',
                height: '28px'
              }}
            />
            <div
              className="threads-spotlight-search-keyboard-shortcut"
            >
              <span className='comms-font-size-small primary-font-regular'><strong>Esc</strong> to Close</span>
            </div>
          </div>
          {isDropdownVisible && (
            <ThreadsSpotlightSearchDropdown
              ref = {dropdownRef}
              data={customerData}
              focusedIndex={focusedIndex}
              setFocusedIndex={setFocusedIndex}
              handleMouseEnter = {handleMouseEnter}
              handleMouseLeave = {handleMouseLeave}
            />
          )}
        </div>
      )}
    </>
  );
};

export default ThreadsSpotlightSearch;
