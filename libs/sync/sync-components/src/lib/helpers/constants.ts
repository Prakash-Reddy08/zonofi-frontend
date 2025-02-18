import { GetSalesOrderResponse } from '../../../../sync-store/src/lib/mdm';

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

export function getTallyCustomerRequestPayload(alterId: string): string {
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
  toDate: string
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

export const tallyInvoicesGroupRequestPayload = `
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
            </STATICVARIABLES>
            <TDL>
                <TDLMESSAGE>
                    <COLLECTION NAME="VoucherTypeCollection" ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No">
                        <TYPE>VoucherType</TYPE>
                        <FETCH>PARENT</FETCH>
                    </COLLECTION>
                </TDLMESSAGE>
            </TDL>
        </DESC>
    </BODY>
</ENVELOPE>`;

export const tallyCustomersGroupRequestPayload = `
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
            </STATICVARIABLES>
            <TDL>
                <TDLMESSAGE>
                    <COLLECTION NAME="CustomerGroupsCollection" ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No">
                        <TYPE>Group</TYPE>
                        <FILTER>IsCustomerGroup</FILTER>
                        <FETCH>PARENT</FETCH>
                    </COLLECTION>
                    <SYSTEM TYPE="Formulae" NAME="IsCustomerGroup">
                            $PARENT = "Sundry Debtors"  | $NAME = "Sundry Debtors"
                    </SYSTEM>
                </TDLMESSAGE>
            </TDL>
        </DESC>
    </BODY>
</ENVELOPE>`;

export const getTallySalesOrderInsert = (orders: GetSalesOrderResponse[]) => {
  return `
        <ENVELOPE>
            <HEADER>
                <TALLYREQUEST>Import Data</TALLYREQUEST>
            </HEADER>
            <BODY>
                <IMPORTDATA>
                    <REQUESTDESC>
                        <REPORTNAME>Vouchers</REPORTNAME>
                    </REQUESTDESC>
                    <REQUESTDATA>
                        ${orders
                          .map(
                            (order) => `
                        <TALLYMESSAGE xmlns:UDF="TallyUDF">
                            <VOUCHER REMOTEID="${
                              order?.refOrderNumber
                            }" VCHTYPE="Sales Order" ACTION="Create">
                                <DATE>${order?.date}</DATE>   
                                <VCHSTATUSDATE>${order?.date}</VCHSTATUSDATE>
                                <PARTYNAME>${
                                  order?.customerFirmName
                                }</PARTYNAME>
                                <VOUCHERTYPENAME>Sales Order</VOUCHERTYPENAME>
                                <PARTYLEDGERNAME>${
                                  order?.customerFirmName
                                }</PARTYLEDGERNAME>
                                <REFERENCE>${order?.refOrderNumber}</REFERENCE>
  
                                ${order.lines
                                  .map(
                                    (item) => `
                                <ALLINVENTORYENTRIES.LIST>
                                    <STOCKITEMNAME>${item?.name}</STOCKITEMNAME>
                                    <RATE>${item?.proratedLinePriceWithTax} NOS</RATE>
                                    <DISCOUNT>{order?.discount}</DISCOUNT>
                                    <AMOUNT>${item?.proratedLinePriceWithTax}</AMOUNT>
                                    <ACTUALQTY>${item?.quantity}</ACTUALQTY>
                                    <BILLEDQTY>${item?.quantity}</BILLEDQTY>
                                    <BATCHALLOCATIONS.LIST>
                                        <GODOWNNAME>Main Location</GODOWNNAME>
                                        <AMOUNT>${item?.proratedLinePriceWithTax}</AMOUNT>
                                        <ACTUALQTY>${item?.quantity}</ACTUALQTY>
                                        <BILLEDQTY>${item?.quantity}</BILLEDQTY>
                                        <ORDERDUEDATE JD="45626" P="${order?.date}">${order?.date}</ORDERDUEDATE>
                                    </BATCHALLOCATIONS.LIST>
                                </ALLINVENTORYENTRIES.LIST>
                                `
                                  )
                                  .join('')}
                                    <LEDGERENTRIES.LIST>
                                    <LEDGERNAME>${
                                      order?.customerFirmName
                                    }</LEDGERNAME>
                                    <ISDEEMEDPOSITIVE>Yes</ISDEEMEDPOSITIVE>
                                    <AMOUNT>-${order?.total}</AMOUNT>
                                </LEDGERENTRIES.LIST>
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

// export const getTallySalesOrderInsert = (orders: GetSalesOrderResponse[]) => {
//   return `
//       <ENVELOPE>
//           <HEADER>
//               <TALLYREQUEST>Import Data</TALLYREQUEST>
//           </HEADER>
//           <BODY>
//               <IMPORTDATA>
//                   <REQUESTDESC>
//                       <REPORTNAME>Vouchers</REPORTNAME>
//                   </REQUESTDESC>
//                   <REQUESTDATA>
//                       ${orders
//                         .map(
//                           (order) => `
//                       <TALLYMESSAGE xmlns:UDF="TallyUDF">
//                           <VOUCHER VCHTYPE="Sales Order" ACTION="Create">
//                               <DATE>${order?.date}</DATE>
//                               <PARTYNAME>${order?.customerFirmName}</PARTYNAME>
//                               <VOUCHERNUMBER>78</VOUCHERNUMBER>
//                               <VOUCHERTYPENAME>Sales Order</VOUCHERTYPENAME>
//                               <REFERENCE>${order?.refOrderNumber}</REFERENCE>
//                               <PARTYLEDGERNAME>${
//                                 order?.customerFirmName
//                               }</PARTYLEDGERNAME>
//                               <LEDGERENTRIES.LIST>
//                                   <LEDGERNAME>${
//                                     order?.customerFirmName
//                                   }</LEDGERNAME>
//                                   <ISDEEMEDPOSITIVE>Yes</ISDEEMEDPOSITIVE>
//                                   <LEDGERFROMITEM>No</LEDGERFROMITEM>
//                                   <ISPARTYLEDGER>Yes</ISPARTYLEDGER>
//                                   <ISLASTDEEMEDPOSITIVE>Yes</ISLASTDEEMEDPOSITIVE>
//                                   <AMOUNT>-1000.00</AMOUNT>
//                               </LEDGERENTRIES.LIST>

//                               ${order.lines
//                                 .map(
//                                   (item) => `
//                               <ALLINVENTORYENTRIES.LIST>
//                                   <STOCKITEMNAME>${item?.name}</STOCKITEMNAME>
//                                   <ISDEEMEDPOSITIVE>No</ISDEEMEDPOSITIVE>
//                                   <ISLASTDEEMEDPOSITIVE>No</ISLASTDEEMEDPOSITIVE>
//                                   <RATE>${item?.proratedUnitPriceWithTax}/Nos</RATE>
//                                   <AMOUNT>${item?.proratedUnitPriceWithTax}.00</AMOUNT>
//                                   <ACTUALQTY>${item?.quantity}Nos</ACTUALQTY>
//                                   <BILLEDQTY>${item?.quantity}Nos</BILLEDQTY>
//                                   <BATCHALLOCATIONS.LIST>
//                                       <GODOWNNAME>Main Location</GODOWNNAME>
//                                       <ORDERDUEDATE>2 Days</ORDERDUEDATE>
//                                   </BATCHALLOCATIONS.LIST>
//                                   <ACCOUNTINGALLOCATIONS.LIST>
//                                       <STOCKITEMNAME>${item?.name}</STOCKITEMNAME>
//                                       <RATE>${item?.proratedUnitPriceWithTax}/NOS</RATE>
//                                       <AMOUNT>${item?.proratedUnitPriceWithTax}</AMOUNT>
//                                       <ACTUALQTY>${item?.quantity}NOS</ACTUALQTY>
//                                       <BILLEDQTY>${item?.quantity}NOS</BILLEDQTY>
//                                   </ACCOUNTINGALLOCATIONS.LIST>
//                               </ALLINVENTORYENTRIES.LIST>
//                               `
//                                 )
//                                 .join('')}
//                           </VOUCHER>
//                       </TALLYMESSAGE>
//                       `
//                         )
//                         .join('')}
//                   </REQUESTDATA>
//               </IMPORTDATA>
//           </BODY>
//       </ENVELOPE>
//       `;
// };

// export const getSalesOrderGuid = (
//     refOrderNumbers: string[],
//   ) => {
//     const groupCondition = refOrderNumbers
//       .map((refOrderNumbers) => `$REFERENCE = "${refOrderNumbers}"`)
//       .join(' | ');

//     return `
//       <ENVELOPE>
//           <HEADER>
//               <VERSION>1</VERSION>
//               <TALLYREQUEST>EXPORT</TALLYREQUEST>
//               <TYPE>COLLECTION</TYPE>
//               <ID>CUSTOMVOUCHERDATA</ID>
//           </HEADER>
//           <BODY>
//               <DESC>
//                   <TDL>
//                       <TDLMESSAGE>
//                           <COLLECTION ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No" ISINTERNAL="No" NAME="CUSTOMVOUCHERDATA">
//                               <TYPE>VOUCHER</TYPE>
//                               <FETCH>GUID,REFERENCE</FETCH>
//                               <FILTER>SalesOrderFilter</FILTER>
//                           </COLLECTION>
//                           <SYSTEM TYPE="FORMULA" NAME="SalesOrderFilter">
//                               $VoucherTypeName = "Sales Order" and (${groupCondition})
//                           </SYSTEM>
//                       </TDLMESSAGE>
//                   </TDL>
//               </DESC>
//           </BODY>
//       </ENVELOPE>
//     `;
//   };
