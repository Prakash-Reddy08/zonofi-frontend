import React, { useContext } from 'react';
import { Text } from 'react-native';
import { ThemeContext } from '@zonofi/shared';
import { CreateCampaignDropdown } from './create-campaign-dropdown';
import { PNGS } from '@zonofi/commerce-design-system';
interface CreateCampaignEmptyCustomersProps {
  setOpenCustomerUploadDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  selectAndSearchCustomersClick: React.Dispatch<React.SetStateAction<boolean>>;
}
export const CreateCampaignEmptyCustomers: React.FC<
  CreateCampaignEmptyCustomersProps
> = ({ setOpenCustomerUploadDrawer, selectAndSearchCustomersClick }) => {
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
      <img
        src={PNGS.SelectCustomersImage}
        style={{ height: 100, width: 100 }}
        alt="Select Customers"
      />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '2px',
        }}
      >
        <Text
          style={{
            color: '#000000',
            fontSize: 16,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
            fontWeight: theme.fontConfig.semiBold.fontWeight,
          }}
        >
          Choose Customers for campaign
        </Text>
        <Text
          style={{
            color: '#8C8C8C',
            fontSize: 12,
            fontFamily: theme.fontConfig.regular.fontFamily,
            fontWeight: theme.fontConfig.regular.fontWeight,
          }}
        >
          Select Customers and add to the campaign
        </Text>
      </div>
      <CreateCampaignDropdown
        setOpenUploadDrawer={setOpenCustomerUploadDrawer}
        selectAndSearchClick={selectAndSearchCustomersClick}
        type={'Customer'}
      />
    </div>
  );
};
