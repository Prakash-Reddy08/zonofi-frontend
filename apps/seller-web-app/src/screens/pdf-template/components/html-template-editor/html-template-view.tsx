import React, { useEffect, useRef, useState } from 'react';
import './HtmlEditorNotepad.scss';

interface HtmlEditorNotepadProps {
  activeTab: string;
}

export const HtmlEditorNotepad: React.FC<HtmlEditorNotepadProps> = ({
  activeTab,
}) => {
  const [content, setContent] = useState<string>(
    `<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Document</title>
  <style>
    @font-face {
      font-family: Segoe;
      src: url("./fonts/Segoe-UI.ttf") format("truetype");
    }

    @font-face {
      font-family: Segoe-SemiBold;
      src: url("./fonts/Segoe-UI-SemiBold.ttf") format("truetype");
    }

    @font-face {
      font-family: Segoe-Bold;
      src: url("./fonts/Segoe-UI-Bold.ttf") format("truetype");
    }

    body {
      padding: 0;
      margin: 0;
      font-family: Segoe;
    }

    #ledger_download {
      padding: 10px 0;
      margin: 0;
      background: #f4f5f4;
      width: 100%;
    }

    .ledger_download_main {
      background: #fff;
      max-width: 990px;
      width: 100%;
      padding: 32px;
      margin: 0 auto;
    }

    .ledger_download_main .topSection h1 {
      font-size: 20px;
      text-align: center;
      padding: 0 0 10px;
      margin: 0;
      color: #1d1d22;
      font-family: Segoe-SemiBold;
    }

    .ledger_download_main .topSection p {
      font-size: 16px;
      text-align: center;
      padding: 0 0 5px;
      margin: 0;
      color: #1d1d22;
      font-family: Segoe;
    }

    .ledger_download_main table {
      padding: 0;
      margin: 0;
      width: 100%;
      border-top: 1px solid #b3b9c4;
    }

    .ledger_download_main table tr td {
      padding: 8px 16px;
      margin: 0px;
      font-size: 14px;
      color: #091e42;
      border: 1px solid #b3b9c4;
      border-top: 0;
    }

    .ledger_download_main table .head_sec td {
      padding: 0;
    }

    .ledger_download_main table tr td table.table_left_sec tr td.left {
      border: 0;
      padding: 10px 0px 16px;
      box-sizing: border-box;
      width: 32%;
    }

    .ledger_download_main table tr td table.table_left_sec tr td.left .top {
      border-bottom: 1px solid #ccc;
      padding: 0 16px 10px;
      margin-bottom: 10px;
    }

    .ledger_download_main table tr td table.table_left_sec tr td.left .bottom {
      padding: 0 16px 0px;
    }

    .ledger_download_main table tr td table.table_left_sec tr td.left .bottom span {
      display: inline-block;
      padding: 0;
      font-style: normal;
      width: 120px;
    }

    .ledger_download_main table tr td table.table_left_sec tr td.right {
      border: 0;
      border-left: 1px solid #b3b9c4;
      padding: 0;
      vertical-align: top;
    }

    .ledger_download_main table tr td table.table_left_sec tr td.left h2 {
      font-size: 18px;
      color: #1d1d22;
      padding: 0 0 5px;
      margin: 0;
      font-family: Segoe-SemiBold;
    }

    .ledger_download_main table tr td table.table_left_sec tr td.right .table_right_sec tr td {
      border: 0;
      border-bottom: 1px solid #b3b9c4;
      border-right: 1px solid #b3b9c4;
      padding: 4px 16px;
      vertical-align: top;
      height: 40px;
    }

    .ledger_download_main table tr td table.table_left_sec tr td.right .table_right_sec tr td:last-child {
      border-right: 0px;
    }

    .ledger_download_main table tr td table.table_left_sec tr td.right .table_right_sec tr td.last {
      border-bottom: 0;
    }

    .ledger_download_main table tr td h3 {
      padding: 0 0 4px;
      margin: 0;
      font-size: 14px;
      color: #1d1d22;
      font-family: Segoe-SemiBold;
    }

    .ledger_download_main table tr td p {
      padding: 0 0 0px;
      margin: 0;
      font-size: 14px;
      color: #2e333c;
      line-height: 20px;
    }

    .ledger_download_main table tr td table {
      border: 0;
      padding: 0;
      margin: 0;
    }

    .ledger_download_main table tr td table tr td {
      padding: 16px;
      margin: 0px;
      font-size: 14px;
      color: #091e42;
    }

    .ledger_download_main table.list {
      border: 1px solid #b3b9c4;
      border-top: 0;
      border-bottom: 0;
    }

    .ledger_download_main table.list .heading td {
      font-size: 16px;
      color: #1d1d22;
      border-right: 0;
      border-left: 0;
      background-color: #f7f8f9;
      border-top: 1px solid #b3b9c4;
      border-bottom: 1px solid #b3b9c4;
      border-right: 1px solid #b3b9c4;
      font-family: Segoe-SemiBold;
    }

    .ledger_download_main table.list tr.finalAmount td {
      border-top: 1px solid #b3b9c4;
      border-bottom: 1px solid #b3b9c4;
    }

    .ledger_download_main table.list .heading td:last-child {
      border-right: 0;
    }

    /* For double-line heading cells */
    .ledger_download_main table.list .double-head {
      padding: 0;
      text-align: center;
    }

    .ledger_download_main table.list .double-head .top {
      padding: 6px 4px;
      border-bottom: 1px solid #b3b9c4;
      font-family: Segoe-SemiBold;
    }

    .ledger_download_main table.list .double-head .bottom {
      padding: 6px 4px;
      font-size: 14px;
      color: #454545;
    }


    .ledger_download_main table.list tr td {
      font-size: 14px;
      color: #091e42;
      border-right: 0;
      border-left: 0;
      padding: 8px 12px;
      border-right: 1px solid #b3b9c4;
      border-bottom: 0;
      vertical-align: top;
    }

    .ledger_download_main table.list tr td b {
      font-family: Segoe-SemiBold;
      font-weight: 500;
    }

    .ledger_download_main table.list tr td:first-child {
      min-width: 66px;
    }

    .ledger_download_main table.list tr td:nth-child(3),
    .ledger_download_main table.list tr td:nth-child(4) {
      text-align: center;
    }

    .ledger_download_main table.list tr td:nth-child(5),
    .ledger_download_main table.list tr td:nth-child(6) {
      text-align: right;
      min-width: 110px;
    }

    .ledger_download_main table.list tr.total td:nth-child(2),
    .ledger_download_main table.list tr.total td:nth-child(3) {
      text-align: right;
    }

    .ledger_download_main table.list tr.total td:nth-child(2),
    .ledger_download_main table.list tr.total td:first-child {
      border-right: 0;
    }

    .ledger_download_main table.list tr.finalAmount td:first-child {
      border-right: 0;
    }

    .ledger_download_main table.list tr td:last-child {
      border-right: 1px solid transparent;
    }

    .ledger_download_main table.list tr.total td {
      border-top: 1px solid #b3b9c4;
    }
  </style>
</head>

<body>
  <div id="ledger_download">
    <div class="ledger_download_main">
      <div class="topSection">
        <h1>SHREE SADGURU SUGANDHALAYA</h1>
        <p>Shree Ganesh Niwas,</p>
        <p>Sant Shree Hariram Bapa Marg,</p>
        <p>Gandhibagh, NAGPUR - 440002</p>
        <p style="text-decoration: underline;">UDYAM R. NO. :- UDYAM-MH-20-0054107</p>
        <p style="font-family: 'Segoe-Bold';padding: 10px 0 0px;">Day Book</p>
        <p style="padding: 0 0 30px;">For 2-Jun-25</p>
      </div>
      <table class="list" cellspacing="0" cellpadding="0">
        <tr class="heading">
          <td>Date</td>
          <td>Particulars</td>
          <td>Vch Type</td>
          <td>Vch No.</td>
          <td class="double-head">
            <div class="top">Debit Amount</div>
            <div class="bottom">Inwards Qty</div>
          </td>

          <td class="double-head">
            <div class="top">Credit Amount</div>
            <div class="bottom">Outwards Qty</div>
          </td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>HDFC BANK - 50200055742476 [CA]</td>
          <td>Contra</td>
          <td>20</td>
          <td>11,100.00</td>
          <td>2,32,771.59</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>DELHIVERY LIMITED</td>
          <td>Payment</td>
          <td>EPAY/4718</td>
          <td>1,46,700.43</td>
          <td>-</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>SHREE SADGURU AGARBATTI INDUSTRIES</td>
          <td>Payment</td>
          <td>E-PAY1919</td>
          <td>2,09,716.00</td>
          <td>-</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>SHRI JAYANTHILAL J.- SHIMOGA(KA)</td>
          <td>CASH RECEIPT-SSS</td>
          <td>CASH R. NO. SSS-004</td>
          <td>-</td>
          <td>9,500.00</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>DIKSHA AND SAMIKSHA ENTERPRISES-PURAURA-SITAMARHI(BH)</td>
          <td>Receipt</td>
          <td>EPAY/8948</td>
          <td>-</td>
          <td>8,000.00</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>GOPAL STORES - DARYAPUR(AMRAVATI)MH</td>
          <td>Receipt</td>
          <td>EPAY/7229</td>
          <td>-</td>
          <td>37,706.00</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>SHRI UMARAM PATEL-SARECHA-LUNI-JODHPUR(RJ)</td>
          <td>Receipt</td>
          <td>UPI2482</td>
          <td>-</td>
          <td>15,000.00</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>CHETALI SALES - KASRAWAD-KHARGAUN (MP)</td>
          <td>Receipt</td>
          <td>TPT6492</td>
          <td>-</td>
          <td>60,000.00</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>RAHUL TRADERS - SAONER-NAGPUR (MH)</td>
          <td>Receipt</td>
          <td>E-PAY756</td>
          <td>-</td>
          <td>21,521.00</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>ASHISH TRADING CO. - PHALTAN-SATARA(MH)</td>
          <td>Receipt</td>
          <td>NEFT2468</td>
          <td>-</td>
          <td>11,663.00</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>VH EXPORTS- KANDIVALI(W)-MUMBAI</td>
          <td>Receipt</td>
          <td>UPI8545</td>
          <td>-</td>
          <td>250.00</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>VIMAL AGENCIES- JEYPORE-KORAPUT-(ODISHA)</td>
          <td>Receipt</td>
          <td>NEFT8459</td>
          <td>-</td>
          <td>99,026.00</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>VINAYAKA AGENCIES- RAJAM-SRIKAKULAM-(AP)</td>
          <td>Receipt</td>
          <td>NEFT8141</td>
          <td>-</td>
          <td>55,000.00</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>SAMRIDHI MARKETING-LALSOT-DAUSA-RJ</td>
          <td>Receipt</td>
          <td>IMPS9767</td>
          <td>-</td>
          <td>17,974.00</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>DISCOUNT ON FREIGHT</td>
          <td>Journal</td>
          <td>Freight/248</td>
          <td>1,800.00</td>
          <td>-</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>SATISH BABURAO GOSAVI (CSLPG2201A)</td>
          <td>Journal</td>
          <td>ADJ</td>
          <td>1,520.00</td>
          <td>-</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>HEMANT SALES CORPORATION - KARAD-SATARA(MH)</td>
          <td>Journal</td>
          <td>Goods return</td>
          <td>3,480.00</td>
          <td>-</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>HEMANT SALES CORPORATION - KARAD-SATARA(MH)</td>
          <td>Credit Note</td>
          <td>5</td>
          <td>5,220.00</td>
          <td>-</td>
        </tr>

        <!-- GBH SALES Entries -->
        <tr>
          <td>2-Jun-25</td>
          <td>CASH</td>
          <td>GBH SALES</td>
          <td>GBH/25-26/905</td>
          <td>-</td>
          <td>95.00</td>
        </tr>
        <tr>
          <td>2-Jun-25</td>
          <td>CASH</td>
          <td>GBH SALES</td>
          <td>GBH/25-26/906</td>
          <td>-</td>
          <td>40.00</td>
        </tr>
        <tr>
          <td>2-Jun-25</td>
          <td>CASH</td>
          <td>GBH SALES</td>
          <td>GBH/25-26/907</td>
          <td>-</td>
          <td>33.00</td>
        </tr>
        <tr>
          <td>2-Jun-25</td>
          <td>CASH</td>
          <td>GBH SALES</td>
          <td>GBH/25-26/908</td>
          <td>-</td>
          <td>80.00</td>
        </tr>
        <tr>
          <td>2-Jun-25</td>
          <td>CASH</td>
          <td>GBH SALES</td>
          <td>GBH/25-26/909</td>
          <td>-</td>
          <td>75.00</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>Shop Online Sale</td>
          <td>GBH SALES</td>
          <td>GBH/25-26/910</td>
          <td>-</td>
          <td>484.00</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>CASH</td>
          <td>GBH SALES</td>
          <td>GBH/25-26/911</td>
          <td>-</td>
          <td>80.00</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>Shop Online Sale</td>
          <td>GBH SALES</td>
          <td>GBH/25-26/912</td>
          <td>-</td>
          <td>390.00</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>CASH</td>
          <td>GBH SALES</td>
          <td>GBH/25-26/913</td>
          <td>-</td>
          <td>50.00</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>CASH</td>
          <td>GBH SALES</td>
          <td>GBH/25-26/914</td>
          <td>-</td>
          <td>1,080.00</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>CASH</td>
          <td>GBH SALES</td>
          <td>GBH/25-26/915</td>
          <td>-</td>
          <td>27.00</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>CASH</td>
          <td>GBH SALES</td>
          <td>GBH/25-26/916</td>
          <td>-</td>
          <td>180.00</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>CASH</td>
          <td>GBH SALES</td>
          <td>GBH/25-26/917</td>
          <td>-</td>
          <td>50.00</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>CASH</td>
          <td>GBH SALES</td>
          <td>GBH/25-26/918</td>
          <td>-</td>
          <td>181.00</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>CASH</td>
          <td>GBH SALES</td>
          <td>GBH/25-26/919</td>
          <td>-</td>
          <td>240.00</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>CASH</td>
          <td>GBH SALES</td>
          <td>GBH/25-26/920</td>
          <td>-</td>
          <td>60.00</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>CASH</td>
          <td>GBH SALES</td>
          <td>GBH/25-26/921</td>
          <td>-</td>
          <td>40.00</td>
        </tr>

        <!-- SALES Entries -->
        <tr>
          <td>2-Jun-25</td>
          <td>OM BHAWANI SUPARI CENTRE-KURLA-MUMBAI(MH)</td>
          <td>Sales</td>
          <td>25-26/413</td>
          <td>28,942.00</td>
          <td>-</td>
        </tr>
        <tr>
          <td>2-Jun-25</td>
          <td>NAGAMANI AGENCIES-BANGLORE(KA)</td>
          <td>Sales</td>
          <td>25-26/414</td>
          <td>3,840.00</td>
          <td>-</td>
        </tr>
        <tr>
          <td>2-Jun-25</td>
          <td>M/S JOHRI GANESH RAM HUKUM CHAND-SAGAR(MP)</td>
          <td>Sales</td>
          <td>25-26/415</td>
          <td>12,277.00</td>
          <td>-</td>
        </tr>
        <tr>
          <td>2-Jun-25</td>
          <td>VH EXPORTS- KANDIVALI(W)-MUMBAI</td>
          <td>Sales</td>
          <td>25-26/416</td>
          <td>250.00</td>
          <td>-</td>
        </tr>

        <!-- PURCHASE Entries -->
        <tr>
          <td>2-Jun-25</td>
          <td>SHREE SAWARAM AGARBATTI BHANDAR</td>
          <td>Purchase</td>
          <td>25-26/161</td>
          <td>6,701.00</td>
          <td>-</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>SHREE SADGURU AGARBATTI INDUSTRIES</td>
          <td>Purchase</td>
          <td>25-26/129</td>
          <td>3,694.00</td>
          <td>-</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>SHREE SADGURU AGARBATTI INDUSTRIES</td>
          <td>Purchase</td>
          <td>25-26/134</td>
          <td>31,240.00</td>
          <td>-</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>SHREE SAWARAM AGARBATTI BHANDAR</td>
          <td>Purchase</td>
          <td>25-26/160</td>
          <td>61,123.00</td>
          <td>-</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>SHREE SADGURU AGARBATTI INDUSTRIES</td>
          <td>Purchase</td>
          <td>25-26/135</td>
          <td>3,81,476.00</td>
          <td>-</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>SHREE SADGURU AGARBATTI INDUSTRIES</td>
          <td>Purchase</td>
          <td>25-26/128</td>
          <td>8,150.00</td>
          <td>-</td>
        </tr>

        <!-- SALES ORDER (SOT) -->
        <tr>
          <td>2-Jun-25</td>
          <td>OM BHAWANI SUPARI CENTRE-KURLA-MUMBAI(MH)</td>
          <td>Sales Order</td>
          <td>SOT/25-26/356</td>
          <td>28,942.00</td>
          <td>-</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>KANHAIYALAL RAMLAL - VARANASI(UP)</td>
          <td>Sales Order</td>
          <td>SOT/25-26/357</td>
          <td>30,203.00</td>
          <td>-</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>MAHAVIR TRADERS-BAROD-PALI(RJ)</td>
          <td>Sales Order</td>
          <td>SOT/25-26/358</td>
          <td>15,241.00</td>
          <td>-</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>GANESH VIKAS INGAWALE-SATARA(MH)</td>
          <td>Sales Order</td>
          <td>SOT/25-26/359</td>
          <td>37,324.00</td>
          <td>-</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>K P ADAKE TRADERS-TASGAON-SANGLI(MH)</td>
          <td>Sales Order</td>
          <td>SOT/25-26/360</td>
          <td>47,242.00</td>
          <td>-</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>CHETALI SALES - KASRAWAD-KHARGAUN(MP)</td>
          <td>Sales Order</td>
          <td>SOT/25-26/361</td>
          <td>81,777.00</td>
          <td>-</td>
        </tr>

        <!-- PAGE 2 -->
        <tr>
          <td>2-Jun-25</td>
          <td>SAI DEV TRADERS-SIDHI(MP)</td>
          <td>Sales Order</td>
          <td>SOT/25-26/362</td>
          <td>16,662.00</td>
          <td>-</td>
        </tr>

        <tr>
          <td>2-Jun-25</td>
          <td>NEW BALAJI AGENCY- NASHIK</td>
          <td>Sales Order</td>
          <td>SOT/25-26/363</td>
          <td>1,02,089.00</td>
          <td>-</td>
        </tr>

        <!-- TOTAL Debit & Credit -->
        <tr class="total">
          <td colspan="4"></td>
          <td style="text-align:right;"><b>9,87,654.00</b></td>
          <td style="text-align:right;"><b>5,43,210.00</b></td>
        </tr>

        <!-- CLOSING BALANCE -->
        <tr class="total">
          <td colspan="4"><b>Closing Balance</b></td>
          <td colspan="2" style="text-align:right;"><b>4,44,444.00 </b></td>
        </tr>

        <!-- FINAL AMOUNT (Debit + Credit Total including closing) -->
        <tr class="finalAmount">
          <td colspan="4"></td>
          <td colspan="2" style="text-align:right;"><b>14,32,098.00</b></td>
        </tr>



      </table>

    </div>
  </div>
</body>

</html>`
  );

  const [lineCol, setLineCol] = useState({ line: 1, col: 1 });
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  // update preview
  useEffect(() => {
    if (activeTab === 'preview' && iframeRef.current) {
      const doc = iframeRef.current.contentDocument;
      if (doc) {
        doc.open();
        doc.write(content);
        doc.close();
      }
    }
  }, [activeTab, content]);

  // compute line/col
  const updateLineCol = (el: HTMLTextAreaElement | null) => {
    if (!el) return;
    const pos = el.selectionStart ?? 0;
    const before = el.value.slice(0, pos);
    const lines = before.split('\n');
    setLineCol({
      line: lines.length,
      col: lines[lines.length - 1].length + 1,
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    updateLineCol(e.target);
  };

  const handleSave = () => {
    const blob = new Blob([content], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopy = () => navigator.clipboard.writeText(content);

  const handleFormat = () => {
    const formatted = content.replace(/>\s+</g, '>\n<');
    setContent(formatted);
  };

  return (
    <div className="html-editor">
      <div className="html-editor-main">
        {activeTab === 'editor' ? (
          <textarea
            ref={textareaRef}
            value={content}
            spellCheck={false}
            onChange={handleChange}
            onKeyUp={() => updateLineCol(textareaRef.current)}
          />
        ) : (
          <iframe ref={iframeRef} title="preview" />
        )}
      </div>

      <div className="html-editor-toolbar">
        <button onClick={handleFormat}>Format</button>
        <button onClick={handleCopy}>Copy</button>
        <button onClick={handleSave}>Download</button>
      </div>

      <div className="statusbar">
        Ln {lineCol.line}, Col {lineCol.col} | UTF-8 | HTML
      </div>
    </div>
  );
};

export default HtmlEditorNotepad;
