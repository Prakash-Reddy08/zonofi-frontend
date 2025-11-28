import {
  tallyCustomersGroupRequestPayload,
  replaceSpecialCharsForNameTags,
} from '../helpers/constants';
import {
  getTallyCustomerWithDateRange,
  getTallyCustomersWithAlterId,
} from '../helpers/tally-customer-payload';
import { toast } from 'react-toastify';
import {
  addLedgerTags,
  sanitizeCompanyName,
  extractLedgerNamesFromCustomers,
  addTrialBalanceTags,
  formatDate,
  formatDateTrialBalance,
  fetchTrialBalanceFromCustomerResponse,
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
  const resolvedCompanyName = companyName || pref?.settings?.companyNamePrev;
  const replacedCompanyName = sanitizeCompanyName(resolvedCompanyName || '');
  if (
    CUSTOMER_ALTERID &&
    CUSTOMER_ALTERID !== undefined &&
    CUSTOMER_ALTERID > '0'
  ) {
    console.log(
      'Request Payload Customers Group: ',
      tallyCustomersGroupRequestPayload(replacedCompanyName)
    );
    //@ts-ignore
    customerGroupsResponse = await window.electron.getCustomerGroups({
      hostname,
      xmlReqData: tallyCustomersGroupRequestPayload(replacedCompanyName),
    });
    console.log('customerGroupsResponse', customerGroupsResponse);

    groupNames = await extractGroupNames(customerGroupsResponse);
    console.log('groupNames', groupNames);

    console.log(
      'Request Payload Customers(Ledger): ',
      getTallyCustomersWithAlterId(CUSTOMER_ALTERID, replacedCompanyName)
    );
    //@ts-ignore
    customersResponse = await window.electron.getCustomers({
      hostname,
      xmlReqData: getTallyCustomersWithAlterId(
        CUSTOMER_ALTERID,
        replacedCompanyName
      ),
      workspaceId: pref?.userData?.workspaceId,
    });
    console.log('customersResponse', customersResponse);
  } else {
    // @ts-ignore
    const prefs = await window.electron?.getPreferences();
    const resolvedCompanyName = companyName || prefs?.settings?.companyNamePrev;
    const replacedCompanyNames = sanitizeCompanyName(resolvedCompanyName || '');
    const getCustomerGroupsRequestPayload =
      tallyCustomersGroupRequestPayload(replacedCompanyNames);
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
      getTallyCustomerWithDateRange(fromDate, toDate, replacedCompanyNames)
    );
    //@ts-ignore
    customersResponse = await window.electron.getCustomers({
      hostname,
      xmlReqData: getTallyCustomerWithDateRange(
        fromDate,
        toDate,
        replacedCompanyNames
      ),
      workspaceId: pref?.userData?.workspaceId,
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

  // Extract ledger names and make trial balance call
  const trialBalanceResponse = customersResponse
    ? await fetchTrialBalanceFromCustomerResponse(
        customersResponse,
        hostname,
        pref?.userData?.workspaceId,
        replacedCompanyName,
        'customers'
      )
    : null;

  return {
    customerGroupsResponse,
    customersResponse,
    trialBalanceResponse,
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
