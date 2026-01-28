import { GetSalesOrderResponse } from '../../../../sync-store/src/lib/mdm';
import { toMajorCurrency } from '@zonofi/common';

export function getTallyVoucherRequestPayload(alterId: string): string {
  return `
    <ENVELOPE>
        <HEADER>
            <VERSION>1</VERSION>
            <TALLYREQUEST>EXPORT</TALLYREQUEST>
            <TYPE>COLLECTION</TYPE>
            <ID>CUSTOMVOUCHERDATA</ID>
        </HEADER>
        <BODY>
            <DESC>
                <TDL>
                    <TDLMESSAGE>
                        <COLLECTION ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No" ISINTERNAL="No" NAME="CUSTOMVOUCHERDATA">
                            <TYPE>VOUCHER</TYPE>
                            <FETCH>VOUCHERNUMBER,DATE,ISCANCELLED,PARTYNAME,PARTYLEDGERNAME,PARTYGSTIN,CONSIGNEEGSTIN,LEDGERENTRIES.LIST,ALLLEDGERENTRIES,AMOUNT,VCHSTATUSDATE,EFFECTIVEDATE,ALTERID,MASTERID,VOUCHERKEY,VOUCHERRETAINKEY,GUID,BASICSHIPDOCUMENTNO,BASICFINALDESTINATION,BASICSHIPVESSELNO,EICHECKPOST,BILLOFLADINGNO,BILLOFLADINGDATE,BILLOFLADINGDATE,BASICSHIPPEDBY,IRN,IRNACKDATE,GSTREGISTRATION,VOUCHERTYPENAME,CMPGSTREGISTRATIONTYPE,CMPGSTSTATE,NUMBERINGSTYLE,VCHSTATUSTAXUNIT,GSTNATUREOFRETURN</FETCH>
                            <FILTER>Masterfilter</FILTER>
                        </COLLECTION>
                        <SYSTEM TYPE="Formulae" NAME="Masterfilter">$ALTERID > ${alterId}</SYSTEM>
                    </TDLMESSAGE>
                </TDL>
            </DESC>
        </BODY>
    </ENVELOPE>`;
}

export function getTallyStockitemRequestPayload(alterId: string): string {
  return `
    <ENVELOPE>
        <HEADER>
            <VERSION>1</VERSION>
            <TALLYREQUEST>EXPORT</TALLYREQUEST>
            <TYPE>COLLECTION</TYPE>
            <ID>CUSTOMSTOCKITEMCOL</ID>
        </HEADER>
        <BODY>
            <DESC>
                <STATICVARIABLES>
                    <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
                </STATICVARIABLES>
                <TDL>
                    <TDLMESSAGE>
                        <COLLECTION ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No" ISINTERNAL="No" NAME="CUSTOMSTOCKITEMCOL">
                            <TYPE>STOCKITEM</TYPE>
                            <FETCH>NAME,GUID,GSTAPPLICABLE,GSTDETAILS.LIST,ALTERID,MRPDETAILS.LIST,BASEUNITS,ISDELETED,OPENINGBALANCE,OPENINGRATE</FETCH>
                            <FILTER>Masterfilter</FILTER>
                        </COLLECTION>
                        <SYSTEM TYPE="Formulae" NAME="Masterfilter">$ALTERID > ${alterId}</SYSTEM>
                    </TDLMESSAGE>
                </TDL>
            </DESC>
        </BODY>
    </ENVELOPE>`;
}

