import { toast } from 'react-toastify';
import { tallyInvoicesGroupRequestPayload } from '../helpers/constants';
import {
  getTallyVoucherAlterIdsWithinDateRange,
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

    voucherTypeNames =  extractVoucherTypesForParents(voucherGroupsResponse);
    console.log('voucherTypeNames1', voucherTypeNames);

    console.log('voucherGroupsResponse: ', voucherGroupsResponse);

    console.log(
      'Request Payload Vouchers: ',
      getTallyVouchersWithAlterId(VOUCHERS_ALTERID,voucherTypeNames)
    );
    //@ts-ignore
    vouchersResponse = await window.electron.getVouchers({
      hostname,
      xmlReqData: getTallyVouchersWithAlterId(VOUCHERS_ALTERID,voucherTypeNames),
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
    
    voucherTypeNames =  extractVoucherTypesForParents(voucherGroupsResponse);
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
                ranges[i]?.end?.toString()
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
                ranges[i]?.end?.toString()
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
    const voucherTypeElements = Array.from(xmlDoc.getElementsByTagName('VOUCHERTYPE'));

    const allowedParents = new Set(['SALES', 'CREDIT NOTE', 'DEBIT NOTE', 'RECEIPT']);

    const voucherTypeNames: string[] = [];

    const parentChildMap = new Map<string, string[]>();

    voucherTypeElements.forEach((element) => {
      const name = element.getAttribute('NAME');
      const parent = element.getElementsByTagName('PARENT')[0]?.textContent ?? '';

      if (name) {
        if (parent) {
          if (!parentChildMap.has(parent)) {
            parentChildMap.set(parent, []);
          }
          parentChildMap.get(parent)!.push(name);
        }
      }
    });

    const visitedParents = new Set<string>();

    const collectVoucherTypes = (parent: string) => {
      if (visitedParents.has(parent)) {
        return;
      }
      visitedParents.add(parent);

      if (parentChildMap.has(parent)) {
        parentChildMap.get(parent)!.forEach((child) => {
          voucherTypeNames.push(child);
          collectVoucherTypes(child);
        });
      }
    };

    allowedParents.forEach((parent) => {
      if (parentChildMap.has(parent)) {
        voucherTypeNames.push(parent);
        collectVoucherTypes(parent);
      }
    });

    return voucherTypeNames;
  } catch (error) {
    console.error('Error parsing XML with DOMParser: ', error);
    return [];
  }
};











