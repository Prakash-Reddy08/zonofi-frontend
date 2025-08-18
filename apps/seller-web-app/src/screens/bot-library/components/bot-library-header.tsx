import { ALL_ROUTES, SHARED_SVGS } from '@zonofi/shared';
import { ZoInputText } from '@zonofi/zo-components';
import { useNavigate } from 'react-router-dom';
import React from 'react';

export const BotLibraryHeader = ({
  searchKey = '',
}: {
  searchKey?: string;
}) => {
  const navigate = useNavigate();
  return (
    <div className="bot-library-header-container">
      <div className="bot-library-header-container-left">
        <img
          src={SHARED_SVGS?.CloseIconNew}
          alt="closeblackIcon"
          className="bot-library-header-container-left-close"
          onClick={() => {
            console.log('closeIconNew');
            navigate(ALL_ROUTES.AI_AGENT_WORKFLOWS.path);
          }}
        />
        <span className="primary-font-semibold">Bot Library</span>
      </div>

      {/* <ZoInputText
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
          <SHARED_SVGS.Search width={20} height={20} />
          // <img src={SHARED_SVGS.SearchIcon} width={20} height={20} />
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

        placeholder="Search"
      /> */}
    </div>
  );
};