export function getTallyCustomerRequestPayload(
  alterId: string,
  companyName?: string
): string {
  return `
    <ENVELOPE>
        <HEADER>
            <VERSION>1</VERSION>
            <TALLYREQUEST>EXPORT</TALLYREQUEST>
            <TYPE>COLLECTION</TYPE>
            <ID>CUSTOMERDATA</ID>
        </HEADER>
        <BODY>
            <DESC>
                <STATICVARIABLES>
                    <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
                    ${
                      companyName
                        ? `<SVCURRENTCOMPANY>${companyName}</SVCURRENTCOMPANY>`
                        : ''
                    }
                </STATICVARIABLES>
                <TDL>
                    <TDLMESSAGE>
                        <COLLECTION ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No" ISINTERNAL="No" NAME="CUSTOMERDATA">
                            <TYPE>LEDGER</TYPE>
                            <FETCH>NAME,PARENT,GUID,PARTYGSTIN,BILLCREDITPERIOD,LEDGERMOBILE,LEDGERCOUNTRYISCODE,ISDELETED,ALTERID,EMAIL,PRIORSTATENAME</FETCH>
                            <FILTER>Masterfilter</FILTER>
                        </COLLECTION>
                        <SYSTEM TYPE="Formulae" NAME="Masterfilter">$ALTERID > ${alterId}</SYSTEM>
                    </TDLMESSAGE>
                </TDL>
            </DESC>
        </BODY>
    </ENVELOPE>`;
}

export function getCustomVoucherDataPayload(
  fromDate: string,
  toDate: string
): string {
  return `
    <ENVELOPE>
        <HEADER>
            <VERSION>1</VERSION>
            <TALLYREQUEST>EXPORT</TALLYREQUEST>
            <TYPE>COLLECTION</TYPE>
            <ID>CUSTOMVOUCHERDATA</ID>
        </HEADER>
        <BODY>
            <DESC>
                <STATICVARIABLES>
                    <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
                    <SVFROMDATE Type="DATE">${fromDate}</SVFROMDATE>
                    <SVTODATE Type="DATE">${toDate}</SVTODATE>
                </STATICVARIABLES>
                <TDL>
                    <TDLMESSAGE>
                        <COLLECTION ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No" ISINTERNAL="No" NAME="CUSTOMVOUCHERDATA">
                            <TYPE>VOUCHER</TYPE>
                            <FETCH>VOUCHERNUMBER,DATE,ISCANCELLED,PARTYNAME,PARTYLEDGERNAME,PARTYGSTIN,CONSIGNEEGSTIN,LEDGERENTRIES.LIST,ALLLEDGERENTRIES,AMOUNT,VCHSTATUSDATE,EFFECTIVEDATE,ALTERID,MASTERID,VOUCHERKEY,VOUCHERRETAINKEY,GUID,BASICSHIPDOCUMENTNO,BASICFINALDESTINATION,BASICSHIPVESSELNO,EICHECKPOST,BILLOFLADINGNO,BILLOFLADINGDATE,BASICSHIPPEDBY,IRN,IRNACKDATE,GSTREGISTRATION,VOUCHERTYPENAME,CMPGSTREGISTRATIONTYPE,CMPGSTSTATE,NUMBERINGSTYLE,VCHSTATUSTAXUNIT,GSTNATUREOFRETURN</FETCH>
                        </COLLECTION>
                    </TDLMESSAGE>
                </TDL>
            </DESC>
        </BODY>
    </ENVELOPE>`;
}

export function getCustomStockItemPayload(
  fromDate: string,
  toDate: string
): string {
  return `
    <ENVELOPE>
        <HEADER>
            <VERSION>1</VERSION>
            <TALLYREQUEST>EXPORT</TALLYREQUEST>
            <TYPE>COLLECTION</TYPE>
            <ID>CUSTOMSTOCKITEMCOL</ID>
        </HEADER>
        <BODY>
            <DESC>
                <STATICVARIABLES>
                    <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
                    <SVFROMDATE Type="DATE">${fromDate}</SVFROMDATE>
                    <SVTODATE Type="DATE">${toDate}</SVTODATE>
                </STATICVARIABLES>
                <TDL>
                    <TDLMESSAGE>
                        <COLLECTION ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No" ISINTERNAL="No" NAME="CUSTOMSTOCKITEMCOL">
                            <TYPE>STOCKITEM</TYPE>
                            <FETCH>NAME,GUID,GSTAPPLICABLE,GSTDETAILS.LIST,ALTERID,MRPDETAILS.LIST,BASEUNITS,ISDELETED,OPENINGBALANCE,OPENINGRATE</FETCH>
                        </COLLECTION>
                    </TDLMESSAGE>
                </TDL>
            </DESC>
        </BODY>
    </ENVELOPE>`;
}

