// Gives all the alterIds within the given date range
export const getTallyVoucherAlterIdsWithinDateRange = (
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
              <ID>CUSTOMVOUCHERDATA</ID>
          </HEADER>
          <BODY>
              <DESC>
                  <STATICVARIABLES>
                      <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
                      <SVFROMDATE Type="DATE">${fromDate}</SVFROMDATE>
                             ${
                               companyName
                                 ? `<SVCURRENTCOMPANY>${companyName}</SVCURRENTCOMPANY>`
                                 : ''
                             }
                  </STATICVARIABLES>
                  <TDL>
                      <TDLMESSAGE>
                          <COLLECTION ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No" ISINTERNAL="No" NAME="CUSTOMVOUCHERDATA">
                              <TYPE>VOUCHER</TYPE>
                              <FETCH>ALTERID</FETCH>
                          </COLLECTION>
                      </TDLMESSAGE>
                  </TDL>
              </DESC>
          </BODY>
      </ENVELOPE>`;
};

export const getTallyVoucherAlterIdsWithinDateRangeAfter = (
  maxId: string,
  companyName?: string
) => {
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
                          ${
                            companyName
                              ? `<SVCURRENTCOMPANY>${companyName}</SVCURRENTCOMPANY>`
                              : ''
                          }
                  </STATICVARIABLES>
                  <TDL>
                      <TDLMESSAGE>
                          <COLLECTION ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No" ISINTERNAL="No" NAME="CUSTOMVOUCHERDATA">
                              <TYPE>VOUCHER</TYPE>
                              <FETCH>ALTERID</FETCH>
                              <FILTER>Masterfilter</FILTER>
                          </COLLECTION>
                           <SYSTEM TYPE="Formulae" NAME="Masterfilter">$ALTERID > ${maxId} </SYSTEM>
                      </TDLMESSAGE>
                  </TDL>
              </DESC>
          </BODY>
      </ENVELOPE>`;
};

export const getTallyVouchersWithinAlterIds = (
  alterId1: string,
  alterId2: string,
  voucherTypeNames: string[],
  companyName?: string
) => {
  const groupCondition = voucherTypeNames
    .map((voucherTypeName) => `$VOUCHERTYPENAME = "${voucherTypeName}"`)
    .join(' | ');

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
                       ${
                         companyName
                           ? `<SVCURRENTCOMPANY>${companyName}</SVCURRENTCOMPANY>`
                           : ''
                       }
              </STATICVARIABLES>
              <TDL>
                  <TDLMESSAGE>
                      <COLLECTION ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No" ISINTERNAL="No" NAME="CUSTOMVOUCHERDATA">
                        <TYPE>VOUCHER</TYPE>
                        <FETCH>ACTION,VOUCHERNUMBER,ADDRESS,DATE,ISCANCELLED,PARTYNAME,PARTYLEDGERNAME,PARTYGSTIN,CONSIGNEEGSTIN,CONSIGNEEMAILINGNAME,
                        CONSIGNEEPINCODE,CONSIGNEESTATENAME,COUNTRYOFRESIDENCE,CONSIGNEECOUNTRYNAME,PLACEOFSUPPLY,PARTYPINCODE,AMOUNT,VCHSTATUSDATE,EFFECTIVEDATE,ALTERID,MASTERID,VOUCHERKEY,VOUCHERRETAINKEY,GUID,BASICSHIPDOCUMENTNO,BASICFINALDESTINATION,BASICSHIPVESSELNO,EICHECKPOST,BILLOFLADINGNO,BILLOFLADINGDATE,BASICSHIPPEDBY,STOCKITEMNAME,BILLEDQTY,ACTUALQTY,RATE,RATEDETAILS.LIST,GSTRATEDUTYHEAD,GSTREGISTRATION,VOUCHERTYPENAME,CMPGSTREGISTRATIONTYPE,CMPGSTSTATE,NUMBERINGSTYLE,VCHSTATUSTAXUNIT,GSTNATUREOFRETURN,BASICBUYERADDRESS,IRN,IRNACKNO,IRNACKDATE,IRNQRCODE,CMPGSTIN,GSTREGISTRATION</FETCH>
                        <FETCH>LEDGERENTRIES...Amount</FETCH>
                        <FETCH>ALLLEDGERENTRIES...Amount,
                        ALLLEDGERENTRIES.BILLALLOCATIONS
                        </FETCH>
                        <FETCH>
                        ALLINVENTORYENTRIES...STOCKITEMNAME,
                        ALLINVENTORYENTRIES...RATE,
                        ALLINVENTORYENTRIES...RATEDETAILS.LIST
                        ALLINVENTORYENTRIES...ACTUALQTY,
                        ALLINVENTORYENTRIES...AMOUNT,
                        ALLINVENTORYENTRIES...BILLEDQTY,
                        ALLINVENTORYENTRIES...BATCHALLOCATIONS,
                    </FETCH> 
                    <FILTER>Masterfilter</FILTER>
                      </COLLECTION>
                      <SYSTEM TYPE="Formulae" NAME="Masterfilter">$ALTERID &gt;= ${alterId1} &amp; $ALTERID &lt;= ${alterId2} and (${groupCondition})
                      </SYSTEM>
                  </TDLMESSAGE>
              </TDL>
          </DESC>
      </BODY>
  </ENVELOPE>`;
};

// Gives data > given alterId
export const getTallyVouchersWithAlterId = (
  alterId: string,
  voucherTypeNames: string[],
  companyName?: string
) => {
  const groupCondition = voucherTypeNames
    .map((voucherTypeName) => `$VOUCHERTYPENAME = "${voucherTypeName}"`)
    .join(' | ');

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
                      ${
                        companyName
                          ? `<SVCURRENTCOMPANY>${companyName}</SVCURRENTCOMPANY>`
                          : ''
                      }
                  </STATICVARIABLES>
                  <TDL>
                      <TDLMESSAGE>
                          <COLLECTION ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No" ISINTERNAL="No" NAME="CUSTOMVOUCHERDATA">
                              <TYPE>VOUCHER</TYPE>
                               <FETCH>ACTION,VOUCHERNUMBER,DATE,ISCANCELLED,PARTYNAME,PARTYLEDGERNAME,PARTYGSTIN,CONSIGNEEGSTIN,LEDGERENTRIES.LIST,ALLLEDGERENTRIES,AMOUNT,VCHSTATUSDATE,EFFECTIVEDATE,ALTERID,MASTERID,VOUCHERKEY,VOUCHERRETAINKEY,GUID,BASICSHIPDOCUMENTNO,BASICFINALDESTINATION,BASICSHIPVESSELNO,EICHECKPOST,BILLOFLADINGNO,BILLOFLADINGDATE,BASICSHIPPEDBY,IRN,IRNACKDATE,ALLINVENTORYENTRIES.LIST,STOCKITEMNAME,BILLEDQTY,ACTUALQTY,RATE,BATCHALLOCATIONS.LIST/BATCHNAME,BATCHALLOCATIONS.LIST/ORDERNO,RATEDETAILS.LIST,GSTRATEDUTYHEAD,GSTREGISTRATION,VOUCHERTYPENAME,CMPGSTREGISTRATIONTYPE,CMPGSTSTATE,NUMBERINGSTYLE,VCHSTATUSTAXUNIT,GSTNATUREOFRETURN</FETCH>
                              <FILTER>Masterfilter</FILTER>
                          </COLLECTION>
                          <SYSTEM TYPE="Formulae" NAME="Masterfilter">$ALTERID > ${alterId} and (${groupCondition})</SYSTEM>
                      </TDLMESSAGE>
                  </TDL>
              </DESC>
          </BODY>
      </ENVELOPE>
    `;
};

