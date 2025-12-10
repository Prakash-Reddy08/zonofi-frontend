// Gives all the alterIds within the given date range
export const getTallyCustomerAlterIdsWithinDateRange = (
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
                        <FETCH>ALTERID</FETCH>
                    </COLLECTION>
                </TDLMESSAGE>
            </TDL>
        </DESC>
    </BODY>
</ENVELOPE>`;
};

export const getTallyCustomersWithinAlterIds = (
  alterId1: string,
  alterId2: string,
  companyName?: string
) => {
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
                            <CHILDOF>$$GroupSundryDebtors</CHILDOF>
                            <FETCH>NAME,PARENT,GUID,PARTYGSTIN,BILLCREDITPERIOD,LEDGERMOBILE,LEDGERPHONE,LEDGERCOUNTRYISCODE,COUNTRYOFRESIDENCE,ISDELETED,ALTERID,EMAIL,PRIORSTATENAME,LEDGSTREGDETAILS.LIST,GSTIN,LEDMAILINGDETAILS.LIST,ADDRESS.LIST,ADDRESS,PINCODE,PRICELEVEL</FETCH>
                            <FILTER>Masterfilter</FILTER>
                        </COLLECTION>
                        <SYSTEM TYPE="Formulae" NAME="Masterfilter">$ALTERID &gt;= ${alterId1} &amp; $ALTERID &lt;= ${alterId2}
                        </SYSTEM>
                    </TDLMESSAGE>
                </TDL>
            </DESC>
        </BODY>
    </ENVELOPE>`;
};

// Gives data > given alterId
// export const getTallyCustomersWithAlterId = (
//   alterId: string,
//   groupNames: string[]
// ) => {
//   const groupCondition = groupNames
//     .map((groupName) => `$PARENT = "${groupName}"`)
//     .join(' | ');

//   return `
//       <ENVELOPE>
//           <HEADER>
//               <VERSION>1</VERSION>
//               <TALLYREQUEST>EXPORT</TALLYREQUEST>
//               <TYPE>COLLECTION</TYPE>
//               <ID>CUSTOMERDATA</ID>
//           </HEADER>
//           <BODY>
//               <DESC>
//                   <STATICVARIABLES>
//                       <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
//                   </STATICVARIABLES>
//                   <TDL>
//                       <TDLMESSAGE>
//                           <COLLECTION ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No" ISINTERNAL="No" NAME="CUSTOMERDATA">
//                               <TYPE>LEDGER</TYPE>
//                               <FETCH>NAME,PARENT,GUID,PARTYGSTIN,BILLCREDITPERIOD,LEDGERMOBILE,LEDGERCOUNTRYISCODE,COUNTRYOFRESIDENCE,ISDELETED,ALTERID,EMAIL,PRIORSTATENAME,LEDGSTREGDETAILS.LIST,GSTIN,LEDMAILINGDETAILS.LIST,ADDRESS.LIST,ADDRESS,PINCODE,PRICELEVEL</FETCH>
//                               <FILTER>Masterfilter</FILTER>
//                           </COLLECTION>
//                           <SYSTEM TYPE="Formulae" NAME="Masterfilter">$ALTERID > ${alterId} and (${groupCondition})</SYSTEM>
//                       </TDLMESSAGE>
//                   </TDL>
//               </DESC>
//           </BODY>
//       </ENVELOPE>
//     `;
// };

