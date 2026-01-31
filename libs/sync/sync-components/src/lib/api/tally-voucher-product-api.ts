import { toast } from 'react-toastify';
import {
  getTallyVoucherProductsWithAlterId,
  getTallyVoucherProductsWithDateRange,
} from '../helpers/tally-voucher-product-payload';
import moment from 'moment';
import {
  replaceXmlSpecialCharacters,
  addStockItemTags,
  sanitizeCompanyName,
  replaceSpecialCharacters,
  extractExcludedStockGroupNames,
} from '../helpers/xml-helpers';
import { getTallyStockGroups } from '../helpers/tally-product-payload';
import { getMappedWorkspaceId } from '../helpers/workspace-helpers';

interface TallyAPIVoucherProductsProps {
  VOUCHERS_PRODUCTS_ALTERID?: string | number | null;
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
  const companies = Array.isArray(pref?.settings?.companies)
    ? pref.settings.companies
    : [];
  const companySettings =
    companies.find((company: any) => company?.name === resolvedCompanyName) ||
    {};
  const resolvedVoucherProductAlterId =
    VOUCHERS_PRODUCTS_ALTERID ??
    companySettings?.alterIds?.mapping?.voucher_product_alterid ??
    companySettings?.alterIds?.mapping?.temp_voucher_products_alterid;

  console.log('resolvedVoucherProductAlterId', resolvedVoucherProductAlterId);
  console.log('companySettings', companySettings);
  console.log('VOUCHERS_PRODUCTS_ALTERID', VOUCHERS_PRODUCTS_ALTERID);
  let voucherProductsResponse = null;
  console.log('fromDate', fromDate);
  const newFromDate = moment(fromDate).subtract(1, 'years').format('YYYYMMDD');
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

  let stockGroupResponse: any = null;
  try {
    //@ts-ignore
    stockGroupResponse = await window.electron.getStockGroups({
      hostname,
      xmlReqData: getTallyStockGroups(replacedCompanyName),
    });
    console.log('xmlReqData', getTallyStockGroups(replacedCompanyName));
    console.log('stockGroupResponse', stockGroupResponse);
  } catch (e) {
    console.log('StockGroup pre-call failed (non-blocking):', e);
  }
  const childrenOfExcluded = extractExcludedStockGroupNames(
    stockGroupResponse,
    excludedStockGroups
  );
  const childrenOfExcludedSanitized =
    replaceSpecialCharacters(childrenOfExcluded);

  const unique = new Set<string>([
    ...excludedStockGroups,
    ...childrenOfExcludedSanitized,
  ]);
  const finalExcluded = Array.from(unique);

  // Get mapped workspaceId for the company
  const defaultWorkspaceId = pref?.userData?.workspaceId || workspaceId;
  const mappedWorkspaceId = await getMappedWorkspaceId(
    resolvedCompanyName || '',
    defaultWorkspaceId
  );

  if (Number(resolvedVoucherProductAlterId) > 0) {
    const alterIdValue = String(resolvedVoucherProductAlterId);
    console.log(
      'Request Payload voucherProducts(Stock Items) with AlterId: ',
      getTallyVoucherProductsWithAlterId(
        alterIdValue,
        replacedCompanyName,
        finalExcluded
      )
    );
    console.log('mappedWorkspaceId', mappedWorkspaceId);

    //@ts-ignore
    voucherProductsResponse = await window.electron.getVoucherStockItems({
      hostname,
      xmlReqData: getTallyVoucherProductsWithAlterId(
        alterIdValue,
        replacedCompanyName,
        finalExcluded
      ),
      workspaceId: mappedWorkspaceId,
      companyGuid: replacedCompanyName,
    });
  } else {
    console.log(
      'Request Payload voucherProducts(Stock Items) with DateRange: ',
      getTallyVoucherProductsWithDateRange(
        newFromDate,
        replacedCompanyName,
        finalExcluded
      )
    );

    //@ts-ignore
    voucherProductsResponse = await window.electron.getVoucherStockItems({
      hostname,
      xmlReqData: getTallyVoucherProductsWithDateRange(
        newFromDate,
        replacedCompanyName,
        finalExcluded
      ),
      workspaceId: mappedWorkspaceId,
      companyGuid: replacedCompanyName,
    });
  }
  if (voucherProductsResponse) {
    voucherProductsResponse = await replaceXmlSpecialCharacters(
      voucherProductsResponse
    );
    voucherProductsResponse = addStockItemTags(voucherProductsResponse);
  }
  return { voucherProductsResponse };
};
