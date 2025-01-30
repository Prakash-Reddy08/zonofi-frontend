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
//     const temp = `<ENVELOPE>
// <HEADER>
//   <VERSION>1</VERSION>
//   <STATUS>1</STATUS>
// </HEADER>
// <BODY>
//   <DESC>
//   <CMPINFO>
//     <COMPANY>0</COMPANY>
//     <GROUP>0</GROUP>
//     <LEDGER>0</LEDGER>
//     <COSTCATEGORY>0</COSTCATEGORY>
//     <COSTCENTRE>0</COSTCENTRE>
//     <GODOWN>0</GODOWN>
//     <STOCKGROUP>0</STOCKGROUP>
//     <STOCKCATEGORY>0</STOCKCATEGORY>
//     <STOCKITEM>0</STOCKITEM>
//     <VOUCHERTYPE>0</VOUCHERTYPE>
//     <CURRENCY>0</CURRENCY>
//     <UNIT>0</UNIT>
//     <BUDGET>0</BUDGET>
//     <CLIENTRULE>0</CLIENTRULE>
//     <SERVERRULE>0</SERVERRULE>
//     <STATE>0</STATE>
//     <TDSRATE>0</TDSRATE>
//     <TAXCLASSIFICATION>0</TAXCLASSIFICATION>
//     <STCATEGORY>0</STCATEGORY>
//     <DEDUCTEETYPE>0</DEDUCTEETYPE>
//     <ATTENDANCETYPE>0</ATTENDANCETYPE>
//     <FBTCATEGORY>0</FBTCATEGORY>
//     <FBTASSESSEETYPE>0</FBTASSESSEETYPE>
//     <TARIFFCLASSIFICATION>0</TARIFFCLASSIFICATION>
//     <EXCISEDUTYCLASSIFICATION>0</EXCISEDUTYCLASSIFICATION>
//     <SERIALNUMBER>0</SERIALNUMBER>
//     <ADJUSTMENTCLASSIFICATION>0</ADJUSTMENTCLASSIFICATION>
//     <INCOMETAXSLAB>0</INCOMETAXSLAB>
//     <INCOMETAXCLASSIFICATION>0</INCOMETAXCLASSIFICATION>
//     <LBTCLASSIFICATION>0</LBTCLASSIFICATION>
//     <TAXUNIT>0</TAXUNIT>
//     <RETURNMASTER>0</RETURNMASTER>
//     <GSTCLASSIFICATION>0</GSTCLASSIFICATION>
//     <VOUCHERNUMBERSERIES>0</VOUCHERNUMBERSERIES>
//     <VOUCHER>0</VOUCHER>
//   </CMPINFO>
//   </DESC>
//   <DATA>
//   <COLLECTION ISMSTDEPTYPE="Yes" MSTDEPTYPE="1024">
//     <VOUCHERTYPE NAME="APPROVAL" RESERVEDNAME="">
//       <PARENT TYPE="String">SALES ORDER</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="Attendance" RESERVEDNAME="Attendance">
//       <PARENT TYPE="String">Attendance</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="Barcode Printing" RESERVEDNAME="">
//       <PARENT TYPE="String">PURCHASE</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="BRANCH POS" RESERVEDNAME="">
//       <PARENT TYPE="String">SALES</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="CASH TOWER (C)" RESERVEDNAME="">
//       <PARENT TYPE="String">SALES</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="BRANCH POS123" RESERVEDNAME="">
//       <PARENT TYPE="String">BRANCH POS</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="CONTRA" RESERVEDNAME="Contra">
//       <PARENT TYPE="String">CONTRA</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="Hi" RESERVEDNAME="Credit Note">
//       <PARENT TYPE="String">CREDIT NOTE</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="Hello" RESERVEDNAME="Credit Note">
//       <PARENT TYPE="String">Hi</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="CREDIT TOWER (CR)" RESERVEDNAME="">
//       <PARENT TYPE="String">SALES</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="debit1" RESERVEDNAME="Debit Note">
//       <PARENT TYPE="String">DEBIT NOTE</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="debit2" RESERVEDNAME="Debit Note">
//       <PARENT TYPE="String">debit1</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="DELIVERY NOTE" RESERVEDNAME="Delivery Note">
//       <PARENT TYPE="String">DELIVERY NOTE</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="(GC) CASH ASSOCIATION" RESERVEDNAME="">
//       <PARENT TYPE="String">SALES</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="(GCR) CREDIT ASSOCIATION" RESERVEDNAME="">
//       <PARENT TYPE="String">SALES</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="GST PURCHASE" RESERVEDNAME="">
//       <PARENT TYPE="String">PURCHASE</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="JOB WORK IN ORDER" RESERVEDNAME="Job Work In Order">
//       <PARENT TYPE="String">JOB WORK IN ORDER</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="JOB WORK OUT ORDER" RESERVEDNAME="Job Work Out Order">
//       <PARENT TYPE="String">JOB WORK OUT ORDER</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="JOURNAL" RESERVEDNAME="Journal">
//       <PARENT TYPE="String">JOURNAL</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="MATERIAL IN" RESERVEDNAME="Material In">
//       <PARENT TYPE="String">MATERIAL IN</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="MATERIAL OUT" RESERVEDNAME="Material Out">
//       <PARENT TYPE="String">MATERIAL OUT</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="MEMORANDUM" RESERVEDNAME="Memorandum">
//       <PARENT TYPE="String">MEMORANDUM</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="PAYMENT" RESERVEDNAME="Payment">
//       <PARENT TYPE="String">PAYMENT</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="Payroll" RESERVEDNAME="Payroll">
//       <PARENT TYPE="String">Payroll</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="PHYSICAL STOCK" RESERVEDNAME="Physical Stock">
//       <PARENT TYPE="String">PHYSICAL STOCK</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="Proforma Invoice" RESERVEDNAME="">
//       <PARENT TYPE="String">SALES</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="PURCHASE" RESERVEDNAME="Purchase">
//       <PARENT TYPE="String">PURCHASE</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="PURCHASE ORDER" RESERVEDNAME="Purchase Order">
//       <PARENT TYPE="String">PURCHASE ORDER</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="RCM PURCHASE" RESERVEDNAME="">
//       <PARENT TYPE="String">PURCHASE</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="RECEIPT1" RESERVEDNAME="Receipt">
//       <PARENT TYPE="String">RECEIPT</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="RECEIPT2" RESERVEDNAME="Receipt">
//       <PARENT TYPE="String">RECEIPT1</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="SALES" RESERVEDNAME="Sales">
//       <PARENT TYPE="String">SALES</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="SALES ORDER" RESERVEDNAME="Sales Order">
//       <PARENT TYPE="String">SALES ORDER</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="STOCK JOURNAL" RESERVEDNAME="Stock Journal">
//       <PARENT TYPE="String">STOCK JOURNAL</PARENT>
//     </VOUCHERTYPE>
//     <VOUCHERTYPE NAME="STOCK TRANSFER" RESERVEDNAME="">
//       <PARENT TYPE="String">STOCK JOURNAL</PARENT>
//     </VOUCHERTYPE>
//   </COLLECTION>
//   </DATA>
// </BODY>
// </ENVELOPE>
// `
  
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
    
    // const temp = `<ENVELOPE>
    // <HEADER>
    //   <VERSION>1</VERSION>
    //   <STATUS>1</STATUS>
    // </HEADER>
    // <BODY>
    //   <DESC>
    //   <CMPINFO>
    //     <COMPANY>0</COMPANY>
    //     <GROUP>0</GROUP>
    //     <LEDGER>0</LEDGER>
    //     <COSTCATEGORY>0</COSTCATEGORY>
    //     <COSTCENTRE>0</COSTCENTRE>
    //     <GODOWN>0</GODOWN>
    //     <STOCKGROUP>0</STOCKGROUP>
    //     <STOCKCATEGORY>0</STOCKCATEGORY>
    //     <STOCKITEM>0</STOCKITEM>
    //     <VOUCHERTYPE>0</VOUCHERTYPE>
    //     <CURRENCY>0</CURRENCY>
    //     <UNIT>0</UNIT>
    //     <BUDGET>0</BUDGET>
    //     <CLIENTRULE>0</CLIENTRULE>
    //     <SERVERRULE>0</SERVERRULE>
    //     <STATE>0</STATE>
    //     <TDSRATE>0</TDSRATE>
    //     <TAXCLASSIFICATION>0</TAXCLASSIFICATION>
    //     <STCATEGORY>0</STCATEGORY>
    //     <DEDUCTEETYPE>0</DEDUCTEETYPE>
    //     <ATTENDANCETYPE>0</ATTENDANCETYPE>
    //     <FBTCATEGORY>0</FBTCATEGORY>
    //     <FBTASSESSEETYPE>0</FBTASSESSEETYPE>
    //     <TARIFFCLASSIFICATION>0</TARIFFCLASSIFICATION>
    //     <EXCISEDUTYCLASSIFICATION>0</EXCISEDUTYCLASSIFICATION>
    //     <SERIALNUMBER>0</SERIALNUMBER>
    //     <ADJUSTMENTCLASSIFICATION>0</ADJUSTMENTCLASSIFICATION>
    //     <INCOMETAXSLAB>0</INCOMETAXSLAB>
    //     <INCOMETAXCLASSIFICATION>0</INCOMETAXCLASSIFICATION>
    //     <LBTCLASSIFICATION>0</LBTCLASSIFICATION>
    //     <TAXUNIT>0</TAXUNIT>
    //     <RETURNMASTER>0</RETURNMASTER>
    //     <GSTCLASSIFICATION>0</GSTCLASSIFICATION>
    //     <VOUCHERNUMBERSERIES>0</VOUCHERNUMBERSERIES>
    //     <VOUCHER>0</VOUCHER>
    //   </CMPINFO>
    //   </DESC>
    //   <DATA>
    //   <COLLECTION ISMSTDEPTYPE="Yes" MSTDEPTYPE="1024">
    //     <VOUCHERTYPE NAME="APPROVAL" RESERVEDNAME="">
    //       <PARENT TYPE="String">SALES ORDER</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="Attendance" RESERVEDNAME="Attendance">
    //       <PARENT TYPE="String">Attendance</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="Barcode Printing" RESERVEDNAME="">
    //       <PARENT TYPE="String">PURCHASE</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="BRANCH POS" RESERVEDNAME="">
    //       <PARENT TYPE="String">SALES</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="CASH TOWER (C)" RESERVEDNAME="">
    //       <PARENT TYPE="String">SALES</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="BRANCH POS123" RESERVEDNAME="">
    //       <PARENT TYPE="String">BRANCH POS</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="CONTRA" RESERVEDNAME="Contra">
    //       <PARENT TYPE="String">CONTRA</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="Hi" RESERVEDNAME="Credit Note">
    //       <PARENT TYPE="String">CREDIT NOTE</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="Hello" RESERVEDNAME="Credit Note">
    //       <PARENT TYPE="String">Hi</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="CREDIT TOWER (CR)" RESERVEDNAME="">
    //       <PARENT TYPE="String">SALES</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="debit1" RESERVEDNAME="Debit Note">
    //       <PARENT TYPE="String">DEBIT NOTE</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="debit2" RESERVEDNAME="Debit Note">
    //       <PARENT TYPE="String">debit1</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="DELIVERY NOTE" RESERVEDNAME="Delivery Note">
    //       <PARENT TYPE="String">DELIVERY NOTE</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="(GC) CASH ASSOCIATION" RESERVEDNAME="">
    //       <PARENT TYPE="String">SALES</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="(GCR) CREDIT ASSOCIATION" RESERVEDNAME="">
    //       <PARENT TYPE="String">SALES</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="GST PURCHASE" RESERVEDNAME="">
    //       <PARENT TYPE="String">PURCHASE</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="JOB WORK IN ORDER" RESERVEDNAME="Job Work In Order">
    //       <PARENT TYPE="String">JOB WORK IN ORDER</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="JOB WORK OUT ORDER" RESERVEDNAME="Job Work Out Order">
    //       <PARENT TYPE="String">JOB WORK OUT ORDER</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="JOURNAL" RESERVEDNAME="Journal">
    //       <PARENT TYPE="String">JOURNAL</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="MATERIAL IN" RESERVEDNAME="Material In">
    //       <PARENT TYPE="String">MATERIAL IN</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="MATERIAL OUT" RESERVEDNAME="Material Out">
    //       <PARENT TYPE="String">MATERIAL OUT</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="MEMORANDUM" RESERVEDNAME="Memorandum">
    //       <PARENT TYPE="String">MEMORANDUM</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="PAYMENT" RESERVEDNAME="Payment">
    //       <PARENT TYPE="String">PAYMENT</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="Payroll" RESERVEDNAME="Payroll">
    //       <PARENT TYPE="String">Payroll</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="PHYSICAL STOCK" RESERVEDNAME="Physical Stock">
    //       <PARENT TYPE="String">PHYSICAL STOCK</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="Proforma Invoice" RESERVEDNAME="">
    //       <PARENT TYPE="String">SALES</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="PURCHASE" RESERVEDNAME="Purchase">
    //       <PARENT TYPE="String">PURCHASE</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="PURCHASE ORDER" RESERVEDNAME="Purchase Order">
    //       <PARENT TYPE="String">PURCHASE ORDER</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="RCM PURCHASE" RESERVEDNAME="">
    //       <PARENT TYPE="String">PURCHASE</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="RECEIPT1" RESERVEDNAME="Receipt">
    //       <PARENT TYPE="String">RECEIPT</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="RECEIPT2" RESERVEDNAME="Receipt">
    //       <PARENT TYPE="String">RECEIPT1</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="SALES" RESERVEDNAME="Sales">
    //       <PARENT TYPE="String">SALES</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="SALES ORDER" RESERVEDNAME="Sales Order">
    //       <PARENT TYPE="String">SALES ORDER</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="STOCK JOURNAL" RESERVEDNAME="Stock Journal">
    //       <PARENT TYPE="String">STOCK JOURNAL</PARENT>
    //     </VOUCHERTYPE>
    //     <VOUCHERTYPE NAME="STOCK TRANSFER" RESERVEDNAME="">
    //       <PARENT TYPE="String">STOCK JOURNAL</PARENT>
    //     </VOUCHERTYPE>
    //   </COLLECTION>
    //   </DATA>
    // </BODY>
    // </ENVELOPE>
    // `;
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











