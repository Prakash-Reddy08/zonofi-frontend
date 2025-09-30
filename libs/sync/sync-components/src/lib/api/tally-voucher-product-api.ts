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
  sanitizeCompanyName,
  replaceSpecialCharacters,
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
  const SPECIAL_PREFIX = '&#4;';
  const resolvedCompanyName = companyName || pref?.settings?.companyNamePrev;
  const replacedCompanyName = sanitizeCompanyName(resolvedCompanyName || '');
  let voucherProductsResponse = null;
  console.log('fromDate', fromDate);
  const newFromDate = moment(fromDate).subtract(1, 'days').format('YYYYMMDD');
  const excludedStockGroups = pref?.settings?.excludedProductCategories
    ? replaceSpecialCharacters(
        pref?.settings?.excludedProductCategories
          .split(',')
          .map((s: string) => s.trim())
      ).map((item) => {
        const isPrimary = item?.toLowerCase().includes('primary');
        return isPrimary ? `${SPECIAL_PREFIX} ${item}` : item;
      })
    : [];

  console.log(
    'Request Payload voucherProducts(Stock Items): ',
    getTallyVoucherProducts(
      newFromDate,
      VOUCHERS_PRODUCTS_ALTERID,
      replacedCompanyName,
      excludedStockGroups
    )
  );

  //@ts-ignore
  voucherProductsResponse = await window.electron.getVoucherStockItems({
    hostname,
    xmlReqData: getTallyVoucherProducts(
      newFromDate,
      VOUCHERS_PRODUCTS_ALTERID,
      replacedCompanyName,
      excludedStockGroups
    ),
    workspaceId: pref?.userData?.workspaceId,
    companyGuid: replacedCompanyName,
  });
  if (voucherProductsResponse) {
    voucherProductsResponse = await replaceXmlSpecialCharacters(
      voucherProductsResponse
    );
    voucherProductsResponse = addStockItemTags(voucherProductsResponse);
  }
  return { voucherProductsResponse };
};
