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


export function getCustomVoucherDataPayload(fromDate: string, toDate: string): string {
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

export function getCustomerDataPayload(fromDate: string, toDate: string): string {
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

export const getTallySalesOrderInsert = (productTitle: string) => {
    const response = {
      sellerDetails: {
        sellerName: "Sridhar Inc.",
        sellerAddress: {
          addressLine1: "134/2, Platinum Street, White Field Rd, Opp. SLN Terminus, Kondapur",
          addressLine2: "",
          city: "HYDERABAD",
          state: "Telengana"
        },
        companyEmail: "sri_inc@yopmail.com"
      },
      buyerDetails: {
        buyerName: "Kushal",
        buyerAddress: {
          addressLine1: "",
          addressLine2: "",
          city: "",
          country: "India"
        },
        mobileNo: "0919866386222",
        gstIn: "RYTYUThj9898",
        contactName: "Kushal",
        distributorCode: "310701",
        pinCode: "310701"
      },
      orderDetails: {
        orderNumber: "VSRINC-3544",
        orderQty: 41,
        orderDate: "13/11/2024",
        orderStatus: "SubmittedByCustomer",
        invoiceQty: 0,
        totalSku: 6
      },
      mappedOrderLine: [
        {
          transaction: {
            productTitle: "LUX",
            productCode: "LUX123",
            productPrice: "1050",
            ledgerName : 'SGST'
          }
        },
        {
          transaction: {
            productTitle: "RIN",
            productCode: "VIRG456",
            productPrice: "1660",
            ledgerName : 'Venkat'
          }
        }
      ],
      netOrderDetails: {
        subTotal: 16398,
        discount: "1110.00",
        grossAmt: "15288.00",
        cgst: 0,
        sgst: 0,
        netAmount: "15288.00",
        amntInWords: "Fifteen Thousand Two Hundred Eighty-Eight Rupees Only",
        tax: "0.00"
      }
    };
  
    return `
    <ENVELOPE>
        <HEADER>
            <TALLYREQUEST>Import Data</TALLYREQUEST>
        </HEADER>
        <BODY>
            <IMPORTDATA>
                <REQUESTDESC>
                    <REPORTNAME>All Masters</REPORTNAME>
                </REQUESTDESC>
                <REQUESTDATA>
                    <TALLYMESSAGE xmlns:UDF="TallyUDF">
                        <VOUCHER VCHTYPE="Sales Order" ACTION="Create">
                            <DATE>20250202</DATE>   
                            <PARTYNAME>${response.buyerDetails.buyerName}</PARTYNAME>
                            <VOUCHERTYPENAME>Sales Order</VOUCHERTYPENAME>
                            <VOUCHERNUMBER>${response.orderDetails.orderNumber}</VOUCHERNUMBER>
                            <REFERENCE>${response.orderDetails.orderNumber}</REFERENCE>
                            <PARTYLEDGERNAME>${response.buyerDetails.buyerName}</PARTYLEDGERNAME>
                            <BASICBASEPARTYNAME>${response.buyerDetails.buyerName}</BASICBASEPARTYNAME>
                            <FBTPAYMENTTYPE>Default</FBTPAYMENTTYPE>
                            <PERSISTEDVIEW>Invoice Voucher View</PERSISTEDVIEW>
                            <BASICBUYERNAME>${response.buyerDetails.buyerName}</BASICBUYERNAME>
                            <LEDGERENTRIES.LIST>
                            <LEDGERNAME>CASH</LEDGERNAME>
                            <ISDEEMEDPOSITIVE>Yes</ISDEEMEDPOSITIVE>
                            <LEDGERFROMITEM>No</LEDGERFROMITEM>
                            <REMOVEZEROENTRIES>No</REMOVEZEROENTRIES>
                            <ISPARTYLEDGER>Yes</ISPARTYLEDGER>
                            <ISLASTDEEMEDPOSITIVE>Yes</ISLASTDEEMEDPOSITIVE>
                            <AMOUNT>-1000.00</AMOUNT>
                            </LEDGERENTRIES.LIST>
  
                            ${response.mappedOrderLine.map(item => `
                            <ALLINVENTORYENTRIES.LIST>
                                <STOCKITEMNAME>${item.transaction.productTitle}</STOCKITEMNAME>
                                <ISDEEMEDPOSITIVE>No</ISDEEMEDPOSITIVE>
                                <ISLASTDEEMEDPOSITIVE>No</ISLASTDEEMEDPOSITIVE>
                                <ISAUTONEGATE>No</ISAUTONEGATE>
                                <ISCUSTOMSCLEARANCE>No</ISCUSTOMSCLEARANCE>
                                <ISTRACKCOMPONENT>No</ISTRACKCOMPONENT>
                                <ISTRACKPRODUCTION>No</ISTRACKPRODUCTION>
                                <ISPRIMARYITEM>No</ISPRIMARYITEM>
                                <ISSCRAP>No</ISSCRAP>
                                <RATE>${item.transaction.productPrice}.00/Nos</RATE>
                                <AMOUNT>${item.transaction.productPrice}.00</AMOUNT>
                                <ACTUALQTY>1 Nos</ACTUALQTY>
                                <BILLEDQTY>1 Nos</BILLEDQTY>
                                <BATCHALLOCATIONS.LIST>
                                    <MFDON>20250130</MFDON>
                                    <GODOWNNAME>Main Location</GODOWNNAME>
                                    <BATCHNAME>Primary Batch</BATCHNAME>
                                    <DESTINATIONGODOWNNAME>Main Location</DESTINATIONGODOWNNAME>
                                    <ORDERNO>-1</ORDERNO>
                                    <DYNAMICCSTISCLEARED>No</DYNAMICCSTISCLEARED>
                                    <AMOUNT>${item.transaction.productPrice}.00</AMOUNT>
                                    <ACTUALQTY>1 Nos</ACTUALQTY>
                                    <BILLEDQTY>1 Nos</BILLEDQTY>
                                    <ORDERDUEDATE>2 Days</ORDERDUEDATE>
                                </BATCHALLOCATIONS.LIST>
                                <ACCOUNTINGALLOCATIONS.LIST>
                                    <LEDGERNAME>${item.transaction.ledgerName}</LEDGERNAME>
                                    <GSTCLASS/>
                                    <RATE>${item.transaction.productPrice}.00/Nos</RATE>
                                    <ACTUALQTY>1 Nos</ACTUALQTY>
                                    <BILLEDQTY>1 Nos</BILLEDQTY>
                                    <ISDEEMEDPOSITIVE>No</ISDEEMEDPOSITIVE>
                                    <LEDGERFROMITEM>No</LEDGERFROMITEM>
                                    <REMOVEZEROENTRIES>No</REMOVEZEROENTRIES>
                                    <ISPARTYLEDGER>No</ISPARTYLEDGER>
                                    <ISLASTDEEMEDPOSITIVE>No</ISLASTDEEMEDPOSITIVE>
                                    <AMOUNT>${item.transaction.productPrice}.00</AMOUNT>
                                </ACCOUNTINGALLOCATIONS.LIST>
                            </ALLINVENTORYENTRIES.LIST>
                            `).join('')}
                        </VOUCHER>
                    </TALLYMESSAGE>
                </REQUESTDATA>
            </IMPORTDATA>
        </BODY>
    </ENVELOPE>
    `;
  };
  
