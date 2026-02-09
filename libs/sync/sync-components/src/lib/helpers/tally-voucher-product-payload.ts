export const getTallyVoucherProductsWithDateRange = (
  fromDate: string,
  companyName?: string,
  excludedProductCategories?: string[]
) => {
  const excludeConditionSuffix =
    excludedProductCategories && excludedProductCategories?.length > 0
      ? ' AND NOT (' +
        excludedProductCategories
          .map((stockGroup) => `$PARENT = "${stockGroup}"`)
          .join(' OR ') +
        ')'
      : '';

  return `
     <ENVELOPE>
    <HEADER>
        <VERSION>1</VERSION>
        <TALLYREQUEST>Export</TALLYREQUEST>
        <TYPE>COLLECTION</TYPE>
        <ID>CUSTOMSTOCKITEMCOL</ID>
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
                    <COLLECTION NAME="CUSTOMSTOCKITEMCOL">
                        <TYPE>StockItem</TYPE>
                        <BELONGSTO>Yes</BELONGSTO>
                        <FETCH>NAME,GUID,GSTAPPLICABLE,GSTDETAILS.LIST,ALTERID,MRPDETAILS.LIST,BASEUNITS,ISDELETED,HSNDETAILS.LIST,FULLPRICELIST.LIST,PRICELEVELLIST.LIST,RATE,OPENINGBALANCE,OPENINGRATE,OPENINGVALUE,CLOSINGBALANCE,STATEWISEDETAILS.LIST,RATEDETAILS.LIST,GSTRATEDUTYHEAD,GSTRATE,HSNCODE,MRPRATEDETAILS.LIST,MRPRATE,FULLPRICELIST.LIST,PARENT,STANDARDPRICELIST,STANDARDCOSTLIST,DENOMINATOR,ADDITIONALUNITS,BASEUNITS</FETCH>
                        <FILTER>HasTransaction</FILTER>
                    </COLLECTION>
                    <SYSTEM TYPE="Formula" NAME="HasTransaction">
                        (NOT $$IsEmpty:$LastVoucherDate AND $LastVoucherDate > ##SVFROMDATE)${excludeConditionSuffix}
                    </SYSTEM>
                </TDLMESSAGE>
            </TDL>
        </DESC>
    </BODY>
</ENVELOPE>`;
};

export const getTallyVoucherProductsWithAlterId = (
  alterId: string,
  companyName?: string,
  excludedProductCategories?: string[]
) => {
  const excludeConditionSuffix =
    excludedProductCategories && excludedProductCategories?.length > 0
      ? ' AND NOT (' +
        excludedProductCategories
          .map((stockGroup) => `$PARENT = "${stockGroup}"`)
          .join(' OR ') +
        ')'
      : '';

  return `
      <ENVELOPE>
    <HEADER>
        <VERSION>1</VERSION>
        <TALLYREQUEST>Export</TALLYREQUEST>
        <TYPE>COLLECTION</TYPE>
        <ID>CUSTOMSTOCKITEMCOL</ID>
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
                    <COLLECTION NAME="CUSTOMSTOCKITEMCOL">
                        <TYPE>StockItem</TYPE>
                        <BELONGSTO>Yes</BELONGSTO>
                        <FETCH>NAME,GUID,GSTAPPLICABLE,GSTDETAILS.LIST,ALTERID,MRPDETAILS.LIST,BASEUNITS,ISDELETED,HSNDETAILS.LIST,FULLPRICELIST.LIST,PRICELEVELLIST.LIST,RATE,OPENINGBALANCE,OPENINGRATE,OPENINGVALUE,CLOSINGBALANCE,STATEWISEDETAILS.LIST,RATEDETAILS.LIST,GSTRATEDUTYHEAD,GSTRATE,HSNCODE,MRPRATEDETAILS.LIST,MRPRATE,FULLPRICELIST.LIST,PARENT,STANDARDPRICELIST,STANDARDCOSTLIST,DENOMINATOR,ADDITIONALUNITS,BASEUNITS</FETCH>
                        <FILTER>HasTransaction</FILTER>
                    </COLLECTION>
                    <SYSTEM TYPE="Formula" NAME="HasTransaction">
                      ($ALTERID > ${alterId} AND NOT $$IsEmpty:$LastVoucherDate AND $LastVoucherDate > ##SVFROMDATE)${excludeConditionSuffix}
                    </SYSTEM>
                </TDLMESSAGE>
            </TDL>
        </DESC>
    </BODY>
</ENVELOPE>`;
};

export const getTallyVoucherProducts = (
  fromDate: string,
  alterId?: string,
  companyName?: string,
  excludedProductCategories?: string[]
) => {
  // const alterIdNumber = Number(alterId);
  // const alterIdCondition =
  //   alterIdNumber > 0 ? `OR ($ALTERID > ${alterIdNumber})` : '';

  const excludeConditionSuffix =
    excludedProductCategories && excludedProductCategories?.length > 0
      ? ' AND NOT (' +
        excludedProductCategories
          .map((stockGroup) => `$PARENT = "${stockGroup}"`)
          .join(' OR ') +
        ')'
      : '';

  return `
  <ENVELOPE>
    <HEADER>
      <VERSION>1</VERSION>
      <TALLYREQUEST>Export</TALLYREQUEST>
      <TYPE>COLLECTION</TYPE>
      <ID>CUSTOMSTOCKITEMCOL</ID>
    </HEADER>
    <BODY>
      <DESC>
        <STATICVARIABLES>
          <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
          <SVFROMDATE TYPE="Date">${fromDate}</SVFROMDATE>
           ${
             companyName
               ? `<SVCURRENTCOMPANY>${companyName}</SVCURRENTCOMPANY>`
               : ''
           }
        </STATICVARIABLES>
        <TDL>
          <TDLMESSAGE>
            <COLLECTION NAME="CUSTOMSTOCKITEMCOL">
              <TYPE>StockItem</TYPE>
              <BELONGSTO>Yes</BELONGSTO>
              <FETCH>NAME,GUID,GSTAPPLICABLE,GSTDETAILS.LIST,ALTERID,MRPDETAILS.LIST,BASEUNITS,ISDELETED,HSNDETAILS.LIST,FULLPRICELIST.LIST,PRICELEVELLIST.LIST,RATE,OPENINGBALANCE,OPENINGRATE,OPENINGVALUE,CLOSINGBALANCE,STATEWISEDETAILS.LIST,RATEDETAILS.LIST,GSTRATEDUTYHEAD,GSTRATE,HSNCODE,MRPRATEDETAILS.LIST,MRPRATE,FULLPRICELIST.LIST,PARENT,DENOMINATOR,ADDITIONALUNITS,BASEUNITS</FETCH>
              <FILTER>HasTransaction</FILTER>
            </COLLECTION>
            <SYSTEM TYPE="Formula" NAME="HasTransaction">
              (NOT $$IsEmpty:$LastVoucherDate AND $LastVoucherDate > ##SVFROMDATE)${excludeConditionSuffix}
            </SYSTEM>
          </TDLMESSAGE>
        </TDL>
      </DESC>
    </BODY>
  </ENVELOPE>`;
};
