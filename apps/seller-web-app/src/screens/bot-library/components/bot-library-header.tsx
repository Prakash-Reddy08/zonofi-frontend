import { SHARED_SVGS } from '@zonofi/shared';
import { ZoInputText } from '@zonofi/zo-components';
import React from 'react';

export const BotLibraryHeader = ({
  searchKey = '',
}: {
  searchKey?: string;
}) => {
  return (
    <div className="bot-library-header-container">
      <div className="bot-library-header-container-left">
        <img src={SHARED_SVGS?.closeBlackIcon} alt="closeblackIcon" />
        <span className="primary-font-semibold">Bot Library</span>
      </div>

      <ZoInputText
        name=""
        onBlur={() => {}}
        title={''}
        value={searchKey}
        inputFieldProps={
          {
            //   onChange: (e) => {
            //     const value = e.target.value;
            //     updateCustomFieldValue(id, value);
            //   },
          }
        }
        startAdornment={
          <img src={SHARED_SVGS.SearchIcon} width={20} height={20} />
        }
        customZoInputContainerStyle={{
          display: 'flex',
          width: 300,
          height: 42,

          borderRadius: 6,
          borderColor: '#D9D9D9',
          backgroundColor: '#FFF',
        }}
        // showIcon={description !== '' || description !== undefined}

        placeholder="Enter"
      />
    </div>
  );
};