export function getCustomerDataPayload(
  fromDate: string,
  toDate: string,
  companyName?: string
): string {
  return `
    <ENVELOPE>
        <HEADER>
            <VERSION>1</VERSION>
            <TALLYREQUEST>EXPORT</TALLYREQUEST>
            <TYPE>COLLECTION</TYPE>
            <ID>CUSTOMERDATA</ID>
        </HEADER>
        <BODY>
            <DESC>
                <STATICVARIABLES>
                    <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
                    <SVFROMDATE Type="DATE">${fromDate}</SVFROMDATE>
                    <SVTODATE Type="DATE">${toDate}</SVTODATE>
                    ${
                      companyName
                        ? `<SVCURRENTCOMPANY>${companyName}</SVCURRENTCOMPANY>`
                        : ''
                    }
                </STATICVARIABLES>
                <TDL>
                    <TDLMESSAGE>
                        <COLLECTION ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No" ISINTERNAL="No" NAME="CUSTOMERDATA">
                            <TYPE>LEDGER</TYPE>
                            <FETCH>NAME,PARENT,GUID,PARTYGSTIN,BILLCREDITPERIOD,LEDGERMOBILE,LEDGERCOUNTRYISCODE,ISDELETED,ALTERID,EMAIL,PRIORSTATENAME</FETCH>
                        </COLLECTION>
                    </TDLMESSAGE>
                </TDL>
            </DESC>
        </BODY>
    </ENVELOPE>`;
}

// export function getVoucherRegisterPayload(fromDate: string, toDate: string): string {
//     return `
//     <ENVELOPE>
//         <HEADER>
//             <TALLYREQUEST>Export Data</TALLYREQUEST>
//         </HEADER>
//         <BODY>
//             <EXPORTDATA>
//                 <REQUESTDESC>
//                     <REPORTNAME>VoucherRegister</REPORTNAME>
//                     <STATICVARIABLES>
//                         <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
//                         <SVFROMDATE Type="DATE">${fromDate}</SVFROMDATE>
//                         <SVTODATE Type="DATE">${toDate}</SVTODATE>
//                         <DBIncludeFamily>Yes</DBIncludeFamily>
//                     </STATICVARIABLES>
//                 </REQUESTDESC>
//                 <REQUESTDATA/>
//             </EXPORTDATA>
//         </BODY>
//     </ENVELOPE>`;
// }

export const tallyCompaniesRequestPayload = `
<ENVELOPE>
    <HEADER>
        <VERSION>1</VERSION>
        <TALLYREQUEST>Export</TALLYREQUEST>
        <TYPE>Collection</TYPE>
        <ID>List of Companies</ID>
    </HEADER>
    <BODY>
        <DESC>
            <TDL>
                <TDLMESSAGE>
                    <COLLECTION NAME="List of Companies" ISMODIFY="No" ISFIXED="No" ISINITIALIZE="Yes" ISOPTION="No" ISINTERNAL="No">
                        <TYPE>Company</TYPE>
                        <NATIVEMETHOD>Name</NATIVEMETHOD>
                        <NATIVEMETHOD>GUID</NATIVEMETHOD>
                    </COLLECTION>
                </TDLMESSAGE>
            </TDL>
        </DESC>
    </BODY>
</ENVELOPE>`;

