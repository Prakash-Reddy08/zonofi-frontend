import { toast } from 'react-toastify';
import { tallyInvoicesGroupRequestPayload } from '../helpers/constants';
import {
  getTallyVoucherAlterIdsWithinDateRange,
  getTallyVouchersWithAlterId,
  getTallyVouchersWithinAlterIds,
} from '../helpers/tally-voucher-payload';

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

    console.log('voucherGroupsResponse: ', voucherGroupsResponse);

    console.log(
      'Request Payload Vouchers: ',
      getTallyVouchersWithAlterId(VOUCHERS_ALTERID)
    );
    //@ts-ignore
    vouchersResponse = await window.electron.getVouchers({
      hostname,
      xmlReqData: getTallyVouchersWithAlterId(VOUCHERS_ALTERID),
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

        let chunks = Math.round(numberOfAlterIds / interval);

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
