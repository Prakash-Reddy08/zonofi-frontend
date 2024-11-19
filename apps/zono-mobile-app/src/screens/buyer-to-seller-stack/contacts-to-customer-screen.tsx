import { useEffect, useState } from 'react';
import { Alert, View } from 'react-native';
import {
  Strings,
  colors,
  globalStyles,
  ZONOAPPROUTES,
  AccessContactsComponent,
  ContactToCustomerListComponent,
  HeaderWithSteps,
} from '@zonofi/zono-app';
import {
  RESULTS,
  PERMISSIONS,
  request,
  openSettings,
} from 'react-native-permissions';
import {
  ErrorVariants,
  dispatch,
  showToast,
  AllContactsData,
  updatedBuyerSelectedIds,
  OrganizedContactsData,
  useAppSelector,
  getSearchKey,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import Contacts from 'react-native-contacts';
import { BuyerToSellerStackNavProps } from '../../navigation';

export const ContactsToCustomerScreen: React.FC<
  BuyerToSellerStackNavProps<'ContactsToCustomerScreen'>
> = ({ navigation }) => {
  const [contactsData, setContactsData] = useState<OrganizedContactsData[]>([]);
  const [filteredContacts, setFilteredContacts] = useState<
    OrganizedContactsData[]
  >([]);
  const [showSearch, setShowSearch] = useState<boolean>(false);
  const searchKey = useAppSelector(getSearchKey);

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

  const organizeContacts = (contacts: AllContactsData[]) => {
    const sections: { [key: string]: AllContactsData[] } = {};

    contacts.forEach((contact: AllContactsData) => {
      const initialChar = contact.customerDetails.name[0].toUpperCase();
      const sectionKey = /^[A-Z]$/.test(initialChar) ? initialChar : '#';

      if (!sections[sectionKey]) {
        sections[sectionKey] = [];
      }
      sections[sectionKey].push(contact);
    });

    const result = Object.keys(sections)
      .sort((a, b) => (a === '#' ? -1 : b === '#' ? 1 : a.localeCompare(b)))
      .map((title) => ({
        title,
        data: sections[title],
      }));

    return result;
  };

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
                },
              };
            }
          );
          const organizedData = organizeContacts(allContactsData);
          setContactsData(organizedData);
          setFilteredContacts(organizedData);
        })
        .catch((err: any) => {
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

  useEffect(() => {
    if (searchKey) {
      const filtered = contactsData
        .map((section) => ({
          ...section,
          data: section.data.filter((contact) =>
            contact.customerDetails.name
              .toLowerCase()
              .includes(searchKey.toLowerCase())
          ),
        }))
        .filter((section) => section.data.length > 0);
      setFilteredContacts(filtered);
    } else {
      setFilteredContacts(contactsData);
    }
  }, [searchKey, contactsData]);

  const onSearchClick = () => {
    setShowSearch(!showSearch);
  };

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
      />
      {isEmpty(filteredContacts) ? (
        <AccessContactsComponent onContinuePress={onContinuePress} />
      ) : (
        <ContactToCustomerListComponent
          AllContactsToCustomerData={filteredContacts}
        />
      )}
    </View>
  );
};
