// Gives all the alterIds within the given date range
export const getTallyProductAlterIdsWithinDateRange = (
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
        <ID>CUSTOMSTOCKITEMCOL</ID>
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
                    <COLLECTION ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No" ISINTERNAL="No" NAME="CUSTOMSTOCKITEMCOL">
                        <TYPE>STOCKITEM</TYPE>
                        <FETCH>ALTERID</FETCH>
                    </COLLECTION>
                </TDLMESSAGE>
            </TDL>
        </DESC>
    </BODY>
</ENVELOPE>`;
};

export const getTallyProductsWithinAlterIds = (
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
                        <COLLECTION ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No" ISINTERNAL="No" NAME="CUSTOMSTOCKITEMCOL">
                            <TYPE>STOCKITEM</TYPE>
                            <FETCH>NAME,PARENT,GUID,GSTAPPLICABLE,GSTDETAILS.LIST,ALTERID,MRPDETAILS.LIST,BASEUNITS,ISDELETED,HSNDETAILS.LIST,FULLPRICELIST.LIST,PRICELEVELLIST.LIST,RATE,OPENINGBALANCE,OPENINGRATE,OPENINGVALUE,STATEWISEDETAILS.LIST,RATEDETAILS.LIST,GSTRATEDUTYHEAD,GSTRATE,HSNCODE,MRPRATEDETAILS.LIST,MRPRATE,FULLPRICELIST.LIST,DENOMINATOR,ADDITIONALUNITS,BASEUNITS</FETCH>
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
export const getTallyProductsWithAlterId = (
  alterId: string,
  companyName: string
) => {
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
                        ${
                          companyName
                            ? `<SVCURRENTCOMPANY>${companyName}</SVCURRENTCOMPANY>`
                            : ''
                        }
                </STATICVARIABLES>
                <TDL>
                    <TDLMESSAGE>
                        <COLLECTION ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No" ISINTERNAL="No" NAME="CUSTOMSTOCKITEMCOL">
                            <TYPE>STOCKITEM</TYPE>
                            <FETCH>NAME,PARENT,GUID,GSTAPPLICABLE,GSTDETAILS.LIST,ALTERID,MRPDETAILS.LIST,BASEUNITS,ISDELETED,HSNDETAILS.LIST,FULLPRICELIST.LIST,PRICELEVELLIST.LIST,RATE,OPENINGBALANCE,OPENINGRATE,OPENINGVALUE,STATEWISEDETAILS.LIST,RATEDETAILS.LIST,GSTRATEDUTYHEAD,GSTRATE,HSNCODE,MRPRATEDETAILS.LIST,MRPRATE,FULLPRICELIST.LIST,STANDARDPRICELIST,STANDARDCOSTLIST,DENOMINATOR,ADDITIONALUNITS,BASEUNITS</FETCH>
                            <FILTER>Masterfilter</FILTER>
                        </COLLECTION>
                        <SYSTEM TYPE="Formulae" NAME="Masterfilter">$ALTERID > ${alterId}</SYSTEM>
                    </TDLMESSAGE>
                </TDL>
            </DESC>
        </BODY>
    </ENVELOPE>`;
};

// Gives data for given date range
export const getTallyProductsWithDateRange = (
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
            <ID>CUSTOMSTOCKITEMCOL</ID>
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
                        <COLLECTION ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No" ISINTERNAL="No" NAME="CUSTOMSTOCKITEMCOL">
                            <TYPE>STOCKITEM</TYPE>
                            <FETCH>NAME,PARENT,GUID,GSTAPPLICABLE,GSTDETAILS.LIST,ALTERID,MRPDETAILS.LIST,BASEUNITS,ISDELETED,HSNDETAILS.LIST,FULLPRICELIST.LIST,PRICELEVELLIST.LIST,RATE,OPENINGBALANCE,OPENINGRATE,OPENINGVALUE,STATEWISEDETAILS.LIST,RATEDETAILS.LIST,GSTRATEDUTYHEAD,GSTRATE,HSNCODE,MRPRATEDETAILS.LIST,MRPRATE,FULLPRICELIST.LIST,STANDARDPRICELIST,STANDARDCOSTLIST,DENOMINATOR,ADDITIONALUNITS,BASEUNITS</FETCH>
                        </COLLECTION>
                    </TDLMESSAGE>
                </TDL>
            </DESC>
        </BODY>
    </ENVELOPE>`;
};