export const tallyActiveCompanyRequestPayload = `
<ENVELOPE Action="">
  <HEADER>
    <VERSION>1</VERSION>
    <TALLYREQUEST>EXPORT</TALLYREQUEST>
    <TYPE>COLLECTION</TYPE>
    <ID>CUSTOMCOMPANYCOL</ID>
  </HEADER>
  <BODY>
    <DESC>
      <STATICVARIABLES />
      <TDL>
        <TDLMESSAGE>
          <COLLECTION 
            ISMODIFY="No" 
            ISFIXED="No" 
            ISINITIALIZE="Yes" 
            ISOPTION="No" 
            ISINTERNAL="No" 
            NAME="CUSTOMCOMPANYCOL">
            <TYPE>COMPANY</TYPE>
            <NATIVEMETHOD>NAME</NATIVEMETHOD>
            <NATIVEMETHOD>GUID</NATIVEMETHOD>
            <NATIVEMETHOD>BOOKSFROM</NATIVEMETHOD>
            <NATIVEMETHOD>STARTINGFROM</NATIVEMETHOD>
            <NATIVEMETHOD>COMPANYNUMBER</NATIVEMETHOD>
            <NATIVEMETHOD>ENDINGAT</NATIVEMETHOD>
            <FILTERS>ActiveCompFilt</FILTERS>
          </COLLECTION>
          <SYSTEM TYPE="Formulae" NAME="ActiveCompFilt">$Name = ##SVCURRENTCOMPANY</SYSTEM>
        </TDLMESSAGE>
      </TDL>
    </DESC>
  </BODY>
</ENVELOPE>`;

export const tallyInvoicesGroupRequestPayload = (companyName?: string) => `
<ENVELOPE>
    <HEADER>
        <VERSION>1</VERSION>
        <TALLYREQUEST>Export</TALLYREQUEST>
        <TYPE>Collection</TYPE>
        <ID>VoucherTypeCollection</ID>
    </HEADER>
    <BODY>
        <DESC>
            <STATICVARIABLES>
                <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
                    ${
                      companyName
                        ? `<SVCURRENTCOMPANY>${companyName}</SVCURRENTCOMPANY>`
                        : ''
                    }
            </STATICVARIABLES>
            <TDL>
                <TDLMESSAGE>
                    <COLLECTION NAME="VoucherTypeCollection" ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No">
                        <TYPE>VoucherType</TYPE>
                        <FETCH>PARENT,RESERVEDNAME</FETCH>
                    </COLLECTION>
                </TDLMESSAGE>
            </TDL>
        </DESC>
    </BODY>
</ENVELOPE>`;

// export const tallyCustomersGroupRequestPayload = `
// <ENVELOPE>
//     <HEADER>
//         <VERSION>1</VERSION>
//         <TALLYREQUEST>EXPORT</TALLYREQUEST>
//         <TYPE>COLLECTION</TYPE>
//         <ID>CustomerGroupsCollection</ID>
//     </HEADER>
//     <BODY>
//         <DESC>
//             <STATICVARIABLES>
//                 <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
//             </STATICVARIABLES>
//             <TDL>
//                 <TDLMESSAGE>
//                     <COLLECTION NAME="CustomerGroupsCollection" ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No">
//                         <TYPE>Group</TYPE>
//                         <FILTER>IsCustomerGroup</FILTER>
//                         <FETCH>PARENT</FETCH>
//                     </COLLECTION>
//                     <SYSTEM TYPE="Formulae" NAME="IsCustomerGroup">
//                             $PARENT = "Sundry Debtors"  | $NAME = "Sundry Debtors"
//                     </SYSTEM>
//                 </TDLMESSAGE>
//             </TDL>
//         </DESC>
//     </BODY>
// </ENVELOPE>`;

