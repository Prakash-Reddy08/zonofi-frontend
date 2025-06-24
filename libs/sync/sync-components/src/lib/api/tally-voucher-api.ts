import { toast } from 'react-toastify';
import { tallyInvoicesGroupRequestPayload } from '../helpers/constants';
import {
  getTallyVoucherAlterIdsWithinDateRange,
  getTallyVoucherAlterIdsWithinDateRangeAfter,
  getTallyVouchersWithAlterId,
  getTallyVouchersWithinAlterIds,
} from '../helpers/tally-voucher-payload';
import { replaceXmlSpecialCharacters } from '../helpers/xml-helpers';

const hasVoucher = (response: string) =>
  response &&
  /<COLLECTION[^>]*>([\s\S]*?)<\/COLLECTION>/.test(response) &&
  /<VOUCHER\b[^>]*>/.test(
    response.match(/<COLLECTION[^>]*>([\s\S]*?)<\/COLLECTION>/)?.[1] || ''
  );

interface TallyVoucherAPIProps {
  VOUCHERS_ALTERID: string;
  hostname: string;
  workspaceId: string;
  fromDate: string;
  toDate: string;
  uploadVoucherDataCallback: (data: any) => Promise<any>;
  voucherInterval: number;
  companyName?: string;
  companyGuid?: string;
}

