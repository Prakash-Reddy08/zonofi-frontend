import { toast } from 'react-toastify';
import { tallyInvoicesGroupRequestPayload } from '../helpers/constants';
import {
  getTallyVoucherAlterIdsWithinDateRange,
  getTallyVoucherAlterIdsWithinDateRangeAfter,
  getTallyVouchersWithAlterId,
  getTallyVouchersWithinAlterIds,
} from '../helpers/tally-voucher-payload';
// import { mockData } from './mockData';

interface TallyVoucherAPIProps {
  VOUCHERS_ALTERID: string;
  hostname: string;
  workspaceId: string;
  fromDate: string;
  toDate: string;
  uploadVoucherDataCallback: (data: any) => Promise<any>;
  voucherInterval: number;
}

export const TallyVoucherAPI = async ({
  VOUCHERS_ALTERID,
  hostname,
  workspaceId,
  fromDate,
  toDate,
  uploadVoucherDataCallback,
  voucherInterval,
}: TallyVoucherAPIProps) => {
  let voucherGroupsResponse = null;
  let vouchersResponse = null;
  let voucherTypeNames = null;
  let voucherGroupsResponseafter = null;

  if (VOUCHERS_ALTERID && VOUCHERS_ALTERID !== undefined) {
    toast.info('Initiated fetching Invoices from Tally');
    console.log(
      'Request Payload Invoices Group: ',
      tallyInvoicesGroupRequestPayload
    );
    //@ts-ignore
    voucherGroupsResponse = await window.electron.getInvoices({
      hostname,
      xmlReqData: tallyInvoicesGroupRequestPayload,
    });

    //@ts-ignore
    voucherGroupsResponseafter = await window.electron.getVoucherAlterIdsAfter({
      hostname,
      xmlReqData: getTallyVoucherAlterIdsWithinDateRangeAfter(VOUCHERS_ALTERID),
    });
    console.log('voucherGroupsResponseafter',getTallyVoucherAlterIdsWithinDateRangeAfter(VOUCHERS_ALTERID));
    console.log('voucherGroupsResponseafter1',voucherGroupsResponseafter);
    voucherTypeNames = extractVoucherTypesForParents(voucherGroupsResponse);
    console.log('voucherTypeNames1', voucherTypeNames);

    console.log('voucherGroupsResponse: ', voucherGroupsResponse);

      let minId = voucherGroupsResponseafter?.minAlterId;
      let maxId = voucherGroupsResponseafter?.maxAlterId;

      let numberOfAlterIds = maxId - minId;

      if (numberOfAlterIds > 0) {
        let interval = voucherInterval || 5000;

        let chunks = Math.ceil(numberOfAlterIds / interval);

        if (chunks > 0) {
          let ranges = generateRanges(minId, maxId, interval);
          console.log('Alter Id Ranges to be fetched: ', ranges);

          for (let i = 0; i < ranges?.length; i++) {
            console.log(
              'Request Payload Vouchers: ',
              getTallyVouchersWithinAlterIds(
                ranges[i]?.start?.toString(),
                ranges[i]?.end?.toString(),
                voucherTypeNames
              )
            );

            console.log('Calling Tally API - Get voucher data within alterIds');

            console.log(
              `Fetching data with alterId range: ${ranges[i]?.start} to ${ranges[i]?.end}`
            );

            console.log('Waiting for response...');

            //@ts-ignore
            vouchersResponse = await window.electron.getVouchers({
              hostname,
              xmlReqData: getTallyVouchersWithinAlterIds(
                ranges[i]?.start?.toString(),
                ranges[i]?.end?.toString(),
                voucherTypeNames
              ),
              workspaceId,
            });
            console.log('vouchersResponse: ', vouchersResponse);

            let groupAndVoucherResponses = [
              voucherGroupsResponse,
              vouchersResponse,
            ];

            let combinedXmlData = `<ENVELOPE><BODY>`;

            groupAndVoucherResponses.forEach((res: any, index: number) => {
              if (res) {
                const dataContent = res
                  .match(/<DATA[^>]*>(.*?)<\/DATA>/s)?.[1]
                  .trim();
                if (dataContent && dataContent.length > 0) {
                  combinedXmlData += `<DATA_${index + 1}>${dataContent}</DATA_${
                    index + 1
                  }>`;
                }
              }
            });

            combinedXmlData += `</BODY></ENVELOPE>`;

            toast.success('Successfully fetched Invoices from Tally');

            console.log('Uploading chunk...');
            console.log('combinedXmlData: ', combinedXmlData);
            await uploadVoucherDataCallback(combinedXmlData);
          }
        }
    }
    console.log(
      'Request Payload Vouchers: ',
      getTallyVouchersWithAlterId(VOUCHERS_ALTERID, voucherTypeNames)
    );
    //@ts-ignore
    vouchersResponse = await window.electron.getVouchers({
      hostname,
      xmlReqData: getTallyVouchersWithAlterId(
        VOUCHERS_ALTERID, 
        voucherTypeNames
      ),
      workspaceId,
    });

    console.log('vouchersResponse: ', vouchersResponse);
  } else {
    console.log(
      'Request Payload Invoices Group: ',
      tallyInvoicesGroupRequestPayload
    );

    //@ts-ignore
    voucherGroupsResponse = await window.electron.getInvoices({
      hostname,
      xmlReqData: tallyInvoicesGroupRequestPayload,
    });

    voucherTypeNames = extractVoucherTypesForParents(voucherGroupsResponse);
    console.log('voucherTypeNames2', voucherTypeNames);

    console.log('voucherGroupsResponse: ', voucherGroupsResponse);

    toast.info('Initiated fetching Invoices from Tally');

    console.log(
      'Request Payload VouchersAlterIds: ',
      getTallyVoucherAlterIdsWithinDateRange(fromDate, toDate)
    );

    console.log('Calling Tally API - Get all voucher alterIds');

    console.log('Waiting for response...');

    const vouchersAlterIdsResponse: {
      minAlterId: number;
      maxAlterId: number;
      //@ts-ignore
    } = await window.electron.getVoucherAlterIds({
      hostname,
      xmlReqData: getTallyVoucherAlterIdsWithinDateRange(fromDate, toDate),
    });
    console.log('vouchersAlterIdsResponse: ', vouchersAlterIdsResponse);

    if (vouchersAlterIdsResponse) {
      let minId = vouchersAlterIdsResponse?.minAlterId;
      let maxId = vouchersAlterIdsResponse?.maxAlterId;

      let numberOfAlterIds = maxId - minId;

      if (numberOfAlterIds > 0) {
        let interval = voucherInterval || 5000;

        let chunks = Math.ceil(numberOfAlterIds / interval);

        if (chunks > 0) {
          let ranges = generateRanges(minId, maxId, interval);
          console.log('Alter Id Ranges to be fetched: ', ranges);

          for (let i = 0; i < ranges?.length; i++) {
            console.log(
              'Request Payload Vouchers: ',
              getTallyVouchersWithinAlterIds(
                ranges[i]?.start?.toString(),
                ranges[i]?.end?.toString(),
                voucherTypeNames
              )
            );

            console.log('Calling Tally API - Get voucher data within alterIds');

            console.log(
              `Fetching data with alterId range: ${ranges[i]?.start} to ${ranges[i]?.end}`
            );

            console.log('Waiting for response...');

            //@ts-ignore
            vouchersResponse = await window.electron.getVouchers({
              hostname,
              xmlReqData: getTallyVouchersWithinAlterIds(
                ranges[i]?.start?.toString(),
                ranges[i]?.end?.toString(),
                voucherTypeNames
              ),
              workspaceId,
            });
            console.log('vouchersResponse: ', vouchersResponse);

            let groupAndVoucherResponses = [
              voucherGroupsResponse,
              vouchersResponse,
            ];

            let combinedXmlData = `<ENVELOPE><BODY>`;

            groupAndVoucherResponses.forEach((res: any, index: number) => {
              if (res) {
                const dataContent = res
                  .match(/<DATA[^>]*>(.*?)<\/DATA>/s)?.[1]
                  .trim();
                if (dataContent && dataContent.length > 0) {
                  combinedXmlData += `<DATA_${index + 1}>${dataContent}</DATA_${
                    index + 1
                  }>`;
                }
              }
            });

            combinedXmlData += `</BODY></ENVELOPE>`;

            toast.success('Successfully fetched Invoices from Tally');

            console.log('Uploading chunk...');
            console.log('combinedXmlData: ', combinedXmlData);
            await uploadVoucherDataCallback(combinedXmlData);
          }
        }
      }
    }
    return { voucherGroupsResponse: null, vouchersResponse: null };
  }

  return {
    voucherGroupsResponse,
    vouchersResponse,
  };
};

