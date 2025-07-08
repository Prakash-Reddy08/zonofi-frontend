import { toast } from 'react-toastify';
import {
  getTallyVoucherProducts,
  getTallyVoucherProductsWithAlterId,
  getTallyVoucherProductsWithDateRange,
} from '../helpers/tally-voucher-product-payload';
import moment from 'moment';
import {
  replaceXmlSpecialCharacters,
  addStockItemTags,
} from '../helpers/xml-helpers';

interface TallyAPIVoucherProductsProps {
  VOUCHERS_PRODUCTS_ALTERID: string;
  hostname: string;
  workspaceId: string;
  fromDate: string;
  toDate: string;
  companyName?: string;
  companyGuid?: string;
}

export const TallyAPIVoucherProducts = async ({
  VOUCHERS_PRODUCTS_ALTERID,
  hostname,
  workspaceId,
  fromDate,
  toDate,
  companyName,
  companyGuid,
}: TallyAPIVoucherProductsProps) => {
  // @ts-ignore
  const pref = await window.electron?.getPreferences();
  let voucherProductsResponse = null;
  console.log('fromDate', fromDate);
  const newFromDate = moment(fromDate).subtract(1, 'days').format('YYYYMMDD');

  const getVoucherProductsRequestPayload = getTallyVoucherProducts(
    newFromDate,
    VOUCHERS_PRODUCTS_ALTERID,
    companyName || pref?.settings?.companyNamePrev
  );

  console.log(
    'Request Payload voucherProducts(Stock Items): ',
    getVoucherProductsRequestPayload
  );

  //@ts-ignore
  voucherProductsResponse = await window.electron.getVoucherStockItems({
    hostname,
    xmlReqData: getVoucherProductsRequestPayload,
    workspaceId,
    companyGuid: companyGuid || pref?.settings?.companyGuidPrev,
  });
  if (voucherProductsResponse) {
    voucherProductsResponse = await replaceXmlSpecialCharacters(
      voucherProductsResponse
    );
    voucherProductsResponse = addStockItemTags(voucherProductsResponse);
  }
  return { voucherProductsResponse };
};