export const tallyCustomersGroupRequestPayload = (companyName?: string) => `
<ENVELOPE>
    <HEADER>
        <VERSION>1</VERSION>
        <TALLYREQUEST>EXPORT</TALLYREQUEST>
        <TYPE>COLLECTION</TYPE>
        <ID>CustomerGroupsCollection</ID>
    </HEADER>
    <BODY>
        <DESC>
            <STATICVARIABLES>
                <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
                    ${
                      companyName
                        ? `<SVCURRENTCOMPANY>${companyName}</SVCURRENTCOMPANY>`
                        : ''
                    }
            </STATICVARIABLES>
            <TDL>
                <TDLMESSAGE>
                    <COLLECTION NAME="CustomerGroupsCollection" ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No">
                        <TYPE>Group</TYPE>
                        <FETCH>PARENT</FETCH>
                    </COLLECTION>
                </TDLMESSAGE>
            </TDL>
        </DESC>
    </BODY>
</ENVELOPE>`;

const getTaxLedgerEntriesXml = (
  order: GetSalesOrderResponse,
  taxMapping?: Record<string, string>,
  escapeXml?: (str: string) => string
): string => {
  if (!taxMapping || !(order as any)?.taxRates) return '';

  const escape = escapeXml || ((str: string) => str);
  const taxEntries: Array<{ ledgerName: string; amount: number }> = [];
  const taxRates = (order as any)?.taxRates;

  if (Array.isArray(taxRates)) {
    taxRates.forEach((taxRate: any) => {
      const categoryCode = `${taxRate?.type ?? ''}-${taxRate?.rate ?? ''}`;
      if (categoryCode && taxMapping[categoryCode]) {
        taxEntries.push({
          ledgerName: taxMapping[categoryCode],
          amount: Number(taxRate?.amount || 0),
        });
      }
    });
  } else if (taxRates) {
    Object.values(taxRates).forEach((taxCategory: any) => {
      Object.values(taxCategory).forEach((taxRate: any) => {
        const categoryCode = taxRate?.categoryCode;
        if (categoryCode && taxMapping[categoryCode]) {
          taxEntries.push({
            ledgerName: taxMapping[categoryCode],
            amount: Number(taxRate?.amount || 0),
          });
        }
      });
    });
  }

  return taxEntries
    .map(
      ({ ledgerName, amount }) => `
                                        <LEDGERENTRIES.LIST>
                                        <LEDGERNAME>${escape(ledgerName)}</LEDGERNAME>
                                        <ISDEEMEDPOSITIVE>No</ISDEEMEDPOSITIVE>
                                        <AMOUNT>${toMajorCurrency(amount)}</AMOUNT>
                                    </LEDGERENTRIES.LIST>`
    )
    .join('');
};

