import {
  getTallyVoucherCustomerWithDateRange,
  getTallyVoucherCustomersWithAlterId,
} from '../helpers/tally-voucher-customer-payload';
import {
  tallyCustomersGroupRequestPayload,
  replaceSpecialCharsForNameTags,
} from '../helpers/constants';
import moment from 'moment';
import {
  replaceXmlSpecialCharacters,
  addLedgerTags,
  sanitizeCompanyName,
  getFiscalStartDateForDate,
} from '../helpers/xml-helpers';
import { getMappedWorkspaceId } from '../helpers/workspace-helpers';

interface TallyVoucherCustomersAPIProps {
  VOUCHERS_CUSTOMERS_ALTERID?: string | number | null;
  hostname: string;
  workspaceId: string;
  fromDate: string;
  toDate: string;
  companyName?: string;
  companyGuid?: string;
}

export const TallyVoucherCustomersAPI = async ({
  VOUCHERS_CUSTOMERS_ALTERID,
  hostname,
  workspaceId,
  fromDate,
  toDate,
  companyName,
  companyGuid,
}: TallyVoucherCustomersAPIProps) => {
  let VoucherCustomersResponse = null;
  let voucherCustomerGroupsResponse = null;
  let groupNames = null;
  // @ts-ignore
  const pref = await window.electron?.getPreferences();
  const resolvedCompanyName = companyName || pref?.settings?.companyNamePrev;
  const replacedCompanyName = sanitizeCompanyName(resolvedCompanyName || '');
  const companies = Array.isArray(pref?.settings?.companies)
    ? pref.settings.companies
    : [];
  const companySettings =
    companies.find((company: any) => company?.name === resolvedCompanyName) ||
    {};
  const resolvedVoucherCustomerAlterId =
    VOUCHERS_CUSTOMERS_ALTERID ??
    companySettings?.alterIds?.mapping?.voucher_customer_alterid ??
    companySettings?.alterIds?.mapping?.temp_voucher_customers_alterid;
  const newFromDate = moment(fromDate).subtract(1, 'days').format('YYYYMMDD');
  console.log('newFromDate', newFromDate);

  const fiscalStartDate = getFiscalStartDateForDate(newFromDate);
  console.log('fiscalStartDate', fiscalStartDate);

  // Get mapped workspaceId for the company
  const defaultWorkspaceId = pref?.userData?.workspaceId || workspaceId;
  const mappedWorkspaceId = await getMappedWorkspaceId(
    resolvedCompanyName || '',
    defaultWorkspaceId
  );

  try {
    //@ts-ignore
    voucherCustomerGroupsResponse = await window.electron.getCustomerGroups({
      hostname,
      xmlReqData: tallyCustomersGroupRequestPayload(replacedCompanyName),
      workspaceId: mappedWorkspaceId,
      companyGuid: replacedCompanyName,
    });

    console.log(
      'voucherCustomerGroupsResponse: ',
      voucherCustomerGroupsResponse
    );

    groupNames = await extractGroupNames(voucherCustomerGroupsResponse);

    let response = null;
    if (Number(resolvedVoucherCustomerAlterId) > 0) {
      const alterIdValue = String(resolvedVoucherCustomerAlterId);
      console.log(
        'Request Payload VoucherCustomers(Ledger) with AlterId: ',
        getTallyVoucherCustomersWithAlterId(alterIdValue, replacedCompanyName)
      );

      //@ts-ignore
      response = await window.electron.getTallyVoucherCustomers({
        hostname,
        xmlReqData: getTallyVoucherCustomersWithAlterId(
          alterIdValue,
          replacedCompanyName
        ),
        workspaceId: mappedWorkspaceId,
        companyGuid: replacedCompanyName,
      });
    } else {
      console.log(
        'Request Payload VoucherCustomers(Ledger) with DateRange: ',
        getTallyVoucherCustomerWithDateRange(
          fiscalStartDate,
          newFromDate,
          replacedCompanyName
        )
      );

      //@ts-ignore
      response = await window.electron.getTallyVoucherCustomers({
        hostname,
        xmlReqData: getTallyVoucherCustomerWithDateRange(
          fiscalStartDate,
          newFromDate,
          replacedCompanyName
        ),
        workspaceId: mappedWorkspaceId,
        companyGuid: replacedCompanyName,
      });
    }

    if (response) {
      VoucherCustomersResponse = await replaceXmlSpecialCharacters(response);
      VoucherCustomersResponse = addLedgerTags(
        VoucherCustomersResponse,
        fiscalStartDate,
        newFromDate
      );
    }

    console.log('VoucherCustomersResponse: ', VoucherCustomersResponse);

    return {
      voucherCustomerGroupsResponse: voucherCustomerGroupsResponse || '',
      VoucherCustomersResponse: VoucherCustomersResponse || '',
    };
  } catch (error) {
    console.error('Error in TallyVoucherCustomersAPI:', error);
    return {
      voucherCustomerGroupsResponse: '',
      VoucherCustomersResponse: '',
    };
  }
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
