import React, { useEffect, useMemo, useState } from 'react';
import { Alert, View } from 'react-native';
import {
  SVGS,
  colors,
  Strings,
  globalStyles,
  ZONOAPPROUTES,
  EmptyStateView,
  HeaderWithSteps,
  AccessContactsComponent,
  BuyerToSellerStackNavProps,
  ContactToCustomerListComponent,
  groupCustomersByInitial,
} from '@zonofi/zono-app';
import {
  RESULTS,
  request,
  PERMISSIONS,
  openSettings,
} from 'react-native-permissions';
import {
  dispatch,
  showToast,
  getSearchKey,
  getWorkspace,
  ErrorVariants,
  useAppSelector,
  OrganizedContactsData,
  updatedBuyerSelectedIds,
} from '@zonofi/seller-rtk-store';
import { isEmpty, upperCase } from 'lodash';
import Contacts from 'react-native-contacts';

export const ContactsToCustomerScreen: React.FC<
  BuyerToSellerStackNavProps<'ContactsToCustomerScreen'>
> = ({ navigation }) => {
  const [contactsData, setContactsData] = useState<OrganizedContactsData[]>([]);
  const [showSearch, setShowSearch] = useState<boolean>(false);
  const searchKey = useAppSelector(getSearchKey);
  const workspace = useAppSelector(getWorkspace);

  const handleGoBack = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
      screen: ZONOAPPROUTES.HOME_SCREEN,
    });
  };

  useEffect(() => {
    return () => {
      dispatch(updatedBuyerSelectedIds(null));
    };
  }, []);

  const onContinuePress = async () => {
    const permissionStatus = await request(PERMISSIONS.ANDROID.READ_CONTACTS);
    if (permissionStatus === RESULTS.GRANTED) {
      Contacts.getAll()
        .then((contacts: any[]) => {
          const allContactsData = contacts.map(
            (contact: {
              phoneNumbers: { number: string }[];
              recordID: string;
              displayName: string;
              givenName: string;
              emailAddresses: { email: string }[];
            }) => {
              const formattedNumber = contact.phoneNumbers[0]?.number
                .replace(/[^\d]/g, '')
                .replace(/^91/, '');
              return {
                id: contact.recordID,
                phone: `091${formattedNumber}`,
                customerDetails: {
                  name: contact.displayName || contact.givenName,
                  companyName: contact.displayName || contact.givenName,
                  telephone: `091${formattedNumber}`,
                  email: contact.emailAddresses[0]?.email || '',
                  customerCode: `${upperCase(
                    workspace?.spaceName?.slice(0, 3)
                  )}${formattedNumber?.slice(0, 4)}`,
                  isActive: true,
                },
              };
            }
          );
          const organizedData = groupCustomersByInitial(allContactsData);
          setContactsData(organizedData);
        })
        .catch(() => {
          dispatch(
            showToast({
              canDisplay: true,
              message: Strings.SORRY_NOT_ABLE_TO_FETCH,
              responseStatus: 'Error',
              type: ErrorVariants.DANGER,
            })
          );
        });
    } else {
      Alert.alert(
        Strings.PERMISSION_BLOCKED,
        Strings.ALLOW_TO_ACCESS_CONTACTS,
        [
          { text: Strings.CANCEL, style: 'cancel' },
          { text: Strings.OPEN_SETTINGS, onPress: () => openSettings() },
        ]
      );
    }
  };

  const filteredContacts = useMemo(() => {
    return contactsData
      .map((section) => ({
        ...section,
        data: section.data.filter((contact) =>
          contact.customerDetails.name
            .toLowerCase()
            .includes(String(searchKey)?.toLowerCase())
        ),
      }))
      .filter((section) => section.data.length > 0);
  }, [contactsData, searchKey]);

  const onSearchClick = () => setShowSearch(!showSearch);

  return (
    <View
      style={[
        globalStyles.flex1,
        {
          backgroundColor: isEmpty(filteredContacts)
            ? colors['lightTheme'].white
            : colors['lightTheme'].background,
        },
      ]}
    >
      <HeaderWithSteps
        headerText={Strings.SElECT_CUSTOMER}
        subHeaderText={Strings.CREATE_CAMPAIGN}
        currentStep={2}
        onGoBack={handleGoBack}
        onSearchClick={
          !isEmpty(filteredContacts) && !showSearch && onSearchClick
        }
        searchPlaceHolder={'Search Customers'}
        showSearchBar={showSearch}
        onRemoveSearch={showSearch && onSearchClick}
        autoFocus
      />

      {!isEmpty(filteredContacts) ? (
        <ContactToCustomerListComponent
          AllContactsToCustomerData={filteredContacts}
        />
      ) : searchKey ? (
        <EmptyStateView
          icon={<SVGS.NoProduct />}
          backGroundColor={colors['lightTheme'].white}
          headerText={Strings.NO_CUSTOMERS_FOUND}
        />
      ) : (
        <AccessContactsComponent onContinuePress={onContinuePress} />
      )}
    </View>
  );
};
