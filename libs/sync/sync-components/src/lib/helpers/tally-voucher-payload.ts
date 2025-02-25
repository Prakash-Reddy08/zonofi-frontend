import { GetSalesOrderResponse } from '../../../../sync-store/src/lib/mdm';
// Gives all the alterIds within the given date range
export const getTallyVoucherAlterIdsWithinDateRange = (
  fromDate: string,
  toDate: string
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
                      <SVTODATE Type="DATE">${toDate}</SVTODATE>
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

export const getTallyVoucherAlterIdsWithinDateRangeAfter = (maxId: string) => {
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
                  <TDL>
                      <TDLMESSAGE>
                          <COLLECTION ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No" ISINTERNAL="No" NAME="CUSTOMVOUCHERDATA">
                              <TYPE>VOUCHER</TYPE>
                              <FETCH>ACTION,VOUCHERNUMBER,DATE,ISCANCELLED,PARTYNAME,PARTYLEDGERNAME,PARTYGSTIN,CONSIGNEEGSTIN,LEDGERENTRIES.LIST,ALLLEDGERENTRIES,AMOUNT,VCHSTATUSDATE,EFFECTIVEDATE,ALTERID,MASTERID,VOUCHERKEY,VOUCHERRETAINKEY,GUID,BASICSHIPDOCUMENTNO,BASICFINALDESTINATION,BASICSHIPVESSELNO,EICHECKPOST,BILLOFLADINGNO,BILLOFLADINGDATE,BASICSHIPPEDBY,IRN,IRNACKDATE,ALLINVENTORYENTRIES.LIST,STOCKITEMNAME,BILLEDQTY,ACTUALQTY,RATE,BATCHALLOCATIONS.LIST/BATCHNAME,BATCHALLOCATIONS.LIST/ORDERNO,RATEDETAILS.LIST,GSTRATEDUTYHEAD,GSTREGISTRATION,VOUCHERTYPENAME,CMPGSTREGISTRATIONTYPE,CMPGSTSTATE,NUMBERINGSTYLE,VCHSTATUSTAXUNIT,GSTNATUREOFRETURN</FETCH>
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
                      <SVTODATE Type="DATE">${toDate}</SVTODATE>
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
                              }" VCHTYPE="Sales Order" ACTION="${
                                order?.state === 'Cancelled'
                                  ? 'Cancel'
                                  : 'Create'
                              }">
                                  <DATE>${order?.date}</DATE>   
                                  <VCHSTATUSDATE>${order?.date}</VCHSTATUSDATE>
                                  <PARTYNAME>${
                                    order?.customerFirmName
                                  }</PARTYNAME>
                                  <VOUCHERTYPENAME>Sales Order</VOUCHERTYPENAME>
                                  <PARTYLEDGERNAME>${
                                    order?.customerFirmName
                                  }</PARTYLEDGERNAME>
                                  <REFERENCE>${
                                    order?.refOrderNumber
                                  }</REFERENCE>
    
                                  ${order.lines
                                    .map(
                                      (item) => `
                                  <ALLINVENTORYENTRIES.LIST>
                                      <STOCKITEMNAME>${
                                        item?.name
                                      }</STOCKITEMNAME>
                                      <RATE>${item?.listPrice}${
                                        item?.uom || ''
                                      }</RATE>
                                      <AMOUNT>${item?.linePrice}</AMOUNT>
                                      <ACTUALQTY>${item?.quantity}${
                                        item?.uom || ''
                                      }</ACTUALQTY>
                                      <BILLEDQTY>${item?.quantity}${
                                        item?.uom || ''
                                      }</BILLEDQTY>
                                      <BATCHALLOCATIONS.LIST> 
                                          <GODOWNNAME>Main Location</GODOWNNAME>
                                          <AMOUNT>${item?.linePrice}</AMOUNT>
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
