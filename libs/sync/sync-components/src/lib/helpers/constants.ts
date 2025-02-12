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

export const getTallySalesOrderInsert = (productTitle: string) => {
    const responses = [
      {
        sellerDetails: {
          sellerName: 'Sridhar Inc.',
          sellerAddress: {
            addressLine1:
              '134/2, Platinum Street, White Field Rd, Opp. SLN Terminus, Kondapur',
            addressLine2: '',
            city: 'HYDERABAD',
            state: 'Telengana',
          },
          companyEmail: 'sri_inc@yopmail.com',
        },
        buyerDetails: {
          buyerName: 'Venkat',
          buyerAddress: {
            addressLine1: '',
            addressLine2: '',
            city: '',
            country: 'India',
          },
          mobileNo: '0919866386222',
          gstIn: 'RYTYUThj9898',
          contactName: 'Kushal',
          distributorCode: '310701',
          pinCode: '310701',
        },
        orderDetails: {
          orderNumber: 'VSRINC-3544',
          orderQty: 41,
          orderDate: '13/11/2024',
          orderStatus: 'SubmittedByCustomer',
          invoiceQty: 0,
          totalSku: 6,
        },
        mappedOrderLine: [
          {
            transaction: {
              productTitle: 'LUX',
              productCode: 'LUX123',
              productPrice: '1050',
              ledgerName: 'SGST',
            },            
          },
          {
            transaction: {
              productTitle: 'RIN',
              productCode: 'LUX123',
              productPrice: '1050',
              ledgerName: 'SGST',
            },            
          },
        ],
        netOrderDetails: {
          subTotal: 16398,
          discount: '1110.00',
          grossAmt: '15288.00',
          cgst: 0,
          sgst: 0,
          netAmount: '15288.00',
          amntInWords: 'Fifteen Thousand Two Hundred Eighty-Eight Rupees Only',
          tax: '0.00',
        },
      },
      {
        sellerDetails: {
          sellerName: 'Raj Traders',
          sellerAddress: {
            addressLine1: '12, Market Street, Secunderabad',
            addressLine2: '',
            city: 'HYDERABAD',
            state: 'Telengana',
          },
          companyEmail: 'raj_traders@yopmail.com',
        },
        buyerDetails: {
          buyerName: 'Venkat',
          buyerAddress: {
            addressLine1: '',
            addressLine2: '',
            city: '',
            country: 'India',
          },
          mobileNo: '0923456789012',
          gstIn: 'ZXCVBNM1234',
          contactName: 'Suresh',
          distributorCode: '410801',
          pinCode: '410801',
        },
        orderDetails: {
          orderNumber: 'RT-5678',
          orderQty: 30,
          orderDate: '15/11/2024',
          orderStatus: 'SubmittedByCustomer',
          invoiceQty: 0,
          totalSku: 4,
        },
        mappedOrderLine: [
          {
            transaction: {
              productTitle: 'LUX',
              productCode: 'PRS654',
              productPrice: '1750',
              ledgerName: 'Venkat',
            },
          },
          {
            transaction: {
              productTitle: 'RIN',
              productCode: 'PRS654',
              productPrice: '1750',
              ledgerName: 'Venkat',
            },
          },
        ],
        netOrderDetails: {
          subTotal: 18000,
          discount: '1200.00',
          grossAmt: '16800.00',
          cgst: 0,
          sgst: 0,
          netAmount: '16800.00',
          amntInWords: 'Sixteen Thousand Eight Hundred Rupees Only',
          tax: '0.00',
        },
      },
      {
        sellerDetails: {
          sellerName: 'Raj Traders',
          sellerAddress: {
            addressLine1: '12, Market Street, Secunderabad',
            addressLine2: '',
            city: 'HYDERABAD',
            state: 'Telengana',
          },
          companyEmail: 'raj_traders@yopmail.com',
        },
        buyerDetails: {
          buyerName: 'Venkat',
          buyerAddress: {
            addressLine1: '',
            addressLine2: '',
            city: '',
            country: 'India',
          },
          mobileNo: '0923456789012',
          gstIn: 'ZXCVBNM1234',
          contactName: 'Suresh',
          distributorCode: '410801',
          pinCode: '410801',
        },
        orderDetails: {
          orderNumber: 'RT-5678',
          orderQty: 30,
          orderDate: '15/11/2024',
          orderStatus: 'SubmittedByCustomer',
          invoiceQty: 0,
          totalSku: 4,
        },
        mappedOrderLine: [
          {
            transaction: {
              productTitle: 'LUX',
              productCode: 'PRS654',
              productPrice: '1750',
              ledgerName: 'Venkat',
            },
          },
          {
            transaction: {
              productTitle: 'RIN',
              productCode: 'PRS654',
              productPrice: '1750',
              ledgerName: 'Venkat',
            },
          },
        ],
        netOrderDetails: {
          subTotal: 18000,
          discount: '1200.00',
          grossAmt: '16800.00',
          cgst: 0,
          sgst: 0,
          netAmount: '16800.00',
          amntInWords: 'Sixteen Thousand Eight Hundred Rupees Only',
          tax: '0.00',
        },
      },
    ];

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
                      ${responses
                        .map(
                          (response) => `
                      <TALLYMESSAGE xmlns:UDF="TallyUDF">
                          <VOUCHER VCHTYPE="Sales Order" ACTION="Create">
                              <DATE>20250102</DATE>   
                              <PARTYNAME>${response.buyerDetails.buyerName}</PARTYNAME>
                              <VOUCHERTYPENAME>Sales Order</VOUCHERTYPENAME>
                              <REFERENCE>${response.orderDetails.orderNumber}</REFERENCE>
                              <PARTYLEDGERNAME>${response.buyerDetails.buyerName}</PARTYLEDGERNAME>
                              <LEDGERENTRIES.LIST>
                                  <LEDGERNAME>${response.buyerDetails.buyerName}</LEDGERNAME>
                                  <ISDEEMEDPOSITIVE>Yes</ISDEEMEDPOSITIVE>
                                  <LEDGERFROMITEM>No</LEDGERFROMITEM>
                                  <ISPARTYLEDGER>Yes</ISPARTYLEDGER>
                                  <ISLASTDEEMEDPOSITIVE>Yes</ISLASTDEEMEDPOSITIVE>
                                  <AMOUNT>-1000.00</AMOUNT>
                              </LEDGERENTRIES.LIST>
    
                              ${response.mappedOrderLine
                                .map(
                                  (item) => `
                              <ALLINVENTORYENTRIES.LIST>
                                  <STOCKITEMNAME>${item.transaction.productTitle}</STOCKITEMNAME>
                                  <ISDEEMEDPOSITIVE>No</ISDEEMEDPOSITIVE>
                                  <ISLASTDEEMEDPOSITIVE>No</ISLASTDEEMEDPOSITIVE>
                                  <RATE>${item.transaction.productPrice}.00/Nos</RATE>
                                  <AMOUNT>${item.transaction.productPrice}.00</AMOUNT>
                                  <ACTUALQTY>1 Nos</ACTUALQTY>
                                  <BILLEDQTY>1 Nos</BILLEDQTY>
                                  <BATCHALLOCATIONS.LIST>
                                      <GODOWNNAME>Main Location</GODOWNNAME>
                                      <ORDERDUEDATE>2 Days</ORDERDUEDATE>
                                  </BATCHALLOCATIONS.LIST>
                                  <ACCOUNTINGALLOCATIONS.LIST>
                                      <STOCKITEMNAME>${item.transaction.productTitle}</STOCKITEMNAME>
                                      <RATE>100.00/NOS</RATE>
                                      <AMOUNT>1000.00</AMOUNT>
                                      <ACTUALQTY> 20 NOS</ACTUALQTY>
                                      <BILLEDQTY> 10 NOS</BILLEDQTY>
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

  