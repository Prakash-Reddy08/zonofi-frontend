import { toast } from 'react-toastify';
import {
  tallyInvoicesGroupRequestPayload,
  tallyCustomersGroupRequestPayload,
  replaceSpecialCharsForNameTags,
  extractVoucherTypesForParents,
  generateRanges,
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
  combineCustomerGroupsAndMultipleTrialBalances,
  replaceSpecialCharacters,
  sanitizeCompanyName,
  updateLedgerNamesByDateFromVouchers,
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
  const ledgerNamesByDate = new Map<string, Set<string>>();
  let customerGroupsResponse: any = null;

  // @ts-ignore
  const preferences = await window.electron?.getPreferences();
  // @ts-ignore
  let pref = preferences;

  try {
    const resolvedCompanyName =
      companyName || preferences?.settings?.companyNamePrev;
    const replacedCompanyName = sanitizeCompanyName(resolvedCompanyName || '');
    const handleBatchUpload = async (
      vouchersResp: string,
      combinedXmlData: string
    ) => {
      if (!hasVoucher(vouchersResp)) {
        console.log(
          'No valid voucher data found in response, skipping upload for this batch'
        );
        return;
      }

      console.log('hasVoucher', hasVoucher(vouchersResp));

      const batchLedgerNames = extractLedgerNamesFromVouchers(vouchersResp);
      batchLedgerNames.forEach((ledgerName: string) => {
        ledgerNamesSet.add(ledgerName);
      });

      const batchCustomerSet = new Set<string>(batchLedgerNames);

      const batchLedgerNamesByDate = new Map<string, Set<string>>();
      updateLedgerNamesByDateFromVouchers(
        vouchersResp,
        batchCustomerSet,
        batchLedgerNamesByDate
      );

      await uploadVoucherDataCallback(combinedXmlData);

      const allModifiedTrialBalanceResponses: string[] = [];

      for (const [voucherDate, customersForDate] of batchLedgerNamesByDate) {
        const ledgerNames = Array.from(customersForDate);

        if (ledgerNames.length === 0) {
          console.log(
            `Skipping voucher date ${voucherDate} - no customers found for this date (batch)`
          );
          continue;
        }

        const trailBalancePayload = getTallyTrailBalanceWithDateRange(
          voucherDate,
          voucherDate,
          ledgerNames,
          replacedCompanyName
        );

        console.log('trailBalancePayload (batch): ', trailBalancePayload);

        //@ts-ignore
        let trialBalanceResponseForDate = await window.electron.getTrailBalance(
          {
            hostname,
            xmlReqData: trailBalancePayload,
            workspaceId: pref?.userData?.workspaceId,
          }
        );
        console.log(
          `trialBalanceResponse for ${voucherDate} (batch): `,
          trialBalanceResponseForDate
        );

        if (trialBalanceResponseForDate) {
          trialBalanceResponseForDate = await replaceSpecialCharsForNameTags(
            trialBalanceResponseForDate
          );

          if (hasLedger(trialBalanceResponseForDate)) {
            const modifiedTrialBalanceResponse = addTrialBalanceTags(
              trialBalanceResponseForDate,
              voucherDate
            );
            console.log(
              `Modified trial balance response with tags for ${voucherDate} (batch):`,
              modifiedTrialBalanceResponse
            );

            allModifiedTrialBalanceResponses.push(modifiedTrialBalanceResponse);
          } else {
            console.log(
              `Empty trial balance response (no ledgers) for ${voucherDate} (batch)...`
            );
          }
        } else {
          console.log(
            `No trialBalanceResponse returned for voucher date ${voucherDate} (batch)`
          );
        }
      }

      if (allModifiedTrialBalanceResponses.length > 0) {
        if (!customerGroupsResponse) {
          //@ts-ignore
          customerGroupsResponse = await window.electron.getCustomerGroups({
            hostname,
            xmlReqData: tallyCustomersGroupRequestPayload(replacedCompanyName),
            workspaceId: pref?.userData?.workspaceId,
            companyGuid: companyGuid || preferences?.settings?.companyGuidPrev,
          });
          if (customerGroupsResponse) {
            customerGroupsResponse = await replaceXmlSpecialCharacters(
              customerGroupsResponse
            );
          }
        }

        if (customerGroupsResponse) {
          const combinedResponse =
            combineCustomerGroupsAndMultipleTrialBalances(
              customerGroupsResponse,
              allModifiedTrialBalanceResponses
            );
          console.log('Uploading combined trial balance response (batch)...');
          await uploadVoucherDataCallback(combinedResponse);
        }
      }

      for (const [date, setForDate] of batchLedgerNamesByDate) {
        if (!ledgerNamesByDate.has(date)) {
          ledgerNamesByDate.set(date, new Set(Array.from(setForDate)));
        } else {
          const existing = ledgerNamesByDate.get(date)!;
          for (const n of setForDate) existing.add(n);
        }
      }

      uploadedBatches++;
    };
    if (
      VOUCHERS_ALTERID &&
      VOUCHERS_ALTERID !== undefined &&
      VOUCHERS_ALTERID > '0'
    ) {
      console.log(
        'Request Payload Invoices Group: ',
        tallyInvoicesGroupRequestPayload(replacedCompanyName)
      );
      //@ts-ignore
      voucherGroupsResponse = await window.electron.getInvoices({
        hostname,
        xmlReqData: tallyInvoicesGroupRequestPayload(replacedCompanyName),
        workspaceId: pref?.userData?.workspaceId,
        companyGuid: companyGuid || preferences?.settings?.companyGuidPrev,
      });

      voucherGroupsResponseafter =
        //@ts-ignore
        await window.electron.getVoucherAlterIdsAfter({
          hostname,
          xmlReqData: getTallyVoucherAlterIdsWithinDateRangeAfter(
            VOUCHERS_ALTERID,
            replacedCompanyName
          ),
          workspaceId: pref?.userData?.workspaceId,
          companyGuid: companyGuid || preferences?.settings?.companyGuidPrev,
        });
      console.log(
        'voucherGroupsResponseafter',
        getTallyVoucherAlterIdsWithinDateRangeAfter(
          VOUCHERS_ALTERID,
          replacedCompanyName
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

      if (minId === 0 && maxId === 0) {
        //@ts-ignore
        await window.electron.voucherNumbersReset();
        console.log(
          'No voucher data found: minAlterId and maxAlterId are both 0'
        );
        return {
          voucherGroupsResponse: null,
          vouchersResponse: null,
          trialBalanceResponse: null,
        };
      }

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
                replacedCompanyName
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
                replacedCompanyName
              ),
              workspaceId: pref?.userData?.workspaceId,
              companyName: replacedCompanyName,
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
              /<COLLECTION[^>]*>([\s\S]*?)<\/COLLECTION>/.test(
                vouchersResponse
              ) &&
              vouchersResponse
                .match(/<COLLECTION[^>]*>([\s\S]*?)<\/COLLECTION>/)?.[1]
                ?.trim().length > 0
            ) {
              let combinedXmlData = `<ENVELOPE><BODY>`;

              groupAndVoucherResponses.forEach((res: any, index: number) => {
                if (res) {
                  const dataContent = res
                    .match(/<DATA[^>]*>([\s\S]*?)<\/DATA>/)?.[1]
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
                await handleBatchUpload(vouchersResponse, combinedXmlData);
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
      console.log('companyNameVoucher', replacedCompanyName);
      console.log(
        'Request Payload Invoices Group: ',
        tallyInvoicesGroupRequestPayload(replacedCompanyName)
      );

      //@ts-ignore
      voucherGroupsResponse = await window.electron.getInvoices({
        hostname,
        xmlReqData: tallyInvoicesGroupRequestPayload(replacedCompanyName),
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
          replacedCompanyName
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
            replacedCompanyName
          ),
          workspaceId: pref?.userData?.workspaceId,
          companyGuid: companyGuid || preferences?.settings?.companyGuidPrev,
        }
      );
      console.log('vouchersAlterIdsResponse: ', vouchersAlterIdsResponse);

      if (vouchersAlterIdsResponse) {
        let minId = vouchersAlterIdsResponse?.minAlterId;
        let maxId = vouchersAlterIdsResponse?.maxAlterId;

        if (minId === 0 && maxId === 0) {
          //@ts-ignore
          await window.electron.voucherNumbersReset();
          console.log(
            'No voucher data found: minAlterId and maxAlterId are both 0'
          );
          return {
            voucherGroupsResponse: null,
            vouchersResponse: null,
            trialBalanceResponse: null,
          };
        }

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
                  replacedCompanyName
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
                  replacedCompanyName
                ),
                workspaceId: pref?.userData?.workspaceId,
                companyName: replacedCompanyName,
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
                    .match(/<DATA[^>]*>([\s\S]*?)<\/DATA>/)?.[1]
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
                await handleBatchUpload(vouchersResponse, combinedXmlData);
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
