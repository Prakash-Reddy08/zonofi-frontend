import React, { useContext } from 'react';
import { Text } from 'react-native';
import { ThemeContext } from '@zonofi/shared';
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
      <CreateCampaignDropdown
        setOpenUploadDrawer={setOpenProductUploadDrawer}
        selectAndSearchClick={selectAndSearchProductsClick}
        type={'Product'}
      />
    </div>
  );
};