export const TallyVoucherAPI = async ({
  VOUCHERS_ALTERID,
  hostname,
  workspaceId,
  fromDate,
  toDate,
  uploadVoucherDataCallback,
  voucherInterval,
  companyName,
  companyGuid,
}: TallyVoucherAPIProps) => {
  let voucherGroupsResponse = null;
  let vouchersResponse = null;
  let voucherTypeNames = null;
  let voucherGroupsResponseafter = null;
  let uploadedBatches = 0;

  // @ts-ignore
  let pref;
  // @ts-ignore
  const preferences = await window.electron?.getPreferences();

  if (
    VOUCHERS_ALTERID &&
    VOUCHERS_ALTERID !== undefined &&
    VOUCHERS_ALTERID > '0'
  ) {
    // toast.info('Initiated fetching Invoices from Tally');
    console.log(
      'Request Payload Invoices Group: ',
      tallyInvoicesGroupRequestPayload(
        companyName || preferences?.settings?.companyNamePrev
      )
    );
    //@ts-ignore
    voucherGroupsResponse = await window.electron.getInvoices({
      hostname,
      xmlReqData: tallyInvoicesGroupRequestPayload(
        companyName || preferences?.settings?.companyNamePrev
      ),
      workspaceId,
      companyGuid: companyGuid || preferences?.settings?.companyGuidPrev,
    });

    //@ts-ignore
    voucherGroupsResponseafter = await window.electron.getVoucherAlterIdsAfter({
      hostname,
      xmlReqData: getTallyVoucherAlterIdsWithinDateRangeAfter(
        VOUCHERS_ALTERID,
        companyName || preferences?.settings?.companyNamePrev
      ),
      workspaceId,
      companyGuid: companyGuid || preferences?.settings?.companyGuidPrev,
    });
    console.log(
      'voucherGroupsResponseafter',
      getTallyVoucherAlterIdsWithinDateRangeAfter(
        VOUCHERS_ALTERID,
        companyName || preferences?.settings?.companyNamePrev
      )
    );
    console.log('voucherGroupsResponseafter1', voucherGroupsResponseafter);
    voucherTypeNames = extractVoucherTypesForParents(voucherGroupsResponse);
    console.log('voucherTypeNames1', voucherTypeNames);

    console.log('voucherGroupsResponse: ', voucherGroupsResponse);

    let minId = voucherGroupsResponseafter?.minAlterId;
    let maxId = voucherGroupsResponseafter?.maxAlterId;

    let numberOfAlterIds = maxId - minId + 1;

    if (numberOfAlterIds > 0) {
      let interval = voucherInterval || 5000;
      let chunks = Math.ceil(numberOfAlterIds / interval);

      if (chunks > 0) {
        let ranges = generateRanges(minId, maxId, interval);
        console.log('Alter Id Ranges to be fetched: ', ranges);
        // toast.info(`Total ${ranges.length} batches generated for processing.`);

        //@ts-ignore
        pref = await window.electron?.getPreferences();
        // @ts-ignore
        if (!(ranges.start === ranges.end && ranges.length === 1)) {
          // @ts-ignore
          await window.electron?.setPreferences({
            ...pref,
            settings: {
              ...pref?.settings,
              totalBatches: ranges.length,
              uploadedBatches: 0,
            },
          });
        }

        for (let i = 0; i < ranges?.length; i++) {
          console.log(
            'Request Payload Vouchers: ',
            getTallyVouchersWithinAlterIds(
              ranges[i]?.start?.toString(),
              ranges[i]?.end?.toString(),
              voucherTypeNames,
              companyName || preferences?.settings?.companyNamePrev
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
            companyName: companyName || preferences?.settings?.companyNamePrev,
            companyGuid: companyGuid || preferences?.settings?.companyGuidPrev,
          });
          if (vouchersResponse) {
            vouchersResponse = await replaceXmlSpecialCharacters(
              vouchersResponse
            );
          }
          console.log('vouchersResponse: ', vouchersResponse);

          let groupAndVoucherResponses = [
            voucherGroupsResponse,
            vouchersResponse,
          ];

          if (
            vouchersResponse?.length !== 0 &&
            /<COLLECTION[^>]*>([\s\S]*?)<\/COLLECTION>/s.test(
              vouchersResponse
            ) &&
            vouchersResponse
              .match(/<COLLECTION[^>]*>([\s\S]*?)<\/COLLECTION>/s)?.[1]
              ?.trim().length > 0
          ) {
            let combinedXmlData = `<ENVELOPE><BODY>`;

            groupAndVoucherResponses.forEach((res: any, index: number) => {
              if (res) {
                const dataContent = res
                  .match(/<DATA[^>]*>(.*?)<\/DATA>/s)?.[1]
                  ?.trim();
                if (dataContent && dataContent.length > 0) {
                  combinedXmlData += `<DATA_${index + 1}>${dataContent}</DATA_${
                    index + 1
                  }>`;
                }
              }
            });

            combinedXmlData += `</BODY></ENVELOPE>`;

            console.log('Uploading chunk...');
            console.log('combinedXmlData: ', combinedXmlData);

            if (hasVoucher(vouchersResponse)) {
              console.log('hasVoucher', hasVoucher(vouchersResponse));
              await uploadVoucherDataCallback(combinedXmlData);
              // toast.success(`Successfully uploaded batch ${i + 1} of ${ranges.length}.`);

              uploadedBatches++;
            } else {
              console.log(
                'No valid voucher data found in response, skipping upload'
              );
              return null;
            }

            // @ts-ignore
            if (!(ranges.start === ranges.end && ranges.length === 1)) {
              // @ts-ignore
              await window.electron?.setPreferences({
                settings: {
                  totalBatches: ranges.length,
                  uploadedBatches: uploadedBatches,
                },
              });
            }
          }
        }
      }
    }
  } else {
    console.log(
      'companyNameVoucher',
      companyName || preferences?.settings?.companyNamePrev
    );
    console.log(
      'Request Payload Invoices Group: ',
      tallyInvoicesGroupRequestPayload(
        companyName || preferences?.settings?.companyNamePrev
      )
    );

    //@ts-ignore
    voucherGroupsResponse = await window.electron.getInvoices({
      hostname,
      xmlReqData: tallyInvoicesGroupRequestPayload(
        companyName || preferences?.settings?.companyNamePrev
      ),
    });

    console.log('voucherGroupsResponse: ', voucherGroupsResponse);
    voucherTypeNames = extractVoucherTypesForParents(voucherGroupsResponse);
    console.log('voucherTypeNames2', voucherTypeNames);

    console.log('voucherGroupsResponse: ', voucherGroupsResponse);

    // toast.info('Initiated fetching Invoices from Tally');

    console.log(
      'Request Payload VouchersAlterIds: ',
      getTallyVoucherAlterIdsWithinDateRange(
        fromDate,
        toDate,
        companyName || preferences?.settings?.companyNamePrev
      )
    );

    console.log('Calling Tally API - Get all voucher alterIds');
    console.log('Waiting for response...');
    console.log(
      'getTallyVoucherAlterIdsWithinDateRange',
      getTallyVoucherAlterIdsWithinDateRange
    );

    //@ts-ignore
    const vouchersAlterIdsResponse = await window.electron.getVoucherAlterIds({
      hostname,
      xmlReqData: getTallyVoucherAlterIdsWithinDateRange(
        fromDate,
        toDate,
        companyName || preferences?.settings?.companyNamePrev
      ),
      workspaceId,
      companyGuid: companyGuid || preferences?.settings?.companyGuidPrev,
    });
    console.log('vouchersAlterIdsResponse: ', vouchersAlterIdsResponse);

    if (vouchersAlterIdsResponse) {
      let minId = vouchersAlterIdsResponse?.minAlterId;
      let maxId = vouchersAlterIdsResponse?.maxAlterId;

      let numberOfAlterIds = maxId - minId + 1;

      if (numberOfAlterIds > 0) {
        let interval = voucherInterval || 5000;
        let chunks = Math.ceil(numberOfAlterIds / interval);

        if (chunks > 0) {
          let ranges = generateRanges(minId, maxId, interval);
          console.log('Alter Id Ranges to be fetched: ', ranges);
          // toast.info(`Total ${ranges.length} batches generated for processing.`);
          //@ts-ignore
          pref = await window.electron?.getPreferences();
          // @ts-ignore
          if (!(ranges.start === ranges.end && ranges.length === 1)) {
            // @ts-ignore
            await window.electron?.setPreferences({
              ...pref,
              settings: {
                ...pref?.settings,
                totalBatches: ranges.length,
                uploadedBatches: 0,
              },
            });
          }

          for (let i = 0; i < ranges?.length; i++) {
            console.log(
              'Request Payload Vouchers: ',
              getTallyVouchersWithinAlterIds(
                ranges[i]?.start?.toString(),
                ranges[i]?.end?.toString(),
                voucherTypeNames,
                companyName || preferences?.settings?.companyNamePrev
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
              companyName: companyName || pref?.settings?.companyNamePrev,
              companyGuid: companyGuid || pref?.settings?.companyGuidPrev,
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

            console.log('Uploading chunk...');
            console.log('combinedXmlData: ', combinedXmlData);

            if (hasVoucher(vouchersResponse)) {
              await uploadVoucherDataCallback(combinedXmlData);
              // toast.success(`Successfully uploaded batch ${i + 1} of ${ranges.length}.`);

              uploadedBatches++;
            } else {
              console.log(
                'No valid voucher data found in response, skipping upload'
              );
              return null;
            }

            //@ts-ignore
            pref = await window.electron?.getPreferences();
            // @ts-ignore
            if (!(ranges.start === ranges.end && ranges.length === 1)) {
              // @ts-ignore
              await window.electron?.setPreferences({
                ...pref,
                settings: {
                  ...pref?.settings,
                  totalBatches: ranges.length,
                  uploadedBatches: uploadedBatches,
                },
              });
            }
          }
        }
      }
    }
  }

  if (vouchersResponse) {
    vouchersResponse = await replaceXmlSpecialCharacters(vouchersResponse);
    console.log('vouchersResponseAfterReplacement', vouchersResponse);
  }

  if (voucherGroupsResponse) {
    voucherGroupsResponse = await replaceXmlSpecialCharacters(
      voucherGroupsResponse
    );
    console.log('voucherGroupsResponseAfterReplacement', voucherGroupsResponse);
  }

  // toast.success('Successfully fetched Vouchers from Tally');

  return { voucherGroupsResponse, vouchersResponse };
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
      'Sales',
      'Credit Note',
      'Debit Note',
      'Receipt',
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
      console.log('parent', parent);
      if (visitedParents.has(parent)) {
        return;
      }
      console.log(`Processing Parent: ${parent}`);
      visitedParents.add(parent);

      const children = parentChildMap.get(parent) || [];
      children.forEach((child) => {
        console.log(`Processing Child: ${child} of Parent: ${parent}`);
        voucherTypeNames.push(child);
        collectVoucherTypes(child);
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
