import { toast } from 'react-toastify';
import {
  getTallyVoucherProductsWithAlterId,
  getTallyVoucherProductsWithDateRange,
} from '../helpers/tally-voucher-product-payload';
import moment from 'moment';

interface TallyAPIVoucherProductsProps {
 VOUCHER_PRODUCTS_ALTERID: string;
  hostname: string;
  workspaceId: string;
  fromDate: string;
  toDate: string;
}

export const TallyAPIVoucherProducts = async ({
  VOUCHER_PRODUCTS_ALTERID,
  hostname,
  workspaceId,
  fromDate,
}: TallyAPIVoucherProductsProps) => {
  let voucherProductsResponse = null;
  console.log("fromDate",fromDate);
  const newFromDate = moment(fromDate).subtract(1, 'days').format('YYYYMMDD'); 

  console.log(
    'Request Payload voucherProducts(Stock Items): ',
    getTallyVoucherProductsWithDateRange(newFromDate)
  );

  //@ts-ignore
  voucherProductsResponse = await window.electron.getVoucherStockItems({
    hostname,
    xmlReqData: getTallyVoucherProductsWithDateRange(newFromDate),
    workspaceId,
  });

  // console.log('voucherProductsResponse: ', voucherProductsResponse);

  return { voucherProductsResponse };
};

