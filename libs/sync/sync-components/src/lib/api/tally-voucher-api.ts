import { toast } from 'react-toastify';
import {
  tallyInvoicesGroupRequestPayload,
  tallyCustomersGroupRequestPayload,
  replaceSpecialCharsForNameTags,
} from '../helpers/constants';
import {
  getTallyVoucherAlterIdsWithinDateRange,
  getTallyVoucherAlterIdsWithinDateRangeAfter,
  getTallyVouchersWithAlterId,
  getTallyVouchersWithinAlterIds,
} from '../helpers/tally-voucher-payload';
import { getTallyTrailBalanceWithDateRange } from '../helpers/tally-customer-payload';
import {
  replaceXmlSpecialCharacters,
  extractLedgerNamesFromVouchers,
  addTrialBalanceTags,
  addVoucherTags,
  combineCustomerGroupsAndTrialBalance,
  replaceSpecialCharacters,
} from '../helpers/xml-helpers';

const hasVoucher = (response: string) =>
  response &&
  /<COLLECTION[^>]*>([\s\S]*?)<\/COLLECTION>/.test(response) &&
  /<VOUCHER\b[^>]*>/.test(
    response.match(/<COLLECTION[^>]*>([\s\S]*?)<\/COLLECTION>/)?.[1] || ''
  );

