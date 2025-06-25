export const getTallySalesOrderVoucher = (
  date: string,
  companyName?: string
) => {
  return `
    <ENVELOPE>
      <HEADER>
        <VERSION>1</VERSION>
        <TALLYREQUEST>EXPORT</TALLYREQUEST>
        <TYPE>COLLECTION</TYPE>
        <ID>VOUCHER</ID>
      </HEADER>
      <BODY>
        <DESC>
          <STATICVARIABLES>
            <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
            <SVFROMDATE Type="DATE">${date}</SVFROMDATE>
            ${
              companyName
                ? `<SVCURRENTCOMPANY>${companyName}</SVCURRENTCOMPANY>`
                : ''
            }
          </STATICVARIABLES>
          <TDL>
            <TDLMESSAGE>
              <COLLECTION NAME="VOUCHER" ISMODIFY="No" ISFIXED="No">
                <TYPE>VOUCHER</TYPE>
                <FETCH>REFERENCE</FETCH>
              </COLLECTION>
            </TDLMESSAGE>
          </TDL>
        </DESC>
      </BODY>
    </ENVELOPE>`;
};

export const getTallySalesOrderInsert = (
  orders: any[],
  companyName?: string
) => {
  if (!orders || orders.length === 0) return null;

  const order = orders[0];
  const orderItems = order.items || [];

  const stockItems = orderItems
    .map((item: any) => {
      return `
        <STOCKITEM>
          <NAME>${item.productName}</NAME>
          <RATE>${item.price}</RATE>
          <AMOUNT>${item.price * item.quantity}</AMOUNT>
          <QUANTITY>${item.quantity}</QUANTITY>
        </STOCKITEM>`;
    })
    .join('');

  return `
    <ENVELOPE>
      <HEADER>
        <VERSION>1</VERSION>
        <TALLYREQUEST>IMPORT</TALLYREQUEST>
        <TYPE>DATA</TYPE>
        <ID>VOUCHER</ID>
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
        </DESC>
        <DATA>
          <TALLYMESSAGE>
            <VOUCHER VCHTYPE="Sales" ACTION="Create">
              <DATE>${order.date}</DATE>
              <REFERENCE>${order.refOrderNumber}</REFERENCE>
              <PARTYLEDGERNAME>${order.customerName}</PARTYLEDGERNAME>
              <VOUCHERTYPENAME>Sales</VOUCHERTYPENAME>
              <ALLLEDGERENTRIES.LIST>
                <LEDGERNAME>${order.customerName}</LEDGERNAME>
                <ISDEEMEDPOSITIVE>No</ISDEEMEDPOSITIVE>
                <AMOUNT>${order.totalAmount}</AMOUNT>
              </ALLLEDGERENTRIES.LIST>
              <ALLLEDGERENTRIES.LIST>
                <LEDGERNAME>Sales Account</LEDGERNAME>
                <ISDEEMEDPOSITIVE>Yes</ISDEEMEDPOSITIVE>
                <AMOUNT>-${order.totalAmount}</AMOUNT>
              </ALLLEDGERENTRIES.LIST>
              <ALLSTOCKENTRIES.LIST>
                ${stockItems}
              </ALLSTOCKENTRIES.LIST>
            </VOUCHER>
          </TALLYMESSAGE>
        </DATA>
      </BODY>
    </ENVELOPE>`;
};