const generateRanges = (start: number, end: number, interval: number) => {
  let ranges = [];
  let currentStart = start;

  while (currentStart <= end) {
    let currentEnd = Math.min(currentStart + interval - 1, end);
    ranges.push({ start: currentStart, end: currentEnd });
    currentStart = currentEnd + 1;
  }

  return ranges;
};

export const extractVoucherTypesForParents = (xmlData: string): string[] => {
  try {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlData, 'text/xml');
    const voucherTypeElements = Array.from(
      xmlDoc.getElementsByTagName('VOUCHERTYPE')
    );

    const allowedParents = new Set([
      'SALES',
      'CREDIT NOTE',
      'DEBIT NOTE',
      'RECEIPT',
    ]);

    const voucherTypeNames: string[] = [];
    const parentChildMap = new Map<string, string[]>();

    // Build the parent-child map
    voucherTypeElements.forEach((element) => {
      const name = element.getAttribute('NAME');
      const parent =
        element.getElementsByTagName('PARENT')[0]?.textContent?.trim() ?? '';

      if (name) {
        if (!parentChildMap.has(parent)) {
          parentChildMap.set(parent, []);
        }
        parentChildMap.get(parent)!.push(name);
      }
    });

    console.log('Parent-Child Map:', Array.from(parentChildMap.entries()));

    const visitedParents = new Set<string>();

    const collectVoucherTypes = (parent: string) => {
      if (visitedParents.has(parent)) {
        return;
      }
      console.log(`Processing Parent: ${parent}`);
      visitedParents.add(parent);

      const children = parentChildMap.get(parent) || [];
      children.forEach((child) => {
        console.log(`Processing Child: ${child} of Parent: ${parent}`);
        collectVoucherTypes(child);
        voucherTypeNames.push(child);
      });
    };

    allowedParents.forEach((parent) => {
      console.log(`Adding Parent: ${parent}`);
      voucherTypeNames.push(parent);
      collectVoucherTypes(parent);
    });

    console.log('Final Voucher Type Names:', voucherTypeNames);
    return voucherTypeNames;
  } catch (error) {
    console.error('Error parsing XML with DOMParser:', error);
    return [];
  }
};

