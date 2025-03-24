import { toast } from 'react-toastify';
import {
  getTallyVoucherProductsWithAlterId,
  getTallyVoucherProductsWithDateRange,
} from '../helpers/tally-voucher-product-payload';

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
  toDate,
}: TallyAPIVoucherProductsProps) => {

  let voucherProductsResponse = null;
  if (VOUCHER_PRODUCTS_ALTERID && VOUCHER_PRODUCTS_ALTERID !== undefined && VOUCHER_PRODUCTS_ALTERID > '0') {
    console.log(
      'Request Payload Products(Stock Items): ',
      getTallyVoucherProductsWithAlterId(VOUCHER_PRODUCTS_ALTERID)
    );
    //@ts-ignore
    voucherProductsResponse = await window.electron.getVoucherStockItems({
      hostname,
      xmlReqData: getTallyVoucherProductsWithAlterId(VOUCHER_PRODUCTS_ALTERID),
      workspaceId,
    });
  } else {
    console.log(
      'Request Payload voucherProducts(Stock Items): ',
      getTallyVoucherProductsWithDateRange(fromDate)
    );

    //@ts-ignore
    voucherProductsResponse = await window.electron.getVoucherStockItems({
      hostname,
      xmlReqData: getTallyVoucherProductsWithDateRange(fromDate),
      workspaceId,
    });
    console.log('voucherProductsResponse: ', voucherProductsResponse);
  }


  return { voucherProductsResponse };
};
