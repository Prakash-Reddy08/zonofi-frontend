import { toast } from 'react-toastify';
import {
  getTallyProductsWithAlterId,
  getTallyProductsWithDateRange,
} from '../helpers/tally-product-payload';

interface TallyProductAPIProps {
  PRODUCT_ALTERID: string;
  hostname: string;
  workspaceId: string;
  fromDate: string;
  toDate: string;
}

export const TallyProductAPI = async ({
  PRODUCT_ALTERID,
  hostname,
  workspaceId,
  fromDate,
  toDate,
}: TallyProductAPIProps) => {
  // toast.info('Initiated fetching Products from Tally');

  let productsResponse = null;
  if (PRODUCT_ALTERID && PRODUCT_ALTERID !== undefined && PRODUCT_ALTERID > '0') {
    console.log(
      'Request Payload Products(Stock Items): ',
      getTallyProductsWithAlterId(PRODUCT_ALTERID)
    );
    //@ts-ignore
    productsResponse = await window.electron.getStockItems({
      hostname,
      xmlReqData: getTallyProductsWithAlterId(PRODUCT_ALTERID),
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
