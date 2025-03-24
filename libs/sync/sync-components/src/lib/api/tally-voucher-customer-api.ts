import {
  getTallyVoucherCustomerWithDateRange,
  getTallyVoucherCustomersWithAlterId,
} from '../helpers/tally-voucher-customer-payload';
import { tallyCustomersGroupRequestPayload } from '../helpers/constants';
interface TallyVoucherCustomersAPIProps {
  VOUCHERS_CUSTOMERS_ALTERID: string;
  hostname: string;
  workspaceId: string;
  fromDate: string;
  toDate: string;
}

export const TallyVoucherCustomersAPI = async ({
  VOUCHERS_CUSTOMERS_ALTERID,
  hostname,
  workspaceId,
  fromDate,
  toDate,
}: TallyVoucherCustomersAPIProps) => {
  let VoucherCustomersResponse = null;
  let voucherCustomerGroupsResponse = null;
  let groupNames = null;

  if (
    VOUCHERS_CUSTOMERS_ALTERID &&
    VOUCHERS_CUSTOMERS_ALTERID !== undefined &&
    VOUCHERS_CUSTOMERS_ALTERID > '0'
  ) {
    console.log(
      'Request Payload Customers Group: ',
      tallyCustomersGroupRequestPayload
    );
    //@ts-ignore
    voucherCustomerGroupsResponse = await window.electron.getCustomerGroups({
      hostname,
      xmlReqData: tallyCustomersGroupRequestPayload,
    });
    console.log(
      'vouchersCustomerGroupsResponse',
      voucherCustomerGroupsResponse
    );

    groupNames = await extractGroupNames(voucherCustomerGroupsResponse);
    console.log('Vouchers Customers groupNames', groupNames);

    console.log(
      'Request Payload Customers(Ledger): ',
      getTallyVoucherCustomersWithAlterId(fromDate, VOUCHERS_CUSTOMERS_ALTERID)
    );

    //@ts-ignore
    VoucherCustomersResponse = await window.electron.getTallyVoucherCustomers({
      hostname,
      xmlReqData: getTallyVoucherCustomersWithAlterId(
        fromDate,
        VOUCHERS_CUSTOMERS_ALTERID
      ),
      workspaceId,
    });
  } else {
    voucherCustomerGroupsResponse =
      //@ts-ignore
      await window.electron.getCustomerGroups({
        hostname,
        xmlReqData: tallyCustomersGroupRequestPayload,
      });

    console.log(
      'voucherCustomerGroupsResponse: ',
      voucherCustomerGroupsResponse
    );

    groupNames = await extractGroupNames(voucherCustomerGroupsResponse);
    console.log(
      'Request Payload VoucherCustomers(Ledger): ',
      getTallyVoucherCustomerWithDateRange(fromDate, toDate)
    );

    //@ts-ignore
    VoucherCustomersResponse = await window.electron.getTallyVoucherCustomers({
      hostname,
      xmlReqData: getTallyVoucherCustomerWithDateRange(fromDate, toDate),
      workspaceId,
    });
    console.log('VoucherCustomersResponse: ', VoucherCustomersResponse);
  }

  return {
    voucherCustomerGroupsResponse,
    VoucherCustomersResponse,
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
