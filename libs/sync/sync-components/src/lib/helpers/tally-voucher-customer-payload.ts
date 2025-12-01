export const getTallyVoucherCustomerWithDateRange = (
  fromDate: string,
  toDate: string,
  companyName?: string
) => {
  return `
      <ENVELOPE>
    <HEADER>
        <VERSION>1</VERSION>
        <TALLYREQUEST>EXPORT</TALLYREQUEST>
        <TYPE>COLLECTION</TYPE>
        <ID>ActiveDebtors</ID>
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
                    <COLLECTION NAME="ActiveDebtors" ISMODIFY="No" ISFIXED="No">
                        <TYPE>Ledger</TYPE>
                        <CHILDOF>$$GroupSundryDebtors</CHILDOF>
                        <BELONGSTO>Yes</BELONGSTO>
                        <FETCH>GUID,Name,Parent,OpeningBalance,ClosingBalance,PARTYGSTIN,BILLCREDITPERIOD,LEDGERMOBILE,LEDGERPHONE,LEDGERCOUNTRYISCODE,COUNTRYOFRESIDENCE,ISDELETED,ALTERID,EMAIL,PRIORSTATENAME,LEDGSTREGDETAILS.LIST,GSTIN,LEDMAILINGDETAILS.LIST,ADDRESS.LIST,ADDRESS,PINCODE,PRICELEVEL,LastVoucherDate</FETCH>
                        <FILTER>HasTransaction</FILTER>
                    </COLLECTION>
                    <SYSTEM TYPE="Formula" NAME="HasTransaction">
                        NOT $$IsEmpty:$LastVoucherDate AND $LastVoucherDate > ##SVFROMDATE
                    </SYSTEM>
                </TDLMESSAGE>
            </TDL>
        </DESC>
    </BODY>
</ENVELOPE>`;
};

export const getTallyVoucherCustomersWithAlterId = (
  fromDate: string,
  toDate: string,
  alterId: string,
  companyName?: string
) => {
  return `
         <ENVELOPE>
    <HEADER>
        <VERSION>1</VERSION>
        <TALLYREQUEST>EXPORT</TALLYREQUEST>
        <TYPE>COLLECTION</TYPE>
        <ID>ActiveDebtors</ID>
    </HEADER>
    <BODY>
        <DESC>
            <STATICVARIABLES>
                <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
                <SVFROMDATE TYPE="Date">${fromDate}</SVFROMDATE>
                <SVTODATE TYPE="Date">${toDate}</SVTODATE>
                 ${
                   companyName
                     ? `<SVCURRENTCOMPANY>${companyName}</SVCURRENTCOMPANY>`
                     : ''
                 }
            </STATICVARIABLES>
            <TDL>
                <TDLMESSAGE>
                    <COLLECTION NAME="ActiveDebtors" ISMODIFY="No" ISFIXED="No">
                        <TYPE>Ledger</TYPE>
                        <CHILDOF>$$GroupSundryDebtors</CHILDOF>
                        <BELONGSTO>Yes</BELONGSTO>
                        <FETCH>GUID,Name,Parent,OpeningBalance,ClosingBalance,PARTYGSTIN,BILLCREDITPERIOD,LEDGERMOBILE,LEDGERPHONE,LEDGERCOUNTRYISCODE,COUNTRYOFRESIDENCE,ISDELETED,ALTERID,EMAIL,PRIORSTATENAME,LEDGSTREGDETAILS.LIST,GSTIN,LEDMAILINGDETAILS.LIST,ADDRESS.LIST,ADDRESS,PINCODE,PRICELEVEL,LastVoucherDate</FETCH>
                        <FILTER>HasTransaction</FILTER>
                    </COLLECTION>
                    <SYSTEM TYPE="Formula" NAME="HasTransaction">
                        $ALTERID > ${alterId} AND NOT $$IsEmpty:$LastVoucherDate AND $LastVoucherDate > ##SVFROMDATE
                    </SYSTEM>
                </TDLMESSAGE>
            </TDL>
        </DESC>
    </BODY>
</ENVELOPE>
        `;
};

export const getTallyVoucherCustomer = (
  fromDate: string,
  toDate: string,
  alterId?: string,
  companyName?: string
) => {
  // const alterIdNumber = Number(alterId);
  // const alterIdCondition =
  //   alterIdNumber > 0 ? `OR ($ALTERID > ${alterIdNumber})` : '';

  return `
  <ENVELOPE>
    <HEADER>
      <VERSION>1</VERSION>
      <TALLYREQUEST>EXPORT</TALLYREQUEST>
      <TYPE>COLLECTION</TYPE>
      <ID>ActiveDebtors</ID>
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
            <COLLECTION NAME="ActiveDebtors" ISMODIFY="No" ISFIXED="No">
              <TYPE>Ledger</TYPE>
              <CHILDOF>$$GroupSundryDebtors</CHILDOF>
              <BELONGSTO>Yes</BELONGSTO>
              <FETCH>GUID,Name,Parent,OpeningBalance,ClosingBalance,PARTYGSTIN,BILLCREDITPERIOD,LEDGERMOBILE,LEDGERPHONE,LEDGERCOUNTRYISCODE,COUNTRYOFRESIDENCE,ISDELETED,ALTERID,EMAIL,PRIORSTATENAME,LEDGSTREGDETAILS.LIST,GSTIN,LEDMAILINGDETAILS.LIST,ADDRESS.LIST,ADDRESS,PINCODE,PRICELEVEL,LastVoucherDate</FETCH>
              <FILTER>HasTransaction</FILTER>
            </COLLECTION>
            <SYSTEM TYPE="Formula" NAME="HasTransaction">
              NOT $$IsEmpty:$LastVoucherDate AND $LastVoucherDate > ##SVFROMDATE
            </SYSTEM>
          </TDLMESSAGE>
        </TDL>
      </DESC>
    </BODY>
  </ENVELOPE>`;
};
