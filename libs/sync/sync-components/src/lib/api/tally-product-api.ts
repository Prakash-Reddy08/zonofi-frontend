import { toast } from 'react-toastify';
import {
  getTallyProductsWithAlterId,
  getTallyProductsWithDateRange,
} from '../helpers/tally-product-payload';

interface TallyProductAPIProps {
  PRODUCT_CUSTOMER_ALTERID: string;
  hostname: string;
  workspaceId: string;
  fromDate: string;
  toDate: string;
}

export const TallyProductAPI = async ({
  PRODUCT_CUSTOMER_ALTERID,
  hostname,
  workspaceId,
  fromDate,
  toDate,
}: TallyProductAPIProps) => {
  // toast.info('Initiated fetching Products from Tally');

  let productsResponse = null;
  if (PRODUCT_CUSTOMER_ALTERID && PRODUCT_CUSTOMER_ALTERID !== undefined) {
    console.log(
      'Request Payload Products(Stock Items): ',
      getTallyProductsWithAlterId(PRODUCT_CUSTOMER_ALTERID)
    );
    //@ts-ignore
    productsResponse = await window.electron.getStockItems({
      hostname,
      xmlReqData: getTallyProductsWithAlterId(PRODUCT_CUSTOMER_ALTERID),
      workspaceId,
    });
  } else {
    console.log(
      'Request Payload Products(Stock Items): ',
      getTallyProductsWithDateRange(fromDate, toDate)
    );

    //@ts-ignore
    productsResponse = await window.electron.getStockItems({
      hostname,
      xmlReqData: getTallyProductsWithDateRange(fromDate, toDate),
      workspaceId,
    });
    console.log('productsResponse: ', productsResponse);
  }

  // toast.success('Successfully fetched Products from Tally');

  return { productsResponse };
};
