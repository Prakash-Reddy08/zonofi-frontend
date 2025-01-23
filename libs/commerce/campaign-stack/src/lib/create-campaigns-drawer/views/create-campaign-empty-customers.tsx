import React, { useContext } from 'react';
import { Text } from 'react-native';
import { ThemeContext } from '@zonofi/shared';
import { CreateCampaignDropdown } from './create-campaign-dropdown';
import { PNGS } from '@zonofi/commerce-design-system';
interface CreateCampaignEmptyCustomersProps {
  setOpenCustomerUploadDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  setCustomersAdded: React.Dispatch<React.SetStateAction<boolean>>
  selectAndSearchCustomersClick: () => void,
}
export const CreateCampaignEmptyCustomers: React.FC<
  CreateCampaignEmptyCustomersProps
> = ({ setOpenCustomerUploadDrawer, setCustomersAdded, selectAndSearchCustomersClick }) => {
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
      <img src={PNGS.SelectCustomersImage} alt="Select Customers" />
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
          Select Customers
        </Text>
        <Text
          style={{
            color: '#8C8C8C',
            fontSize: 12,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
            fontWeight: theme.fontConfig.semiBold.fontWeight,
          }}
        >
          Select Customers and add to the campaign
        </Text>
      </div>
      <CreateCampaignDropdown
        setOpenCustomerUploadDrawer={setOpenCustomerUploadDrawer}
        setCustomersAdded={setCustomersAdded}
        selectAndSearchClick={selectAndSearchCustomersClick}
      />
    </div>
  );
};
