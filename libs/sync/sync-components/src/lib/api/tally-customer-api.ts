import { tallyCustomersGroupRequestPayload } from '../helpers/constants';
import {
  getTallyCustomerWithDateRange,
  getTallyCustomersWithAlterId,
} from '../helpers/tally-customer-payload';
import { toast } from 'react-toastify';

interface TallyCustomerAPIProps {
  PRODUCT_CUSTOMER_ALTERID: string;
  hostname: string;
  workspaceId: string;
  fromDate: string;
  toDate: string;
}

export const TallyCustomerAPI = async ({
  PRODUCT_CUSTOMER_ALTERID,
  hostname,
  workspaceId,
  fromDate,
  toDate,
}: TallyCustomerAPIProps) => {
  toast.info('Initiated fetching Customers from Tally');

  let customerGroupsResponse = null;
  let customersResponse = null;
  if (PRODUCT_CUSTOMER_ALTERID && PRODUCT_CUSTOMER_ALTERID !== undefined) {
    console.log(
      'Request Payload Customers Group: ',
      tallyCustomersGroupRequestPayload
    );
    //@ts-ignore
    customerGroupsResponse = await window.electron.getCustomerGroups({
      hostname,
      xmlReqData: tallyCustomersGroupRequestPayload,
    });

    console.log(
      'Request Payload Customers(Ledger): ',
      getTallyCustomersWithAlterId(PRODUCT_CUSTOMER_ALTERID)
    );
    //@ts-ignore
    customersResponse = await window.electron.getCustomers({
      hostname,
      xmlReqData: getTallyCustomersWithAlterId(PRODUCT_CUSTOMER_ALTERID),
      workspaceId,
    });
  } else {
    console.log(
      'Request Payload Customers Group: ',
      tallyCustomersGroupRequestPayload
    );
    customerGroupsResponse =
      //@ts-ignore
      await window.electron.getCustomerGroups({
        hostname,
        xmlReqData: tallyCustomersGroupRequestPayload,
      });

    console.log('customerGroupsResponse: ', customerGroupsResponse);

    console.log(
      'Request Payload Customers(Ledger): ',
      getTallyCustomerWithDateRange(fromDate, toDate)
    );

    //@ts-ignore
    customersResponse = await window.electron.getCustomers({
      hostname,
      xmlReqData: getTallyCustomerWithDateRange(fromDate, toDate),
      workspaceId,
    });
    console.log('customersResponse: ', customersResponse);
  }

  toast.success('Successfully fetched Customers from Tally');

  return {
    customerGroupsResponse,
    customersResponse,
  };
};
