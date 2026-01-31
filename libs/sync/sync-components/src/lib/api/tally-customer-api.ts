import moment from 'moment';
import {
  tallyCustomersGroupRequestPayload,
  replaceSpecialCharsForNameTags,
} from '../helpers/constants';
import {
  getTallyCustomerWithDateRange,
  getTallyCustomersWithAlterId,
} from '../helpers/tally-customer-payload';
import {
  addLedgerTags,
  sanitizeCompanyName,
  getFiscalYearStartDate,
  getFiscalStartDateForDate,
} from '../helpers/xml-helpers';
import { getMappedWorkspaceId } from '../helpers/workspace-helpers';

interface TallyCustomerAPIProps {
  CUSTOMER_ALTERID?: string | number | null;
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
  const newFromDate = moment(fromDate).subtract(1, 'days').format('YYYYMMDD');
  const fiscalStartDate = getFiscalStartDateForDate(newFromDate);
  console.log('fiscalStartDate', fiscalStartDate);
  const resolvedCompanyName = companyName || pref?.settings?.companyNamePrev;
  const replacedCompanyName = sanitizeCompanyName(resolvedCompanyName || '');
  const companies = Array.isArray(pref?.settings?.companies)
    ? pref.settings.companies
    : [];
  const companySettings =
    companies.find((company: any) => company?.name === resolvedCompanyName) ||
    {};
  const resolvedCustomerAlterId =
    CUSTOMER_ALTERID ??
    companySettings?.alterIds?.mapping?.customer_alterid ??
    companySettings?.alterIds?.mapping?.temp_customer_alterid;

  // Get mapped workspaceId for the company
  const defaultWorkspaceId = pref?.userData?.workspaceId || workspaceId;
  const mappedWorkspaceId = await getMappedWorkspaceId(
    resolvedCompanyName || '',
    defaultWorkspaceId
  );

  if (Number(resolvedCustomerAlterId) > 0) {
    const alterIdValue = String(resolvedCustomerAlterId);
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
      getTallyCustomersWithAlterId(alterIdValue, replacedCompanyName)
    );
    //@ts-ignore
    customersResponse = await window.electron.getCustomers({
      hostname,
      xmlReqData: getTallyCustomersWithAlterId(
        alterIdValue,
        replacedCompanyName
      ),
      workspaceId: mappedWorkspaceId,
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

    const formattedToDate = moment(toDate).format('YYYYMMDD');
    console.log(
      'Request Payload Customers(Ledger): ',
      getTallyCustomerWithDateRange(
        fiscalStartDate,
        newFromDate,
        replacedCompanyNames
      )
    );
    //@ts-ignore
    customersResponse = await window.electron.getCustomers({
      hostname,
      fiscalStartDate,
      newFromDate,
      xmlReqData: getTallyCustomerWithDateRange(
        fiscalStartDate,
        newFromDate,
        replacedCompanyNames
      ),
      workspaceId: mappedWorkspaceId,
    });
    console.log('customersResponse', customersResponse);
  }

  // Process XML responses
  if (customersResponse) {
    customersResponse = replaceSpecialCharsForNameTags(customersResponse);
    customersResponse = addLedgerTags(
      customersResponse,
      fiscalStartDate,
      newFromDate
    );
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
