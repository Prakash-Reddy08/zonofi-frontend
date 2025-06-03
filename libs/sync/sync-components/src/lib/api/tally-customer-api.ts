import { tallyCustomersGroupRequestPayload } from '../helpers/constants';
import {
  getTallyCustomerWithDateRange,
  getTallyCustomersWithAlterId,
} from '../helpers/tally-customer-payload';
import { toast } from 'react-toastify';
import { replaceXmlSpecialCharacters } from '../helpers/xml-helpers';

interface TallyCustomerAPIProps {
  CUSTOMER_ALTERID: string;
  hostname: string;
  workspaceId: string;
  fromDate: string;
  toDate: string;
}

export const TallyCustomerAPI = async ({
  CUSTOMER_ALTERID,
  hostname,
  workspaceId,
  fromDate,
  toDate,
}: TallyCustomerAPIProps) => {
  console.log('TallyCustomerAPIcalled');
  let customerGroupsResponse = null;
  let customersResponse = null;
  let groupNames = null;
  if (
    CUSTOMER_ALTERID &&
    CUSTOMER_ALTERID !== undefined &&
    CUSTOMER_ALTERID > '0'
  ) {
    console.log(
      'Request Payload Customers Group: ',
      tallyCustomersGroupRequestPayload
    );
    //@ts-ignore
    customerGroupsResponse = await window.electron.getCustomerGroups({
      hostname,
      xmlReqData: tallyCustomersGroupRequestPayload,
    });
    console.log('customerGroupsResponse', customerGroupsResponse);

    groupNames = await extractGroupNames(customerGroupsResponse);
    console.log('groupNames', groupNames);

    console.log(
      'Request Payload Customers(Ledger): ',
      getTallyCustomersWithAlterId(CUSTOMER_ALTERID)
    );
    //@ts-ignore
    customersResponse = await window.electron.getCustomers({
      hostname,
      xmlReqData: getTallyCustomersWithAlterId(CUSTOMER_ALTERID),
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

    groupNames = await extractGroupNames(customerGroupsResponse);
    console.log(
      'Request Payload Customers(Ledger): ',
      getTallyCustomerWithDateRange(fromDate, toDate)
      // getTallyCustomerWithDateRange(fromDate, toDate)
    );

    //@ts-ignore
    customersResponse = await window.electron.getCustomers({
      hostname,
      xmlReqData: getTallyCustomerWithDateRange(fromDate, toDate),
      workspaceId,
    });
    if (customersResponse) {
      customersResponse = await replaceXmlSpecialCharacters(customersResponse);
    }
    console.log('customersResponseAfter Replacement: ', customersResponse);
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
