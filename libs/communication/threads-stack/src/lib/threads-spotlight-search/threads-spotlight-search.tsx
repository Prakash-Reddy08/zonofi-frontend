import React, { useEffect, useState, useRef } from "react";
import './threads-spotlight-search-style.scss';
import { COMMS_SVGS } from "@zonofi/communication-chats-stack";
import { ThreadsSpotlightSearchDropdown } from "./component/threads-spotlight-search-dropdown";

export const ThreadsSpotlightSearch: React.FunctionComponent = ({ }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);

  const openSearch = () => setIsSearchOpen(true);
  const closeSearch = () => {
    setQuery("");
    setIsSearchOpen(false);
  };

  //static data 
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

  const activeData = [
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
        dropdownVisible ? setDropdownVisible(false) : closeSearch();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [dropdownVisible]);

  useEffect(()=>{
    const shouldShowDropdown = query.trim().length>0;
    if (dropdownVisible !== shouldShowDropdown){
      setDropdownVisible(query.trim().length>0);
    }
    
  },[query])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleNavigation = (key: string) => {
    const totalLen = customerData.length+activeData.length;
    switch (key){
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

  const handleKeyDown = (event: React.KeyboardEvent) => handleNavigation(event.key);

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
            onClick={(e) => e.stopPropagation()}
            className={`threads-spotlight-search-bar ${dropdownVisible ? "dropdown-visible" : ""}`}
            onKeyDown={handleKeyDown}
          >
            <COMMS_SVGS.Search className="thread-search-icon" />
            <input
              type="text"
              placeholder="Search Customer"
              value={query}
              onChange={handleInputChange}
              className="primary-font-semibold comms-font-size-sub-heading"
            />
            <div
              className="threads-spotlight-search-keyboard-shortcut"
            >
              <span className='comms-font-size-small primary-font-regular'><strong>Esc</strong> to Close</span>
            </div>
          </div>
          {dropdownVisible && (
            <ThreadsSpotlightSearchDropdown
              data={customerData}
              activeData={activeData}
              focusedIndex={focusedIndex}
              setFocusedIndex={setFocusedIndex}
              handleMouseEnter={handleMouseEnter}
              handleMouseLeave={handleMouseLeave}
            />
          )}
        </div>
      )}
    </>
  );
};

export default ThreadsSpotlightSearch;
