import { tallyCustomersGroupRequestPayload } from '../helpers/constants';
import {
  getTallyCustomerWithDateRange,
  getTallyCustomersWithAlterId,
} from '../helpers/tally-customer-payload';
import { toast } from 'react-toastify';
import {
  replaceXmlSpecialCharacters,
  addLedgerTags,
} from '../helpers/xml-helpers';

interface TallyCustomerAPIProps {
  CUSTOMER_ALTERID: string;
  hostname: string;
  workspaceId: string;
  fromDate: string;
  toDate: string;
  companyName?: string;
}

export const TallyCustomerAPI = async ({
  CUSTOMER_ALTERID,
  hostname,
  workspaceId,
  fromDate,
  toDate,
  companyName,
}: TallyCustomerAPIProps) => {
  console.log('TallyCustomerAPIcalled');
  let customerGroupsResponse = null;
  let customersResponse = null;
  let groupNames = null;
  // @ts-ignore
  const pref = await window.electron?.getPreferences();
  if (
    CUSTOMER_ALTERID &&
    CUSTOMER_ALTERID !== undefined &&
    CUSTOMER_ALTERID > '0'
  ) {
    const getCustomerGroupsRequestPayload = tallyCustomersGroupRequestPayload(
      companyName || pref?.settings?.companyNamePrev
    );
    console.log(
      'Request Payload Customers Group: ',
      getCustomerGroupsRequestPayload
    );
    //@ts-ignore
    customerGroupsResponse = await window.electron.getCustomerGroups({
      hostname,
      xmlReqData: getCustomerGroupsRequestPayload,
    });
    console.log('customerGroupsResponse', customerGroupsResponse);

    groupNames = await extractGroupNames(customerGroupsResponse);
    console.log('groupNames', groupNames);

    const getCustomersWithAlterIdRequestPayload = getTallyCustomersWithAlterId(
      CUSTOMER_ALTERID,
      companyName || pref?.settings?.companyNamePrev
    );

    console.log(
      'Request Payload Customers(Ledger): ',
      getCustomersWithAlterIdRequestPayload
    );
    //@ts-ignore
    customersResponse = await window.electron.getCustomers({
      hostname,
      xmlReqData: getCustomersWithAlterIdRequestPayload,
      workspaceId,
    });
    console.log('customersResponse', customersResponse);
  } else {
    const getCustomersWithDateRangeRequestPayload =
      getTallyCustomerWithDateRange(
        fromDate,
        toDate,
        companyName || pref?.settings?.companyNamePrev
      );
    console.log(
      'Request Payload Customers(Ledger): ',
      getCustomersWithDateRangeRequestPayload
    );
    //@ts-ignore
    customersResponse = await window.electron.getCustomers({
      hostname,
      xmlReqData: getCustomersWithDateRangeRequestPayload,
      workspaceId,
    });
    console.log('customersResponse', customersResponse);
  }

  // Process XML responses
  if (customersResponse) {
    customersResponse = await replaceXmlSpecialCharacters(customersResponse);
    customersResponse = addLedgerTags(customersResponse);
  }

  if (customerGroupsResponse) {
    customerGroupsResponse = await replaceXmlSpecialCharacters(
      customerGroupsResponse
    );
  }

  return {
    customerGroupsResponse,
    customersResponse,
  };
};

const extractGroupNames = (xmlData: string): string[] => {
  try {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlData, 'text/xml');
    const groupElements = xmlDoc.getElementsByTagName('GROUP');

    const groupNames: string[] = [];
    for (let i = 0; i < groupElements.length; i++) {
      const groupName = groupElements[i].getAttribute('NAME');
      if (groupName) {
        groupNames.push(groupName.replace(/&/g, '&amp;'));
      }
    }
    return groupNames;
  } catch (error) {
    console.error('Error parsing XML with DOMParser: ', error);
    return [];
  }
};
