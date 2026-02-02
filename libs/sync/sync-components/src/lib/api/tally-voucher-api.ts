import { toast } from 'react-toastify';
import {
  tallyInvoicesGroupRequestPayload,
  extractVoucherTypesForParents,
  generateRanges,
} from '../helpers/constants';
import {
  getTallyVoucherAlterIdsWithinDateRange,
  getTallyVoucherAlterIdsWithinDateRangeAfter,
  getTallyVouchersWithAlterId,
  getTallyVouchersWithinAlterIds,
} from '../helpers/tally-voucher-payload';
import {
  replaceXmlSpecialCharacters,
  extractLedgerNamesFromVouchers,
  addVoucherTags,
  replaceSpecialCharacters,
  sanitizeCompanyName,
} from '../helpers/xml-helpers';
import { getMappedWorkspaceId } from '../helpers/workspace-helpers';

const hasVoucher = (response: string) =>
  response &&
  /<COLLECTION[^>]*>([\s\S]*?)<\/COLLECTION>/.test(response) &&
  /<VOUCHER\b[^>]*>/.test(
    response.match(/<COLLECTION[^>]*>([\s\S]*?)<\/COLLECTION>/)?.[1] || ''
  );

interface TallyVoucherAPIProps {
  VOUCHERS_ALTERID?: string | number | null;
  hostname: string;
  workspaceId: string;
  fromDate: string;
  toDate: string;
  uploadVoucherDataCallback: (data: any) => Promise<any>;
  voucherInterval: number;
  companyName?: string;
  companyGuid?: string;
  startDate?: string;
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
  startDate,
}: TallyVoucherAPIProps) => {
  let voucherGroupsResponse = null;
  let vouchersResponse = null;
  let voucherTypeNames = null;
  let voucherGroupsResponseafter = null;
  let uploadedBatches = 0;

  // @ts-ignore
  const preferences = await window.electron?.getPreferences();
  // @ts-ignore
  let pref = preferences;

  try {
    const resolvedCompanyName =
      companyName || preferences?.settings?.companyNamePrev;
    const replacedCompanyName = sanitizeCompanyName(resolvedCompanyName || '');
    const companies = Array.isArray(preferences?.settings?.companies)
      ? preferences.settings.companies
      : [];
    const companySettings =
      companies.find((company: any) => company?.name === resolvedCompanyName) ||
      {};
    const resolvedVoucherAlterId =
      VOUCHERS_ALTERID ??
      companySettings?.alterIds?.mapping?.voucher_alterid ??
      companySettings?.alterIds?.mapping?.temp_vouchers_alterid;

    // Get mapped workspaceId for the company
    const defaultWorkspaceId =
      preferences?.userData?.workspaceId || workspaceId;
    const mappedWorkspaceId = await getMappedWorkspaceId(
      resolvedCompanyName || '',
      defaultWorkspaceId
    );

    if (Number(resolvedVoucherAlterId) > 0) {
      const alterIdValue = String(resolvedVoucherAlterId);
      console.log(
        'Request Payload Invoices Group: ',
        tallyInvoicesGroupRequestPayload(replacedCompanyName)
      );
      //@ts-ignore
      voucherGroupsResponse = await window.electron.getInvoices({
        hostname,
        xmlReqData: tallyInvoicesGroupRequestPayload(replacedCompanyName),
        workspaceId: mappedWorkspaceId,
        companyGuid: companyGuid || preferences?.settings?.companyGuidPrev,
      });

      voucherGroupsResponseafter =
        //@ts-ignore
        await window.electron.getVoucherAlterIdsAfter({
          hostname,
          xmlReqData: getTallyVoucherAlterIdsWithinDateRangeAfter(
            alterIdValue,
            replacedCompanyName
          ),
          workspaceId: mappedWorkspaceId,
          companyGuid: companyGuid || preferences?.settings?.companyGuidPrev,
        });
      console.log(
        'voucherGroupsResponseafter',
        getTallyVoucherAlterIdsWithinDateRangeAfter(
          alterIdValue,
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
              workspaceId: mappedWorkspaceId,
              companyName: replacedCompanyName,
              companyGuid:
                companyGuid || preferences?.settings?.companyGuidPrev,
            });
            if (vouchersResponse) {
              vouchersResponse =
                await replaceXmlSpecialCharacters(vouchersResponse);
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
                console.log('hasVoucher', hasVoucher(vouchersResponse));

                await uploadVoucherDataCallback(combinedXmlData);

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
          workspaceId: mappedWorkspaceId,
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
                workspaceId: mappedWorkspaceId,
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

                // Update batch counts for the specific company in companies array
                const companies = Array.isArray(
                  currentPref?.settings?.companies
                )
                  ? currentPref.settings.companies
                  : [];

                const updatedCompanies = companies.map((company: any) => {
                  if (
                    company?.name === companyName &&
                    company?.guid === companyGuid
                  ) {
                    return {
                      ...company,
                      totalBatches: ranges.length,
                      uploadedBatches: uploadedBatches,
                    };
                  }
                  return company;
                });

                // @ts-ignore
                await window.electron?.setPreferences({
                  ...currentPref,
                  settings: {
                    ...currentPref?.settings,
                    companies: updatedCompanies,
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
