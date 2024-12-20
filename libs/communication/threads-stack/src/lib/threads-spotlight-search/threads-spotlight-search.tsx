import React, { useEffect, useState, useRef } from "react";
import './threads-spotlight-search-style.scss';
import { COMMS_SVGS } from "@zonofi/communication-chats-stack";

export const ThreadsSpotlightSearch: React.FunctionComponent = ({}) => {
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [isDropdownVisible, setIsDropdownVisible] = useState(false);
    const searchRef = useRef<HTMLDivElement | null>(null);
    const inputRef = useRef<HTMLInputElement | null>(null);

    const openSearch = () => setIsSearchOpen(true);
    const closeSearch = () => setIsSearchOpen(false);

    const data = [
        { name: 'John Doe', role: 'Engineer' },
        { name: 'Jane Smith', role: 'Manager' },
        { name: 'Jack Black', role: 'Designer' },
        { name: 'Sara White', role: 'Product Owner' },
    ];

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                closeSearch();
            }
        };
        window.addEventListener('keydown', handleKeyDown);

        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setIsDropdownVisible(false);
            }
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

    const getSearchBarPosition = () => {
        if (searchRef.current) {
            const rect = searchRef.current.getBoundingClientRect();
            return {
                top: rect.bottom + window.scrollY,
                left: rect.left + window.scrollX,
                width: rect.width,
            };
        }
        return { top: 0, left: 0, width: 0 };
    };

    const { top, left, width } = getSearchBarPosition();

    return (
        <>
            <div>
                <span
                    className="threads-filter-clear"
                    onClick={() => openSearch()}
                    style={{
                        paddingTop: '8px'
                    }}
                >
                    <COMMS_SVGS.Search className="thread-search-icon" />
                </span>
            </div>

            {isSearchOpen && (
                <div
                    className="threads-spotlight-search-bar"
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        backgroundColor: 'rgba(0, 0, 0, 0.7)',
                        backdropFilter: 'blur(5px)', 
                        WebkitBackdropFilter: 'blur(5px)',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'start',
                        paddingTop: '10vh',
                        zIndex: 1000,
                    }}
                    onClick={closeSearch}
                >
                    <div
                        ref={searchRef}
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            backgroundColor: 'white',
                            borderRadius: isDropdownVisible ? '8px 8px 0 0' : '8px',
                            padding: '10px',
                            minWidth: '500px',
                            boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.25)',
                            textAlign: 'center',
                            display: 'flex',
                            flexDirection: 'row',
                            alignItems: 'center',
                        }}
                    >
                        <COMMS_SVGS.Search className="thread-search-icon" style={{marginLeft: '10px'}}/>
                        <input
                            ref={inputRef}
                            type="text"
                            placeholder="Search Customer"
                            onFocus={handleFocus}
                            onChange={handleInputChange}
                            style={{
                                width: '600px',
                                padding: '0px 10px',
                                fontSize: '20px',
                                border: 'None',
                            }}
                        />
                        <p style={{ marginTop: '10px', fontSize: '12px', color: '#888', backgroundColor: '#e0dedec5', width: '80px' }}>
                            <kbd>Esc</kbd> to Close
                        </p>

                        {isDropdownVisible && (
                            <ul style={{
                                position: 'absolute',
                                top: top,
                                left: left,
                                width: width,
                                padding: '0',
                                marginTop: '0', // Adjust to avoid a gap
                                listStyleType: 'none',
                                maxHeight: '200px',
                                overflowY: 'auto',
                                border: '1px solid #ddd',
                                borderRadius: '0 0 8px 8px',
                                backgroundColor: '#fff',
                                boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)',
                                zIndex: 1000,
                            }}>
                                {data.map((item, index) => (
                                    <li
                                        key={index}
                                        style={{
                                            padding: '8px',
                                            borderBottom: '1px solid #ddd',
                                            cursor: 'pointer',
                                            backgroundColor: '#fff',
                                        }}
                                    >
                                        <strong>{item.name}</strong> - {item.role}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            )}
        </>
    );
};

export default ThreadsSpotlightSearch;
