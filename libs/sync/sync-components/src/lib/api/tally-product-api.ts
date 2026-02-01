import { toast } from 'react-toastify';
import {
  getTallyProductsWithAlterId,
  getTallyProductsWithDateRange,
  getTallyStockGroups,
} from '../helpers/tally-product-payload';
import {
  replaceXmlSpecialCharacters,
  addStockItemTags,
  sanitizeCompanyName,
  replaceSpecialCharacters,
  extractExcludedStockGroupNames,
} from '../helpers/xml-helpers';
import { getMappedWorkspaceId } from '../helpers/workspace-helpers';

interface TallyProductAPIProps {
  PRODUCT_ALTERID?: string | number | null;
  hostname: string;
  workspaceId: string;
  fromDate: string;
  toDate: string;
  companyName?: string;
}

export const TallyProductAPI = async ({
  PRODUCT_ALTERID,
  hostname,
  workspaceId,
  fromDate,
  toDate,
  companyName,
}: TallyProductAPIProps) => {
  const SPECIAL_PREFIX = '&#4;';
  // @ts-ignore
  const pref = await window.electron?.getPreferences();
  const resolvedCompanyName = companyName || pref?.settings?.companyNamePrev;
  const replacedCompanyName = sanitizeCompanyName(resolvedCompanyName || '');
  const companies = Array.isArray(pref?.settings?.companies)
    ? pref.settings.companies
    : [];
  const companySettings =
    companies.find((company: any) => company?.name === resolvedCompanyName) ||
    {};
  const resolvedProductAlterId =
    PRODUCT_ALTERID ??
    companySettings?.alterIds?.mapping?.product_alterid ??
    companySettings?.alterIds?.mapping?.temp_product_alterid;

  // Get mapped workspaceId for the company
  const defaultWorkspaceId = pref?.userData?.workspaceId || workspaceId;
  const mappedWorkspaceId = await getMappedWorkspaceId(
    resolvedCompanyName || '',
    defaultWorkspaceId
  );

  const excludedProductCategories = pref?.settings?.excludedProductCategories
    ? replaceSpecialCharacters(
        pref?.settings?.excludedProductCategories
          .split(',')
          .map((s: string) => s.trim())
      ).map((item) => {
        const isPrimary = item?.toLowerCase().includes('primary');
        return isPrimary ? `${SPECIAL_PREFIX} ${item}` : item;
      })
    : [];
  let productsResponse = null;
  let stockGroupResponse: any = null;
  if (Number(resolvedProductAlterId) > 0) {
    const alterIdValue = String(resolvedProductAlterId);
    // Call stock groups collection before fetching stock items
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
      excludedProductCategories
    );
    const childrenOfExcludedSanitized =
      replaceSpecialCharacters(childrenOfExcluded);

    const unique = new Set<string>([
      ...excludedProductCategories,
      ...childrenOfExcludedSanitized,
    ]);
    const finalExcluded = Array.from(unique);
    const xmlPayload = getTallyProductsWithAlterId(
      alterIdValue,
      replacedCompanyName,
      finalExcluded
    );
    console.log('Request Payload Products(Stock Items): ', xmlPayload);
    //@ts-ignore
    productsResponse = await window.electron.getStockItems({
      hostname,
      xmlReqData: xmlPayload,
      workspaceId: mappedWorkspaceId,
      companyName: replacedCompanyName,
    });
  } else {
    // @ts-ignore
    const prefs = await window.electron?.getPreferences();
    const resolvedCompanyName = companyName || prefs?.settings?.companyNamePrev;
    const replacedCompanyNames = sanitizeCompanyName(resolvedCompanyName || '');
    // Call stock groups collection before fetching stock items
    try {
      //@ts-ignore
      stockGroupResponse = await window.electron.getStockGroups({
        hostname,
        xmlReqData: getTallyStockGroups(replacedCompanyNames),
      });
      console.log('xmlReqData', getTallyStockGroups(replacedCompanyNames));
      console.log('stockGroupResponse', stockGroupResponse);
    } catch (e) {
      console.log('StockGroup pre-call failed (non-blocking):', e);
    }
    const childrenOfExcluded = await extractExcludedStockGroupNames(
      stockGroupResponse,
      excludedProductCategories
    );
    const childrenOfExcludedSanitized =
      replaceSpecialCharacters(childrenOfExcluded);

    console.log('childrenOfExcluded', childrenOfExcluded);
    const unique = new Set<string>([
      ...excludedProductCategories,
      ...childrenOfExcludedSanitized,
    ]);
    const finalExcluded = Array.from(unique);
    console.log('finalExcluded', finalExcluded);
    const xmlPayload = getTallyProductsWithDateRange(
      fromDate,
      toDate,
      replacedCompanyNames,
      finalExcluded
    );
    console.log('Request Payload Products(Stock Items): ', xmlPayload);

    //@ts-ignore
    productsResponse = await window.electron.getStockItems({
      hostname,
      xmlReqData: xmlPayload,
      workspaceId: mappedWorkspaceId,
      companyName: replacedCompanyNames,
    });
    console.log('productsResponse: ', productsResponse);
  }

  if (productsResponse) {
    productsResponse = await replaceXmlSpecialCharacters(productsResponse);
    productsResponse = addStockItemTags(productsResponse);
  }
  console.log('productsResponseAfterReplacement', productsResponse);
  return { productsResponse };
};
