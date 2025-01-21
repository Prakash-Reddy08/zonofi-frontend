import { tallyInvoicesGroupRequestPayload } from '../helpers/constants';
import {
  getTallyVoucherAlterIdsWithinDateRange,
  getTallyVouchersWithAlterId,
  getTallyVouchersWithDateRange,
} from '../helpers/tally-voucher-payload';

interface TallyVoucherAPIProps {
  VOUCHERS_ALTERID: string;
  hostname: string;
  workspaceId: string;
  fromDate: string;
  toDate: string;
}

export const TallyVoucherAPI = async ({
  VOUCHERS_ALTERID,
  hostname,
  workspaceId,
  fromDate,
  toDate,
}: TallyVoucherAPIProps) => {
  let voucherGroupsResponse = null;
  let vouchersResponse = null;

  if (VOUCHERS_ALTERID && VOUCHERS_ALTERID !== undefined) {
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
    // console.log(
    //   'Request Payload Invoices Group: ',
    //   tallyInvoicesGroupRequestPayload
    // );

    // //@ts-ignore
    // voucherGroupsResponse = await window.electron.getInvoices({
    //   hostname,
    //   xmlReqData: tallyInvoicesGroupRequestPayload,
    // });

    // console.log('voucherGroupsResponse: ', voucherGroupsResponse);

    console.log(
      'Request Payload VouchersAlterIds: ',
      getTallyVoucherAlterIdsWithinDateRange(fromDate, toDate)
    );

    //@ts-ignore
    const vouchersAlterIdsResponse = await window.electron.getVoucherAlterIds({
      hostname,
      xmlReqData: getTallyVoucherAlterIdsWithinDateRange(fromDate, toDate),
    });
    console.log('vouchersAlterIdsResponse: ', vouchersAlterIdsResponse);

    // console.log(
    //   'Request Payload Vouchers: ',
    //   getTallyVouchersWithDateRange(fromDate, toDate)
    // );

    // //@ts-ignore
    // vouchersResponse = await window.electron.getVouchers({
    //   hostname,
    //   xmlReqData: getTallyVouchersWithDateRange(fromDate, toDate),
    //   workspaceId,
    // });
    // console.log('vouchersResponse: ', vouchersResponse);
  }

  return {
    voucherGroupsResponse,
    vouchersResponse,
  };
};
