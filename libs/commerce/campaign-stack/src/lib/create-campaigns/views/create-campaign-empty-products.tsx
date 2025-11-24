import React, { useContext } from 'react';
import { Text } from 'react-native';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { CreateCampaignDropdown } from './create-campaign-dropdown';
import { SHARED_PNGS } from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';
interface CreateCampaignEmptyProductsProps {
  setOpenProductUploadDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  selectAndSearchProductsClick: React.Dispatch<React.SetStateAction<boolean>>;
}
export const CreateCampaignEmptyProducts: React.FC<
  CreateCampaignEmptyProductsProps
> = ({ setOpenProductUploadDrawer, selectAndSearchProductsClick }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        height: '100%',
        gap: '16px',
      }}
    >
      <img src={SHARED_PNGS.ProductsEmpty} alt="Select Products" />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '2px',
        }}
      >
        <GetString
          text={'Choose Products for campaign'}
          fontSize="16px"
          fontStyle="semibold"
        />
        <GetString
          text={'Select Products and add to the campaign'}
          fontSize="12px"
          fontColor="#8C8C8C"
        />
      </div>
      {/* <CreateCampaignDropdown
        setOpenUploadDrawer={setOpenProductUploadDrawer}
        selectAndSearchClick={selectAndSearchProductsClick}
        type={'Product'}
      /> */}
      <div
        style={{
          maxHeight: 32,
          borderRadius: 4,
          border: '1px solid #32A7E8',
          display: 'flex',
          flexDirection: 'row',

          padding: '6px 12px',
          margin: '0px, 4px',
          cursor: 'pointer',
        }}
        onClick={() => {
          selectAndSearchProductsClick(true);
        }}
      >
        <img
          alt="add-circle"
          src={SHARED_SVGS.AddCircle}
          width="20px"
          height="20px"
          style={{ marginTop: '2px' }}
        />
        <div
          style={{
            color: '#32A7E8',
            fontSize: 14,
          }}
          className="primary-font-bold"
        >
          &nbsp;&nbsp;Select&nbsp;&nbsp;
        </div>
      </div>
    </div>
  );
};
