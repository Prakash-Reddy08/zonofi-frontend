import {
  getTallyVoucherCustomer,
  getTallyVoucherCustomerWithDateRange,
  getTallyVoucherCustomersWithAlterId,
} from '../helpers/tally-voucher-customer-payload';
import { tallyCustomersGroupRequestPayload } from '../helpers/constants';
import moment from 'moment';
import { replaceXmlSpecialCharacters } from '../helpers/xml-helpers';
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

  const newFromDate = moment(fromDate).subtract(1, 'days').format('YYYYMMDD');
  console.log('newFromDate', newFromDate);
  //@ts-ignore
  voucherCustomerGroupsResponse = await window.electron.getCustomerGroups({
    hostname,
    xmlReqData: tallyCustomersGroupRequestPayload,
  });

  console.log('voucherCustomerGroupsResponse: ', voucherCustomerGroupsResponse);

  groupNames = await extractGroupNames(voucherCustomerGroupsResponse);
  console.log(
    'Request Payload VoucherCustomers(Ledger): ',
    getTallyVoucherCustomer(newFromDate, VOUCHERS_CUSTOMERS_ALTERID)
  );

  //@ts-ignore
  VoucherCustomersResponse = await window.electron.getTallyVoucherCustomers({
    hostname,
    xmlReqData: getTallyVoucherCustomer(
      newFromDate,
      VOUCHERS_CUSTOMERS_ALTERID
    ),
    workspaceId,
  });
  if (VoucherCustomersResponse) {
    VoucherCustomersResponse = await replaceXmlSpecialCharacters(
      VoucherCustomersResponse
    );
  }
  console.log('VoucherCustomersResponse: ', VoucherCustomersResponse);
  if (VoucherCustomersResponse) {
    VoucherCustomersResponse = await replaceXmlSpecialCharacters(
      VoucherCustomersResponse
    );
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