const hasLedger = (response: string) =>
  response &&
  /<COLLECTION[^>]*>([\s\S]*?)<\/COLLECTION>/.test(response) &&
  /<(LEDGERNAME|LEDGER)\b[^>]*>/.test(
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
  voucherStartDate?: string;
}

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
  voucherStartDate?: string;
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
  voucherStartDate,
}: TallyVoucherAPIProps) => {
  let voucherGroupsResponse = null;
  let vouchersResponse = null;
  let voucherTypeNames = null;
  let voucherGroupsResponseafter = null;
  let uploadedBatches = 0;

  const ledgerNamesSet = new Set<string>();

  // @ts-ignore
  const preferences = await window.electron?.getPreferences();
  // @ts-ignore
  let pref = preferences;

  try {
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
        workspaceId: pref?.userData?.workspaceId,
        companyGuid: companyGuid || preferences?.settings?.companyGuidPrev,
      });

      voucherGroupsResponseafter =
        //@ts-ignore
        await window.electron.getVoucherAlterIdsAfter({
          hostname,
          xmlReqData: getTallyVoucherAlterIdsWithinDateRangeAfter(
            VOUCHERS_ALTERID,
            companyName || preferences?.settings?.companyNamePrev
          ),
          workspaceId: pref?.userData?.workspaceId,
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
      voucherTypeNames = replaceSpecialCharacters(
        extractVoucherTypesForParents(voucherGroupsResponse)
      );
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
            const currentPref = await window.electron?.getPreferences();
            // @ts-ignore
            await window.electron?.setPreferences({
              ...currentPref,
              settings: {
                ...currentPref?.settings,
                totalBatches: ranges.length,
                uploadedBatches: uploadedBatches,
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
                voucherTypeNames,
                companyName || preferences?.settings?.companyNamePrev
              ),
              workspaceId: pref?.userData?.workspaceId,
              companyName:
                companyName || preferences?.settings?.companyNamePrev,
              companyGuid:
                companyGuid || preferences?.settings?.companyGuidPrev,
            });
            if (vouchersResponse) {
              vouchersResponse = await replaceXmlSpecialCharacters(
                vouchersResponse
              );
              vouchersResponse = addVoucherTags(vouchersResponse);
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
                    combinedXmlData += `<DATA_${
                      index + 1
                    }>${dataContent}</DATA_${index + 1}>`;
                  }
                }
              });

              combinedXmlData += `</BODY></ENVELOPE>`;

              console.log('Uploading chunk...');
              console.log('combinedXmlData: ', combinedXmlData);

              if (hasVoucher(vouchersResponse)) {
                console.log('hasVoucher', hasVoucher(vouchersResponse));

                const batchLedgerNames =
                  extractLedgerNamesFromVouchers(vouchersResponse);
                batchLedgerNames.forEach((ledgerName) => {
                  ledgerNamesSet.add(ledgerName);
                });
                console.log('Ledger names set size:', ledgerNamesSet.size);

                await uploadVoucherDataCallback(combinedXmlData);
                // toast.success(`Successfully uploaded batch ${i + 1} of ${ranges.length}.`);

                uploadedBatches++;
              } else {
                console.log(
                  'No valid voucher data found in response, skipping upload for this batch'
                );
                continue;
              }

              // @ts-ignore
              if (!(ranges.start === ranges.end && ranges.length === 1)) {
                // @ts-ignore
                const currentPref = await window.electron?.getPreferences();
                // @ts-ignore
                await window.electron?.setPreferences({
                  ...currentPref,
                  settings: {
                    ...currentPref?.settings,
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
      voucherTypeNames = replaceSpecialCharacters(
        extractVoucherTypesForParents(voucherGroupsResponse)
      );
      console.log('voucherTypeNames2', voucherTypeNames);

      console.log('voucherGroupsResponse: ', voucherGroupsResponse);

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
      const vouchersAlterIdsResponse = await window.electron.getVoucherAlterIds(
        {
          hostname,
          xmlReqData: getTallyVoucherAlterIdsWithinDateRange(
            fromDate,
            toDate,
            companyName || preferences?.settings?.companyNamePrev
          ),
          workspaceId: pref?.userData?.workspaceId,
          companyGuid: companyGuid || preferences?.settings?.companyGuidPrev,
        }
      );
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
            //@ts-ignore
            pref = await window.electron?.getPreferences();
            // @ts-ignore
            if (!(ranges.start === ranges.end && ranges.length === 1)) {
              // @ts-ignore
              const currentPref = await window.electron?.getPreferences();
              // @ts-ignore
              await window.electron?.setPreferences({
                ...currentPref,
                settings: {
                  ...currentPref?.settings,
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

              console.log(
                'Calling Tally API - Get voucher data within alterIds'
              );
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
                  voucherTypeNames,
                  companyName || preferences?.settings?.companyNamePrev
                ),
                workspaceId: pref?.userData?.workspaceId,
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
                    combinedXmlData += `<DATA_${
                      index + 1
                    }>${dataContent}</DATA_${index + 1}>`;
                  }
                }
              });

              combinedXmlData += `</BODY></ENVELOPE>`;

              console.log('Uploading chunk...');
              console.log('combinedXmlData: ', combinedXmlData);

              if (hasVoucher(vouchersResponse)) {
                const batchLedgerNames =
                  extractLedgerNamesFromVouchers(vouchersResponse);
                batchLedgerNames.forEach((ledgerName) => {
                  ledgerNamesSet.add(ledgerName);
                });
                console.log('Ledger names set size:', ledgerNamesSet.size);

                await uploadVoucherDataCallback(combinedXmlData);
                // toast.success(`Successfully uploaded batch ${i + 1} of ${ranges.length}.`);

                uploadedBatches++;
              } else {
                console.log(
                  'No valid voucher data found in response, skipping upload for this batch'
                );
                continue;
              }

              //@ts-ignore
              pref = await window.electron?.getPreferences();
              // @ts-ignore
              if (!(ranges.start === ranges.end && ranges.length === 1)) {
                // @ts-ignore
                const currentPref = await window.electron?.getPreferences();
                // @ts-ignore
                await window.electron?.setPreferences({
                  ...currentPref,
                  settings: {
                    ...currentPref?.settings,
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
      vouchersResponse = addVoucherTags(vouchersResponse);
      console.log('vouchersResponseAfterReplacement', vouchersResponse);
    }

    if (voucherGroupsResponse) {
      voucherGroupsResponse = await replaceXmlSpecialCharacters(
        voucherGroupsResponse
      );
      console.log(
        'voucherGroupsResponseAfterReplacement',
        voucherGroupsResponse
      );
    }

    let trialBalanceResponse = null;
    let customerGroupsResponse = null;
    if (ledgerNamesSet.size > 0) {
      console.log('Total ledger names collected:', ledgerNamesSet.size);

      console.log('Making customer groups call...');
      console.log(
        'Request Payload Customer Groups: ',
        tallyCustomersGroupRequestPayload(
          companyName || preferences?.settings?.companyNamePrev
        )
      );

      //@ts-ignore
      customerGroupsResponse = await window.electron.getCustomerGroups({
        hostname,
        xmlReqData: tallyCustomersGroupRequestPayload(
          companyName || preferences?.settings?.companyNamePrev
        ),
        workspaceId: pref?.userData?.workspaceId,
        companyGuid: companyGuid || preferences?.settings?.companyGuidPrev,
      });
      console.log('customerGroupsResponse: ', customerGroupsResponse);

      if (customerGroupsResponse) {
        customerGroupsResponse = await replaceXmlSpecialCharacters(
          customerGroupsResponse
        );
        console.log(
          'customerGroupsResponseAfterReplacement',
          customerGroupsResponse
        );
      }

      let trialBalanceDate;

      if (
        VOUCHERS_ALTERID &&
        VOUCHERS_ALTERID !== undefined &&
        VOUCHERS_ALTERID > '0'
      ) {
        trialBalanceDate = new Date().toISOString().split('T')[0];
        console.log(
          'Using current date for trial balance (VOUCHER_ALTERID exists):',
          trialBalanceDate
        );
      } else {
        trialBalanceDate =
          voucherStartDate || new Date().toISOString().split('T')[0];
        console.log(
          'Using voucherStartDate or current date for trial balance:',
          trialBalanceDate
        );
      }

      const ledgerNames = Array.from(ledgerNamesSet);
      console.log('Calling Trial Balance API with date:', trialBalanceDate);
      console.log('Using ledger names:', ledgerNames);

      const trailBalancePayload = getTallyTrailBalanceWithDateRange(
        trialBalanceDate,
        trialBalanceDate,
        ledgerNames,
        companyName || preferences?.settings?.companyNamePrev
      );

      console.log('trailBalancePayload: ', trailBalancePayload);

      //@ts-ignore
      trialBalanceResponse = await window.electron.getTrailBalance({
        hostname,
        xmlReqData: trailBalancePayload,
        workspaceId: pref?.userData?.workspaceId,
      });
      console.log('trialBalanceResponse: ', trialBalanceResponse);

      if (trialBalanceResponse) {
        trialBalanceResponse = await replaceSpecialCharsForNameTags(
          trialBalanceResponse
        );
        console.log(
          'trialBalanceResponseAfterReplacement',
          trialBalanceResponse
        );

        if (hasLedger(trialBalanceResponse)) {
          const modifiedTrialBalanceResponse = addTrialBalanceTags(
            trialBalanceResponse,
            trialBalanceDate
          );
          console.log(
            'Modified trial balance response with tags:',
            modifiedTrialBalanceResponse
          );

          const combinedResponse = combineCustomerGroupsAndTrialBalance(
            customerGroupsResponse,
            modifiedTrialBalanceResponse
          );
          console.log('Combined response:', combinedResponse);

          await uploadVoucherDataCallback(combinedResponse);
        } else {
          console.log('Empty trial balance response...');
        }
      }
    } else {
      console.log(
        'No ledger names collected from voucher processing, skipping trial balance call'
      );
    }

    return {
      voucherGroupsResponse,
      vouchersResponse,
      trialBalanceResponse: null,
    };
  } catch (error) {
    console.error('Error in voucher sync:', error);
    // @ts-ignore
    const pref = await window.electron?.getPreferences();
    // @ts-ignore
    await window.electron?.setPreferences({
      ...pref,
      settings: {
        ...pref?.settings,
        totalBatches: '0',
        uploadedBatches: '0',
      },
    });
    return {
      voucherGroupsResponse: null,
      vouchersResponse: null,
      trialBalanceResponse: null,
    };
  }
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
