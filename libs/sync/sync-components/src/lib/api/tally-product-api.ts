import { toast } from 'react-toastify';
import {
  getTallyProductsWithAlterId,
  getTallyProductsWithDateRange,
} from '../helpers/tally-product-payload';
import {
  replaceXmlSpecialCharacters,
  addStockItemTags,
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

  let productsResponse = null;
  if (
    PRODUCT_ALTERID &&
    PRODUCT_ALTERID !== undefined &&
    PRODUCT_ALTERID > '0'
  ) {
    const xmlPayload = getTallyProductsWithAlterId(
      PRODUCT_ALTERID,
      companyName || pref?.settings?.companyNamePrev
    );
    console.log('Request Payload Products(Stock Items): ', xmlPayload);
    //@ts-ignore
    productsResponse = await window.electron.getStockItems({
      hostname,
      xmlReqData: xmlPayload,
      workspaceId: pref?.userData?.workspaceId,
      companyName: companyName || pref?.settings?.companyNamePrev,
    });
  } else {
    // @ts-ignore
    const pref = await window.electron?.getPreferences();
    const xmlPayload = getTallyProductsWithDateRange(
      fromDate,
      toDate,
      companyName || pref?.settings?.companyName
    );
    console.log('Request Payload Products(Stock Items): ', xmlPayload);

    //@ts-ignore
    productsResponse = await window.electron.getStockItems({
      hostname,
      xmlReqData: xmlPayload,
      workspaceId: pref?.userData?.workspaceId,
      companyName: companyName || pref?.settings?.companyNamePrev,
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
