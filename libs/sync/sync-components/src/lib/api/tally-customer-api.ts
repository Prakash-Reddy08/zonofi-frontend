import { tallyCustomersGroupRequestPayload } from '../helpers/constants';
import {
  getTallyCustomerWithDateRange,
  getTallyCustomersWithAlterId,
} from '../helpers/tally-customer-payload';
import { toast } from 'react-toastify';
import { addLedgerTags } from '../helpers/xml-helpers';

interface TallyCustomerAPIProps {
  CUSTOMER_ALTERID: string;
  hostname: string;
  workspaceId: string;
  fromDate: string;
  toDate: string;
  companyName?: string;
}

export const replaceSpecialCharsForNameTags = (xmlData: string): string => {
  if (!xmlData || typeof xmlData !== 'string') return '';

  return xmlData.replace(/<NAME[^>]*>([^<]*)<\/NAME>/gi, (match, content) => {
    const sanitizedContent = content
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
    return match.replace(content, sanitizedContent);
  });
};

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
    console.log(
      'Request Payload Customers Group: ',
      tallyCustomersGroupRequestPayload(
        companyName || pref?.settings?.companyNamePrev
      )
    );
    //@ts-ignore
    customerGroupsResponse = await window.electron.getCustomerGroups({
      hostname,
      xmlReqData: tallyCustomersGroupRequestPayload(companyName),
    });
    console.log('customerGroupsResponse', customerGroupsResponse);

    groupNames = await extractGroupNames(customerGroupsResponse);
    console.log('groupNames', groupNames);

    console.log(
      'Request Payload Customers(Ledger): ',
      getTallyCustomersWithAlterId(
        CUSTOMER_ALTERID,
        companyName || pref?.settings?.companyNamePrev
      )
    );
    //@ts-ignore
    customersResponse = await window.electron.getCustomers({
      hostname,
      xmlReqData: getTallyCustomersWithAlterId(
        CUSTOMER_ALTERID,
        companyName || pref?.settings?.companyNamePrev
      ),
      workspaceId,
    });
    console.log('customersResponse', customersResponse);
  } else {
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

    console.log(
      'Request Payload Customers(Ledger): ',
      getTallyCustomerWithDateRange(
        fromDate,
        toDate,
        companyName || pref?.settings?.companyNamePrev
      )
    );
    //@ts-ignore
    customersResponse = await window.electron.getCustomers({
      hostname,
      xmlReqData: getTallyCustomerWithDateRange(
        fromDate,
        toDate,
        companyName || pref?.settings?.companyNamePrev
      ),
      workspaceId,
    });
    console.log('customersResponse', customersResponse);
  }

  // Process XML responses
  if (customersResponse) {
    customersResponse = replaceSpecialCharsForNameTags(customersResponse);
    customersResponse = addLedgerTags(customersResponse);
  }

  if (customerGroupsResponse) {
    customerGroupsResponse = replaceSpecialCharsForNameTags(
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