// Gives data for given date range
export const getTallyVouchersWithDateRange = (
  fromDate: string,
  toDate: string,
  voucherTypeNames: string[]
) => {
  const groupCondition = voucherTypeNames
    .map((voucherTypeName) => `$VOUCHERTYPENAME = "${voucherTypeName}"`)
    .join(' | ');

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
                       <SVCURRENTCOMPANY>$$CurrentCompany</SVCURRENTCOMPANY>
                  </STATICVARIABLES>
                  <TDL>
                      <TDLMESSAGE>
                          <COLLECTION ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No" ISINTERNAL="No" NAME="CUSTOMVOUCHERDATA">
                              <TYPE>VOUCHER</TYPE>
                              <FETCH>ACTION,VOUCHERNUMBER,DATE,ISCANCELLED,PARTYNAME,PARTYLEDGERNAME,PARTYGSTIN,CONSIGNEEGSTIN,LEDGERENTRIES.LIST,ALLLEDGERENTRIES,AMOUNT,VCHSTATUSDATE,EFFECTIVEDATE,ALTERID,MASTERID,VOUCHERKEY,VOUCHERRETAINKEY,GUID,BASICSHIPDOCUMENTNO,BASICFINALDESTINATION,BASICSHIPVESSELNO,EICHECKPOST,BILLOFLADINGNO,BILLOFLADINGDATE,BASICSHIPPEDBY,IRN,IRNACKDATE,ALLINVENTORYENTRIES.LIST,STOCKITEMNAME,BILLEDQTY,ACTUALQTY,RATE,BATCHALLOCATIONS.LIST/BATCHNAME,BATCHALLOCATIONS.LIST/ORDERNO,RATEDETAILS.LIST,GSTRATEDUTYHEAD,GSTREGISTRATION,VOUCHERTYPENAME,CMPGSTREGISTRATIONTYPE,CMPGSTSTATE,NUMBERINGSTYLE,VCHSTATUSTAXUNIT,GSTNATUREOFRETURN</FETCH>
                              <FILTER>IsVoucherGroup</FILTER>
                          </COLLECTION>
                          <SYSTEM TYPE="Formulae" NAME="IsVoucherGroup">$PARENT = ${groupCondition}</SYSTEM>
                      </TDLMESSAGE>
                  </TDL>
              </DESC>
          </BODY>
      </ENVELOPE>
    `;
};