export const getTallySalesOrderInsert = (
  orders: GetSalesOrderResponse[],
  companyName: string,
  taxMapping?: Record<string, string>
) => {
  const escapeXml = (str: string) => {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  };

  return `
            <ENVELOPE>
                <HEADER>
                    <TALLYREQUEST>Import Data</TALLYREQUEST>
                </HEADER>
                <BODY>
                    <IMPORTDATA>
                        <REQUESTDESC>
                            <REPORTNAME>Vouchers</REPORTNAME>
                            <STATICVARIABLES>
                      ${
                        companyName
                          ? `<SVCURRENTCOMPANY>${companyName}</SVCURRENTCOMPANY>`
                          : ''
                      }
                </STATICVARIABLES>
                        </REQUESTDESC>
                        <REQUESTDATA>
                            ${orders
                              .map(
                                (order) => `
                            <TALLYMESSAGE xmlns:UDF="TallyUDF">
                                <VOUCHER REMOTEID="${
                                  order?.refOrderNumber
                                }" VCHTYPE="Sales Order" ACTION="${
                                  order?.state === 'Cancelled'
                                    ? 'Cancel'
                                    : 'Create'
                                }">
                                    <DATE>${order?.date}</DATE>   
                                    <VCHDATE>${order?.date}</VCHDATE>
                                    <PARTYNAME>${escapeXml(
                                      order?.customerFirmName || ''
                                    )}</PARTYNAME>
                                    <VOUCHERTYPENAME>Sales Order</VOUCHERTYPENAME>
                                    <PARTYLEDGERNAME>${escapeXml(
                                      order?.customerFirmName || ''
                                    )}</PARTYLEDGERNAME>
                                    <REFERENCE>${
                                      order?.refOrderNumber
                                    }</REFERENCE>
                                    <PRICELEVEL>${order?.priceListCode}</PRICELEVEL>
                                    <COUNTRYOFRESIDENCE>${order?.country || 'India'}</COUNTRYOFRESIDENCE>
                                    <PLACEOFSUPPLY>${order?.shippingAddress?.state || ''}</PLACEOFSUPPLY>
                                    ${order.lines
                                      .map(
                                        (item) => `
                                    <ALLINVENTORYENTRIES.LIST>
                                        <STOCKITEMNAME>${escapeXml(
                                          item?.name || ''
                                        )}</STOCKITEMNAME>
                                        <RATE>${toMajorCurrency(
                                          Number(
                                            item?.unitPrice || item?.unitePrice
                                          )
                                        )}${item?.uom || ''}</RATE>
                                        <AMOUNT>-${toMajorCurrency(
                                          Number(item?.discountedLinePrice)
                                        )}</AMOUNT>
                                        <ACTUALQTY>${item?.quantity}${
                                          item?.uom || ''
                                        }</ACTUALQTY>
                                        <BILLEDQTY>${item?.quantity}${
                                          item?.uom || ''
                                        }</BILLEDQTY>
                                        <DISCOUNT>${item?.discountPercent || '0'}</DISCOUNT>
                                        <BATCHALLOCATIONS.LIST> 
                                            <GODOWNNAME>${
                                              order?.cfaCode
                                            }</GODOWNNAME>
                                            <AMOUNT>-${toMajorCurrency(
                                              Number(item?.linePrice)
                                            )}</AMOUNT>
                                            <ACTUALQTY>${item?.quantity}${
                                              item?.uom || ''
                                            }</ACTUALQTY>
                                            <BILLEDQTY>${item?.quantity}${
                                              item?.uom || ''
                                            }</BILLEDQTY>
                                            <ORDERDUEDATE JD="45626" P="${
                                              order?.date
                                            }">${order?.date}</ORDERDUEDATE>
                                        </BATCHALLOCATIONS.LIST>
                                    </ALLINVENTORYENTRIES.LIST>
                                    `
                                      )
                                      .join('')}
                                    ${(() => {
                                      const taxLedgerEntriesXml =
                                        getTaxLedgerEntriesXml(
                                          order,
                                          taxMapping,
                                          escapeXml
                                        );
                                      const hasTaxLedgers =
                                        taxLedgerEntriesXml.trim().length > 0;
                                      const amount = hasTaxLedgers
                                        ? order?.subTotalWithTax
                                        : order?.subTotal;
                                      return `
                                        <LEDGERENTRIES.LIST>
                                        <LEDGERNAME>${escapeXml(
                                          order?.customerFirmName || ''
                                        )}</LEDGERNAME>
                                        <ISDEEMEDPOSITIVE>Yes</ISDEEMEDPOSITIVE>
                                        <AMOUNT>-${toMajorCurrency(
                                          Number(amount)
                                        )}</AMOUNT>
                                    </LEDGERENTRIES.LIST>
                                    ${taxLedgerEntriesXml}`;
                                    })()}
                                </VOUCHER>
                            </TALLYMESSAGE>
                            `
                              )
                              .join('')}
                        </REQUESTDATA>
                    </IMPORTDATA>
                </BODY>
            </ENVELOPE>
            `;
};

