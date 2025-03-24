import {
  getTallyVoucherCustomerWithDateRange,
  getTallyVoucherCustomersWithAlterId,
} from '../helpers/tally-voucher-customer-payload';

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

  if (VOUCHERS_CUSTOMERS_ALTERID && VOUCHERS_CUSTOMERS_ALTERID !== undefined && VOUCHERS_CUSTOMERS_ALTERID > '0') {
    console.log(
      'Request Payload Customers(Ledger): ',
      getTallyVoucherCustomersWithAlterId(fromDate,VOUCHERS_CUSTOMERS_ALTERID)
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
    VoucherCustomersResponse,
  };
};