export const getTallyCustomersWithAlterId = (
  alterId: string,
  companyName: string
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
                        <FETCH>GUID,Name,Parent,OpeningBalance,ClosingBalance,PARTYGSTIN,BILLCREDITPERIOD,LEDGERMOBILE,LEDGERPHONE,LEDGERCOUNTRYISCODE,COUNTRYOFRESIDENCE,ISDELETED,ALTERID,EMAIL,PRIORSTATENAME,LEDGSTREGDETAILS.LIST,GSTIN,LEDMAILINGDETAILS.LIST,ADDRESS.LIST,ADDRESS,PINCODE,PRICELEVEL</FETCH>
                        <FILTER>Masterfilter</FILTER>
                    </COLLECTION>
                    <SYSTEM TYPE="Formulae" NAME="Masterfilter">$ALTERID > ${alterId}</SYSTEM>
                </TDLMESSAGE>
            </TDL>
        </DESC>
    </BODY>
</ENVELOPE>
      `;
};

// Gives data for given date range
// export const getTallyCustomerWithDateRange = (
//   fromDate: string,
//   toDate: string,
//   groupNames: string[]
// ): string => {
//   const groupCondition = groupNames
//     .map((groupName) => `$PARENT = "${groupName}"`)
//     .join(' | ');

//   return `
//       <ENVELOPE>
//           <HEADER>
//               <VERSION>1</VERSION>
//               <TALLYREQUEST>EXPORT</TALLYREQUEST>
//               <TYPE>COLLECTION</TYPE>
//               <ID>CUSTOMERDATA</ID>
//           </HEADER>
//           <BODY>
//               <DESC>
//                   <STATICVARIABLES>
//                       <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
//                       <SVFROMDATE Type="DATE">${fromDate}</SVFROMDATE>
//                       <SVTODATE Type="DATE">${toDate}</SVTODATE>
//                   </STATICVARIABLES>
//                   <TDL>
//                       <TDLMESSAGE>
//                           <COLLECTION ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No" ISINTERNAL="No" NAME="CUSTOMERDATA">
//                               <TYPE>LEDGER</TYPE>
//                               <FETCH>NAME,PARENT,GUID,PARTYGSTIN,BILLCREDITPERIOD,LEDGERMOBILE,LEDGERCOUNTRYISCODE,COUNTRYOFRESIDENCE,ISDELETED,ALTERID,EMAIL,PRIORSTATENAME,LEDGSTREGDETAILS.LIST,GSTIN,LEDMAILINGDETAILS.LIST,ADDRESS.LIST,ADDRESS,PINCODE,PRICELEVEL</FETCH>
//                               <FILTER>IsCustomerGroup</FILTER>
//                           </COLLECTION>
//                           <SYSTEM TYPE="Formulae" NAME="IsCustomerGroup">${groupCondition}</SYSTEM>
//                       </TDLMESSAGE>
//                   </TDL>
//               </DESC>
//           </BODY>
//       </ENVELOPE>
//     `;
// };

export const getTallyCustomerWithDateRange = (
  fromDate: string,
  toDate: string,
  companyName: string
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
                        <FETCH>GUID,Name,Parent,OpeningBalance,ClosingBalance,PARTYGSTIN,BILLCREDITPERIOD,LEDGERMOBILE,LEDGERPHONE,LEDGERCOUNTRYISCODE,COUNTRYOFRESIDENCE,ISDELETED,ALTERID,EMAIL,PRIORSTATENAME,LEDGSTREGDETAILS.LIST,GSTIN,LEDMAILINGDETAILS.LIST,ADDRESS.LIST,ADDRESS,PINCODE,PRICELEVEL</FETCH>
                    </COLLECTION>
                </TDLMESSAGE>
            </TDL>
        </DESC>
    </BODY>
</ENVELOPE>
    `;
};

export const getTallyTrailBalanceWithDateRange = (
  fromDate: string,
  toDate: string,
  companyName: string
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
                    <COLLECTION NAME="ActiveDebtors" ISINITIALIZE="Yes">
                        <TYPE>Ledger</TYPE>
                         <CHILDOF>$$GroupSundryDebtors</CHILDOF>
                        <NATIVEMETHOD>Name</NATIVEMETHOD>
                        <NATIVEMETHOD>Guid,Parent,OpeningBalance,ClosingBalance,alterId</NATIVEMETHOD>
                    </COLLECTION>
                  </TDLMESSAGE>
              </TDL>
          </DESC>
      </BODY>
  </ENVELOPE>
      `;
};
// export const getTallyTrailBalanceWithDateRange = (
//   fromDate: string,
//   toDate: string,
//   ledgerNames: string[],
//   companyName?: string
// ) => {
//   const ledgerCondition =
//     ledgerNames.length > 0
//       ? ledgerNames.map((ledgerName) => `$Name = "${ledgerName}"`).join(' OR ')
//       : '1=1';

//   return `
//   <ENVELOPE>
//     <HEADER>
//         <VERSION>1</VERSION>
//         <TALLYREQUEST>EXPORT</TALLYREQUEST>
//         <TYPE>COLLECTION</TYPE>
//         <ID>Ledger Outstandings</ID>
//     </HEADER>
//     <BODY>
//         <DESC>
//             <STATICVARIABLES>
//                 <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
//                       <SVFROMDATE Type="DATE">${fromDate}</SVFROMDATE>
//                       <SVTODATE Type="DATE">${toDate}</SVTODATE>
//                               ${
//                                 companyName
//                                   ? `<SVCURRENTCOMPANY>${companyName}</SVCURRENTCOMPANY>`
//                                   : ''
//                               }
//             </STATICVARIABLES>
//             <TDL>
//                 <TDLMESSAGE>
//                     <COLLECTION NAME='Ledger Outstandings' ISMODIFY='Yes'>
//                         <NATIVEMETHOD>openingBalance, closingBalance</NATIVEMETHOD>
//                         <NATIVEMETHOD>guid</NATIVEMETHOD>
//                         <COMPUTE>parentGuid:$GUID:GROUP:$parent</COMPUTE>
//                         <COMPUTE>masterReservedName:$ReservedName:Group:$_PrimaryGroup</COMPUTE>
//                         <FILTERS>OnlySelectedLedgers</FILTERS>
//                     </COLLECTION>
//                     <SYSTEM TYPE="Formulae" NAME="OnlySelectedLedgers">
//                         ${ledgerCondition}
//                     </SYSTEM>
//                 </TDLMESSAGE>
//             </TDL>
//         </DESC>
//     </BODY>
// </ENVELOPE>
//   `;
// };