// export const extractVoucherTypesForParents = (xmlData: string): string[] => {
//   try {
//     const parser = new DOMParser();
//     const xmlDoc = parser.parseFromString(xmlData, 'text/xml');
//     const voucherTypeElements = Array.from(
//       xmlDoc.getElementsByTagName('VOUCHERTYPE')
//     );

//     const allowedParents = new Set([
//       'SALES',
//       'CREDIT NOTE',
//       'DEBIT NOTE',
//       'RECEIPT',
//     ]);

//     const voucherTypeNames: string[] = [];
//     const parentChildMap = new Map<string, string[]>();

//     // step 1: Build Parent-Child Map
//     voucherTypeElements.forEach((element) => {
//       const name = element.getAttribute('NAME')?.trim();
//       const parent =
//         element.getElementsByTagName('PARENT')[0]?.textContent?.trim() ?? '';

//       if (name) {
//         if (!parentChildMap.has(parent)) {
//           parentChildMap.set(parent, []);
//         }
//         parentChildMap.get(parent)!.push(name);
//       }
//     });

//     console.log('Parent-Child Map:', Array.from(parentChildMap.entries()));

//     const visitedParents = new Set<string>();

//     // Step 2: Recursive Function to Collect Voucher Types
//     const collectVoucherTypes = (parent: string) => {
//       if (visitedParents.has(parent)) return;
//       visitedParents.add(parent);

//       // Add Parent to the List
//       if (!voucherTypeNames.includes(parent)) {
//         console.log(`Adding Parent: ${parent}`);
//         voucherTypeNames.push(parent);
//       }

//       // Process Children if Parent Exists in Map
//       if (parentChildMap.has(parent)) {
//         parentChildMap.get(parent)!.forEach((child) => {
//           if (!voucherTypeNames.includes(child)) {
//             console.log(`Adding Child: ${child} (Parent: ${parent})`);
//             voucherTypeNames.push(child);
//             collectVoucherTypes(child); // Recursively collect all children
//           }
//         });
//       } else {
//         console.warn(`⚠️ Parent Not Found in Map: ${parent}`);
//       }
//     };

//     //  Step 3: Process Each Allowed Parent
//     allowedParents.forEach((parent) => {
//       collectVoucherTypes(parent); // Ensure both parent & children are included
//     });

//     console.log('Final Voucher Type Names:', voucherTypeNames);
//     return voucherTypeNames;
//   } catch (error) {
//     console.error(' Error parsing XML with DOMParser:', error);
//     return [];
//   }
// };










