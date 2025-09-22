import { toast } from 'react-toastify';
import {
  getTallyProductsWithAlterId,
  getTallyProductsWithDateRange,
} from '../helpers/tally-product-payload';
import {
  replaceXmlSpecialCharacters,
  addStockItemTags,
  sanitizeCompanyName,
  replaceSpecialCharacters,
} from '../helpers/xml-helpers';

interface TallyProductAPIProps {
  PRODUCT_ALTERID: string;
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
  // toast.info('Initiated fetching Products from Tally');
  // @ts-ignore
  const pref = await window.electron?.getPreferences();
  const resolvedCompanyName = companyName || pref?.settings?.companyNamePrev;
  const replacedCompanyName = sanitizeCompanyName(resolvedCompanyName || '');
  const excludeStockGroup = Array.isArray(pref?.settings?.excludeStockGroup)
    ? replaceSpecialCharacters(pref.settings.excludeStockGroup).map((item) => {
        return item.toLowerCase().includes('primary') ? `&#4; ${item}` : item;
      })
    : [];
  console.log('exclude stock groups', excludeStockGroup);
  let productsResponse = null;
  if (
    PRODUCT_ALTERID &&
    PRODUCT_ALTERID !== undefined &&
    PRODUCT_ALTERID > '0'
  ) {
    const xmlPayload = getTallyProductsWithAlterId(
      PRODUCT_ALTERID,
      replacedCompanyName,
      excludeStockGroup
    );
    console.log('Request Payload Products(Stock Items): ', xmlPayload);
    //@ts-ignore
    productsResponse = await window.electron.getStockItems({
      hostname,
      xmlReqData: xmlPayload,
      workspaceId: pref?.userData?.workspaceId,
      companyName: replacedCompanyName,
    });
  } else {
    // @ts-ignore
    const prefs = await window.electron?.getPreferences();
    const resolvedCompanyName = companyName || prefs?.settings?.companyNamePrev;
    const replacedCompanyNames = sanitizeCompanyName(resolvedCompanyName || '');
    const xmlPayload = getTallyProductsWithDateRange(
      fromDate,
      toDate,
      replacedCompanyNames,
      excludeStockGroup
    );
    console.log('Request Payload Products(Stock Items): ', xmlPayload);

    //@ts-ignore
    productsResponse = await window.electron.getStockItems({
      hostname,
      xmlReqData: xmlPayload,
      workspaceId: pref?.userData?.workspaceId,
      companyName: replacedCompanyNames,
    });
    console.log('productsResponse: ', productsResponse);
  }

  if (productsResponse) {
    productsResponse = await replaceXmlSpecialCharacters(productsResponse);
    productsResponse = addStockItemTags(productsResponse);
  }
  console.log('productsResponseAfterReplacement', productsResponse);

  // toast.success('Successfully fetched Products from Tally');

  return { productsResponse };
};
