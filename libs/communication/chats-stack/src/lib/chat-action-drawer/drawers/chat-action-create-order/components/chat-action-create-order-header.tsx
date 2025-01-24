import { NewSwitchTabs, Theme, ThemeContext } from '@zonofi/shared';
import React from 'react';
import { COMMS_SVGS } from '../../../../assets';

export const ChatActionCreateOrderHeader: React.FC<any> = ({
  tabs,
  tab,
  setTab,
  isSearchBoxVisible,
  searchQuery,
  handleSearchInputChange,
  setIsSearchBoxVisible,
  toggleSearchBox,
  filteredResults,
  isMicrophonePopupVisible,
  closeMicrophonePopup,
  toggleMicrophonePopup,
  isDropdownVisible,
  dropdownRef,
  handleDropdownToggle,
  inputRef,
  onCloseDrawer,
}) => {
  const { theme } = React.useContext(ThemeContext);
  return (
    <div className="header">
      <div className="headerleft_section">
        <div className="title">
          <span className="head" style={theme.fontConfig.semiBold}>
            Create Order for
          </span>
        </div>
        <div className="switch-tab-button-container">
          <NewSwitchTabs
            tabs={tabs}
            selectedTab={tab}
            setSelectedTab={setTab}
            tabButtonStyle={{
              minWidth: 130,
              marginRight: 15,
              height: 40,
            }}
          />
        </div>
      </div>
      {tab === 2 && (
        <div
          className="create-order-action-btn"
          style={theme.fontConfig.regular}
        >
          <div className="search">
            {isSearchBoxVisible ? (
              <div className="search-box" style={theme.fontConfig.regular}>
                <InputField
                  value={searchQuery}
                  onChange={handleSearchInputChange}
                  theme={theme}
                  placeholder="Search with product name"
                  inputRef={inputRef}
                  onPressEnter={() => {
                    setIsSearchBoxVisible(false);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      setIsSearchBoxVisible(false);
                    }
                  }}
                />
                <span className="enter_search">
                  Enter to search
                  <COMMS_SVGS.SearchEnterKey />
                </span>
              </div>
            ) : (
              <span className="searchIcon">
                <COMMS_SVGS.Search
                  className="searchIcon__svg"
                  style={{
                    cursor: 'pointer',
                    width: '20px',
                    height: '20px',
                  }}
                  onClick={toggleSearchBox}
                />
              </span>
            )}
          </div>
          {searchQuery && (
            <div className="search-results">
              <p>
                {filteredResults.length} result(s) found for "{searchQuery}"
              </p>
              <ul>
                {filteredResults.map((item) => (
                  <li key={item.id} className="result-item">
                    <span>{item.title}</span>
                    {/* <span>₹{item.price}</span> */}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="microphone">
            {isMicrophonePopupVisible ? (
              <div className="microphone-popup">
                <div className="microphone-popup-content">
                  <div className="left">
                    <span style={theme.fontConfig.semiBold}>Speak Now</span>
                  </div>
                  <div className="middle">
                    <span className="speakerImg">
                      <COMMS_SVGS.MicrophoneIcon
                        style={{ width: '48px', height: '48px' }}
                      />
                    </span>
                    <span style={theme.fontConfig.semiBold}>Listening...</span>
                  </div>
                  <div className="right" onClick={closeMicrophonePopup}>
                    <COMMS_SVGS.CloseCross
                      style={{
                        cursor: 'pointer',
                        width: '16px',
                        height: '16px',
                      }}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <span className="microphoneIcon">
                <COMMS_SVGS.Microphone
                  style={{
                    cursor: 'pointer',
                    width: '24px',
                    height: '24px',
                  }}
                  onClick={toggleMicrophonePopup}
                />
              </span>
            )}
          </div>
          <div className="addimage">
            {/* <COMMS_SVGS.AddImage
                                style={{ cursor: 'pointer', width: '24px', height: '24px' }}
                            /> */}
            <div
              className={`addimage-container ${
                isDropdownVisible ? 'active' : ''
              }`}
              ref={dropdownRef}
            >
              <COMMS_SVGS.AddImage
                style={{
                  cursor: 'pointer',
                  width: '24px',
                  height: '24px',
                  backgroundColor: isDropdownVisible
                    ? '#EBF6FD'
                    : 'transparent',
                }}
                onClick={handleDropdownToggle}
              />
              {isDropdownVisible && (
                <div className="dropdown">
                  <div
                    className="dropdown-item"
                    onMouseOver={(e) =>
                      (e.currentTarget.style.backgroundColor = '#EBF6FD')
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.backgroundColor = 'transparent')
                    }
                    onClick={() => console.log('Upload Image Clicked')}
                  >
                    <COMMS_SVGS.ImageUploadIcon
                      style={{ marginRight: '8px' }}
                    />
                    Upload Image
                  </div>
                  <div
                    className="dropdown-item"
                    onMouseOver={(e) =>
                      (e.currentTarget.style.backgroundColor = '#EBF6FD')
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.backgroundColor = 'transparent')
                    }
                    onClick={() => console.log('Upload File Clicked')}
                  >
                    <COMMS_SVGS.ImageFileIcon style={{ marginRight: '8px' }} />
                    Upload File
                  </div>
                </div>
              )}
            </div>
          </div>
          {/* <div className="cart">
                            <COMMS_SVGS.Cart
                                style={{ cursor: 'pointer', width: '24px', height: '24px' }}
                            />
                            <span className="cart_count" style={theme.fontConfig.bold}>{cartItems.length}</span>
                        </div> */}
          <div className="keyboard">
            <COMMS_SVGS.Keyboard
              style={{ cursor: 'pointer', width: '24px', height: '24px' }}
            />
          </div>
          <div className="close">
            <COMMS_SVGS.CloseCross
              // color={colors.gray.primary}
              onClick={onCloseDrawer}
              style={{ cursor: 'pointer' }}
            />
          </div>
        </div>
      )}
      {tab !== 2 && (
        <div className="close">
          <COMMS_SVGS.CloseCross
            // color={colors.gray.primary}
            onClick={onCloseDrawer}
            style={{ cursor: 'pointer' }}
          />
        </div>
      )}
    </div>
  );
};

interface InputFieldProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  theme: Theme;
  placeholder?: string;
  inputRef?: React.RefObject<HTMLInputElement>;
  onKeyDown?: (e: React.KeyboardEvent) => void;
  onPressEnter?: () => void;
}

const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  theme,
  placeholder,
  inputRef,
  onKeyDown,
  onPressEnter,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        backgroundColor: '#FFFFFF',
        borderRadius: 4,
        borderWidth: 1,
        borderColor: '#DCDFE4',
        borderStyle: 'solid',
        alignItems: 'center',
        padding: '8px 12px',
        width: '100%',
      }}
    >
      <COMMS_SVGS.Search
        style={{ width: '20px', height: '20px', marginRight: '8px' }}
      />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        onKeyUp={(e) => {
          if (e.key === 'Enter') {
            onPressEnter && onPressEnter();
          }
        }}
        placeholder={placeholder}
        style={{
          border: 'none',
          width: '100%',
          background: 'inherit',
          ...theme.fontConfig.regular,
        }}
        className="comms-font-size-small"
      />
      {value && (
        <COMMS_SVGS.CloseCross
          style={{
            width: '12px',
            height: '12px',
            cursor: 'pointer',
            color: '#ffffff',
            background: '#8c8c8c',
            padding: '4px',
            borderRadius: '50px',
          }}
          onClick={() =>
            onChange({
              target: { value: '' },
            } as React.ChangeEvent<HTMLInputElement>)
          }
        />
      )}
    </div>
  );
};
