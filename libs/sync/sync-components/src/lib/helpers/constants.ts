import { GetSalesOrderResponse } from "../../../../sync-store/src/lib/mdm";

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
  // const responses = [
  //   {
  //     "id": 35737,
  //     "poFileId": "8f6b5990-e2cb-403d-bdf2-80c2f5da91ae",
  //     "date": "01-12-2024",
  //     "state": "AddingItems",
  //     "userType": "CFA",
  //     "documentDate": "2025-02-10T07:30:14.820Z",
  //     "customerCode": "123396",
  //     "subTotal": 20000,
  //     "subTotalWithTax": 20000,
  //     "taxAmount": 0,
  //     "total": 20000,
  //     "totalWithTax": 20000,
  //     "cfaCode": "Venkat",
  //     "refOrderNumber": "099",
  //     "totalQuantity": 9,
  //     "discount": 0,
  //     "customerPhoneNumber": "0916348997756",
  //     "poNumber": "WhatsappOrder",
  //     "lines": [
  //       {
  //         "id": 883217,
  //         "sku": "31070 PLUMBER TYPE DISC 15MM",
  //         "name": "RIN",
  //         "category": "",
  //         "listPrice": "0",
  //         "quantity": "24",
  //         "quantity2": "40",
  //         "sequence": 12,
  //         "proratedUnitPriceWithTax": "1000.00",
  //         "proratedLinePriceWithTax": "0.00",
  //         "proratedLineTax": "0.00"
  //       },
  //       {
  //         "id": 883224,
  //         "sku": "19350 BOTTLE TRAP PIPE 300MM (30MM)",
  //         "name": "LUX",
  //         "category": "",
  //         "listPrice": "0",
  //         "quantity": "12",
  //         "quantity2": "40",
  //         "sequence": 13,
  //         "proratedUnitPriceWithTax": "1000.00",
  //         "proratedLinePriceWithTax": "0.00",
  //         "proratedLineTax": "0.00"
  //       },
  //       {
  //         "id": 883221,
  //         "sku": "31230 HIND./PARRY.TYPE CER. 20MM (7MM)",
  //         "name": "RIN",
  //         "category": "",
  //         "listPrice": "0",
  //         "quantity": "12",
  //         "quantity2": "40",
  //         "sequence": 11,
  //         "proratedUnitPriceWithTax": "1000.00",
  //         "proratedLinePriceWithTax": "0.00",
  //         "proratedLineTax": "0.00"
  //       },
  //       {
  //         "id": 883225,
  //         "sku": "27702 SEAT COVER HINGES SS",
  //         "name": "LUX",
  //         "category": "",
  //         "listPrice": "0",
  //         "quantity": "20",
  //         "quantity2": "40",
  //         "sequence": 16,
  //         "proratedUnitPriceWithTax": "1000.00",
  //         "proratedLinePriceWithTax": "0.00",
  //         "proratedLineTax": "0.00"
  //       }
  //     ]
  //   },
  //   {
  //     "id": 35738,
  //     "poFileId": "9a7c6123-f8cb-457b-a91f-92c1f4bc9def",
  //     "date": "02-12-2024",
  //     "state": "Processed",
  //     "userType": "CFA",
  //     "documentDate": "2025-02-11T08:45:20.510Z",
  //     "customerCode": "123397",
  //     "subTotal": 25000,
  //     "subTotalWithTax": 25000,
  //     "taxAmount": 0,
  //     "total": 25000,
  //     "totalWithTax": 25000,
  //     "cfaCode": "Cash",
  //     "refOrderNumber": "100",
  //     "totalQuantity": 15,
  //     "discount": 0,
  //     "customerPhoneNumber": "0916348997789",
  //     "poNumber": "EmailOrder",
  //     "lines": [
  //       {
  //         "id": 883230,
  //         "sku": "31071 PLUMBER TYPE DISC 20MM",
  //         "name": "LUX",
  //         "category": "",
  //         "listPrice": "0",
  //         "quantity": "30",
  //         "quantity2": "40",
  //         "sequence": 14,
  //         "proratedUnitPriceWithTax": "1200.00",
  //         "proratedLinePriceWithTax": "0.00",
  //         "proratedLineTax": "0.00"
  //       },
  //       {
  //         "id": 883235,
  //         "sku": "19351 BOTTLE TRAP PIPE 350MM (35MM)",
  //         "name": "LUX",
  //         "category": "",
  //         "listPrice": "0",
  //         "quantity": "10",
  //         "quantity2": "40",
  //         "sequence": 15,
  //         "proratedUnitPriceWithTax": "1200.00",
  //         "proratedLinePriceWithTax": "0.00",
  //         "proratedLineTax": "0.00"
  //       },
  //       {
  //         "id": 883238,
  //         "sku": "31231 HIND./PARRY.TYPE CER. 25MM (8MM)",
  //         "name": "LUX",
  //         "category": "",
  //         "listPrice": "0",
  //         "quantity": "10",
  //         "quantity2": "40",
  //         "sequence": 17,
  //         "proratedUnitPriceWithTax": "1200.00",
  //         "proratedLinePriceWithTax": "0.00",
  //         "proratedLineTax": "0.00"
  //       }
  //     ]
  //   },
  //   {
  //     "id": 35738,
  //     "poFileId": "9a7c6123-f8cb-457b-a91f-92c1f4bc9def",
  //     "date": "02-12-2024",
  //     "state": "Processed",
  //     "userType": "CFA",
  //     "documentDate": "2025-02-11T08:45:20.510Z",
  //     "customerCode": "123397",
  //     "subTotal": 25000,
  //     "subTotalWithTax": 25000,
  //     "taxAmount": 0,
  //     "total": 25000,
  //     "totalWithTax": 25000,
  //     "cfaCode": "Cash",
  //     "refOrderNumber": "100",
  //     "totalQuantity": 15,
  //     "discount": 0,
  //     "customerPhoneNumber": "0916348997789",
  //     "poNumber": "EmailOrder",
  //     "lines": [
  //       {
  //         "id": 883230,
  //         "sku": "31071 PLUMBER TYPE DISC 20MM",
  //         "name": "LUX",
  //         "category": "",
  //         "listPrice": "0",
  //         "quantity": "30",
  //         "quantity2": "40",
  //         "sequence": 14,
  //         "proratedUnitPriceWithTax": "1200.00",
  //         "proratedLinePriceWithTax": "0.00",
  //         "proratedLineTax": "0.00"
  //       },
  //       {
  //         "id": 883235,
  //         "sku": "19351 BOTTLE TRAP PIPE 350MM (35MM)",
  //         "name": "LUX",
  //         "category": "",
  //         "listPrice": "0",
  //         "quantity": "10",
  //         "quantity2": "40",
  //         "sequence": 15,
  //         "proratedUnitPriceWithTax": "1200.00",
  //         "proratedLinePriceWithTax": "0.00",
  //         "proratedLineTax": "0.00"
  //       },
  //       {
  //         "id": 883238,
  //         "sku": "31231 HIND./PARRY.TYPE CER. 25MM (8MM)",
  //         "name": "LUX",
  //         "category": "",
  //         "listPrice": "0",
  //         "quantity": "10",
  //         "quantity2": "40",
  //         "sequence": 17,
  //         "proratedUnitPriceWithTax": "1200.00",
  //         "proratedLinePriceWithTax": "0.00",
  //         "proratedLineTax": "0.00"
  //       }
  //     ]
  //   }
  // ];
  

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
                          <VOUCHER VCHTYPE="Sales Order" ACTION="Create">
                              <DATE>${order.date}</DATE>   
                              <PARTYNAME>${order.customerFirmName}</PARTYNAME>
                              <VOUCHERNUMBER>78</VOUCHERNUMBER>
                              <VOUCHERTYPENAME>Sales Order</VOUCHERTYPENAME>
                              <REFERENCE>${order.refOrderNumber}</REFERENCE>
                              <PARTYLEDGERNAME>${order.customerFirmName}</PARTYLEDGERNAME>
                              <LEDGERENTRIES.LIST>
                                  <LEDGERNAME>${order.customerFirmName}</LEDGERNAME>
                                  <ISDEEMEDPOSITIVE>Yes</ISDEEMEDPOSITIVE>
                                  <LEDGERFROMITEM>No</LEDGERFROMITEM>
                                  <ISPARTYLEDGER>Yes</ISPARTYLEDGER>
                                  <ISLASTDEEMEDPOSITIVE>Yes</ISLASTDEEMEDPOSITIVE>
                                  <AMOUNT>-1000.00</AMOUNT>
                              </LEDGERENTRIES.LIST>
    
                              ${order.lines
                                .map(
                                  (item) => `
                              <ALLINVENTORYENTRIES.LIST>
                                  <STOCKITEMNAME>${item.name}</STOCKITEMNAME>
                                  <ISDEEMEDPOSITIVE>No</ISDEEMEDPOSITIVE>
                                  <ISLASTDEEMEDPOSITIVE>No</ISLASTDEEMEDPOSITIVE>
                                  <RATE>${item.proratedUnitPriceWithTax}/Nos</RATE>
                                  <AMOUNT>${item.proratedUnitPriceWithTax}.00</AMOUNT>
                                  <ACTUALQTY>${item.quantity}Nos</ACTUALQTY>
                                  <BILLEDQTY>${item.quantity}Nos</BILLEDQTY>
                                  <BATCHALLOCATIONS.LIST>
                                      <GODOWNNAME>Main Location</GODOWNNAME>
                                      <ORDERDUEDATE>2 Days</ORDERDUEDATE>
                                  </BATCHALLOCATIONS.LIST>
                                  <ACCOUNTINGALLOCATIONS.LIST>
                                      <STOCKITEMNAME>${item.name}</STOCKITEMNAME>
                                      <RATE>${item.proratedUnitPriceWithTax}/NOS</RATE>
                                      <AMOUNT>${item.proratedUnitPriceWithTax}</AMOUNT>
                                      <ACTUALQTY>${item.quantity}NOS</ACTUALQTY>
                                      <BILLEDQTY>${item.quantity}NOS</BILLEDQTY>
                                  </ACCOUNTINGALLOCATIONS.LIST>
                              </ALLINVENTORYENTRIES.LIST>
                              ` 
                                )
                                .join('')}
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

  