export const getTallySalesOrderVoucher = (
  date: string,
  companyName: string
) => {
  return `
          <ENVELOPE>
    <HEADER>
        <VERSION>1</VERSION>
        <TALLYREQUEST>EXPORT</TALLYREQUEST>
        <TYPE>DATA</TYPE>
        <ID>Voucher Register</ID>
    </HEADER>
    <BODY>
        <DESC>
            <STATICVARIABLES>
                <VoucherTypeName>Sales Order</VoucherTypeName>
                <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
                <SVFROMDATE Type="DATE">${date}</SVFROMDATE>
                <SVTODATE Type="DATE">${date}</SVTODATE>
                ${
                  companyName
                    ? `<SVCURRENTCOMPANY>${companyName}</SVCURRENTCOMPANY>`
                    : ''
                }
            </STATICVARIABLES>
        </DESC>
    </BODY>
</ENVELOPE>`;
};

/**
 * Safely handles XML content by properly escaping special characters
 * @param content The content to be escaped
 * @returns Promise that resolves to properly escaped XML content
 */
export const handleXmlContent = async (content: string): Promise<string> => {
  if (!content) return '';

  // First decode any existing entities to prevent double encoding
  const decodedContent = await Promise.resolve(
    content
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#039;/g, "'")
  );

  // Then properly encode the content
  return Promise.resolve(
    decodedContent
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;')
  );
};

export const replaceSpecialCharsForNameTags = (xmlData: string): string => {
  if (!xmlData || typeof xmlData !== 'string') return '';

  return xmlData.replace(/<NAME[^>]*>([^<]*)<\/NAME>/gi, (match, content) => {
    const sanitizedContent = content
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
    return match.replace(content, sanitizedContent);
  });
};

export const extractVoucherTypesForParents = (xmlData: string): string[] => {
  try {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlData, 'text/xml');
    const voucherTypeElements = Array.from(
      xmlDoc.getElementsByTagName('VOUCHERTYPE')
    );

    const allowedReservedNames = new Set([
      'Sales',
      'Credit Note',
      'Debit Note',
      'Receipt',
      'Payment',
      'Purchase',
      'Contra',
      'Journal',
      'Memorandum',
      'Reversing Journal',
    ]);

    const voucherTypeNamesSet = new Set<string>();
    const parentChildMap = new Map<string, string[]>();
    const reservedNameMap = new Map<string, string[]>();

    // Build maps
    voucherTypeElements.forEach((element) => {
      const name = element.getAttribute('NAME')?.trim() ?? '';
      const parent =
        element.getElementsByTagName('PARENT')[0]?.textContent?.trim() ?? '';
      const reservedName =
        element.getElementsByTagName('RESERVEDNAME')[0]?.textContent?.trim() ??
        element.getAttribute('RESERVEDNAME')?.trim() ??
        '';

      if (name) {
        // parent → child
        if (!parentChildMap.has(parent)) {
          parentChildMap.set(parent, []);
        }
        parentChildMap.get(parent)!.push(name);

        // RESERVEDNAME → NAME
        if (reservedName) {
          if (!reservedNameMap.has(reservedName)) {
            reservedNameMap.set(reservedName, []);
          }
          reservedNameMap.get(reservedName)!.push(name);
        }
      }
    });

    const visitedParents = new Set<string>();

    const collectVoucherTypes = (parent: string) => {
      if (visitedParents.has(parent)) return;

      visitedParents.add(parent);
      voucherTypeNamesSet.add(parent);

      const children = parentChildMap.get(parent) || [];
      children.forEach((child) => collectVoucherTypes(child));
    };

    allowedReservedNames.forEach((reservedName) => {
      voucherTypeNamesSet.add(reservedName);

      const roots = reservedNameMap.get(reservedName) || [];
      roots.forEach((rootName) => {
        collectVoucherTypes(rootName);
      });
    });

    return Array.from(voucherTypeNamesSet);
  } catch (error) {
    console.error('Error parsing XML with DOMParser:', error);
    return [];
  }
};

export const generateRanges = (
  start: number,
  end: number,
  interval: number
) => {
  let ranges = [];
  let currentStart = start;

  while (currentStart <= end) {
    let currentEnd = Math.min(currentStart + interval - 1, end);
    ranges.push({ start: currentStart, end: currentEnd });
    currentStart = currentEnd + 1;
  }

  return ranges;
};
