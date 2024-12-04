import React, { useState } from 'react';
import axios from 'axios';
import './settings.scss';

export const Settings = () => {
  const [syncFrequency, setSyncFrequency] =
    useState<string>('Every 15 Minutes');
  const [syncType, setSyncType] = useState<string>('Automatic Sync');
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
  };

  const handleFetchTallyData = async () => {
    if (loading) return;

    setLoading(true);
    setError(null);

    try {
      const voucherPayload = `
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
                            <SYSTEM TYPE="Formulae" NAME="Masterfilter">$ALTERID > 1346</SYSTEM>
                        </TDLMESSAGE>
                    </TDL>
                </DESC>
            </BODY>
        </ENVELOPE>
      `;

      // Customers Payload
      const customersPayload = `
        <ENVELOPE>
            <HEADER>
                <VERSION>1</VERSION>
                <TALLYREQUEST>EXPORT</TALLYREQUEST>
                <TYPE>COLLECTION</TYPE>
                <ID>CUSTOMLEDGERDATA</ID>
            </HEADER>
            <BODY>
                <DESC>
                    <STATICVARIABLES>
                        <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
                        <SVFROMDATE Type="DATE">01-11-2024</SVFROMDATE>
                        <SVTODATE Type="DATE">15-11-2024</SVTODATE>
                    </STATICVARIABLES>
                    <TDL>
                        <TDLMESSAGE>
                            <COLLECTION ISMODIFY="No" ISFIXED="No" ISINITIALIZE="No" ISOPTION="No" ISINTERNAL="No" NAME="CUSTOMLEDGERDATA">
                                <TYPE>LEDGER</TYPE>
                                <FETCH>NAME,PARENT,GUID,PARTYGSTIN,BILLCREDITPERIOD,LEDGERMOBILE,LEDGERCOUNTRYISCODE,ISDELETED,ALTERID,EMAIL,PRIORSTATENAME</FETCH>
                                <FILTER>Masterfilter</FILTER>
                            </COLLECTION>
                            <SYSTEM TYPE="Formulae" NAME="Masterfilter">$ALTERID > 32</SYSTEM>
                        </TDLMESSAGE>
                    </TDL>
                </DESC>
            </BODY>
        </ENVELOPE>
      `;

      // Stock Items Payload
      const stockItemsPayload = `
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
                            <SYSTEM TYPE="Formulae" NAME="Masterfilter">$ALTERID > 1094</SYSTEM>
                        </TDLMESSAGE>
                    </TDL>
                </DESC>
            </BODY>
        </ENVELOPE>
      `;

      const requests = [
        // axios.post('http://localhost:5000/get-vouchers', voucherPayload, {
        //   headers: { 'Content-Type': 'application/xml' },
        // }),
        // axios.post('http://localhost:5000/get-customers', customersPayload, {
        //   headers: { 'Content-Type': 'application/xml' },
        // }),
        // axios.post('http://localhost:5000/get-stockitems', stockItemsPayload, {
        //   headers: { 'Content-Type': 'application/xml' },
        // }),
      ];

      // try {
      //   const newResponse = await axios.post(
      //     'http://13.203.71.124:9000/',
      //     voucherPayload,
      //     {
      //       headers: {
      //         'Content-Type': 'application/xml',
      //       },
      //     }
      //   );

      //   console.log(JSON.stringify(newResponse));
      // } catch (err) {
      //   console.log(err);
      // }
      const responses = await Promise.all(requests);

      let combinedXml = `<ENVELOPE><BODY>`;
      responses.forEach((response, index) => {
        if (response.status === 200) {
          combinedXml +=
            `<!-- Response ${index + 1} -->\n` + response.data + '\n';
        } else {
          throw new Error(`Error in request ${index + 1}`);
        }
      });
      combinedXml += `</BODY></ENVELOPE>`;

      const blob = new Blob([combinedXml], { type: 'application/xml' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'TallyResponses.xml';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      console.log('Download triggered successfully.');
    } catch (err) {
      console.error('Error fetching Tally data:', err);
      setError('Failed to fetch data.');
    } finally {
      setLoading(false);
    }

    axios
      .get('https://baconipsum.com/api/?type=meat-and-filler')
      .then((res) => {
        console.log('response : ========  ', res);
      });
  };

  return (
    <div className="settings">
      <div className="setting_top_sec">
        <h2>Settings</h2>
        <p>Setup host & port, sync frequency, which kind of vouchers to sync</p>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="ipAddress">IP Address:</label>
          <input
            type="text"
            id="ipAddress"
            placeholder="Ex: http://localhost"
          />
        </div>

        <div className="form-group">
          <label htmlFor="port">Port:</label>
          <input type="text" id="port" placeholder="9000" />
        </div>
        <div className="form-group">
          <label>Sync Type:</label>
          <div className="radio-group">
            <label
              className={`custom-radio ${
                syncType === 'Automatic Sync' ? 'select' : ''
              }`}
            >
              <input
                type="radio"
                name="syncType"
                value="Automatic Sync"
                checked={syncType === 'Automatic Sync'}
                onChange={(e) => setSyncType(e.target.value)}
              />
              <span className="radio-icon"></span>
              Automatic Sync
            </label>
            <label
              className={`custom-radio ${
                syncType === 'Manual Sync' ? 'select' : ''
              }`}
            >
              <input
                type="radio"
                name="syncType"
                value="Manual Sync"
                checked={syncType === 'Manual Sync'}
                onChange={(e) => setSyncType(e.target.value)}
              />
              <span className="radio-icon"></span>
              Manual Sync
            </label>
          </div>
        </div>
        <div className="form-group arrow">
          <label htmlFor="syncFrequency">Sync Frequency:</label>
          <select
            id="syncFrequency"
            value={syncFrequency}
            onChange={(e) => setSyncFrequency(e.target.value)}
            disabled={syncType === 'Manual Sync'}
          >
            <option value="Every 15 Minutes">Every 15 Minutes</option>
            <option value="Every 30 Minutes">Every 30 Minutes</option>
            <option value="Every 60 Minutes">Every 60 Minutes</option>
          </select>
        </div>
        <div className="savebutton">
          <button
            type="submit"
            className={`save-btn ${isSaved ? 'disabled' : ''}`}
            disabled={isSaved}
          >
            Save Changes
          </button>
          {isSaved && (
            <button type="button" className="change-saved-btn">
              Changes Saved
            </button>
          )}
        </div>
      </form>
      <div className="tally-fetch-section">
        <button
          type="button"
          className="tally-fetch-btn"
          onClick={handleFetchTallyData}
          disabled={loading}
        >
          {loading ? 'Fetching...' : 'Fetch Tally Data'}
        </button>
        {error && <p className="error-message">{error}</p>}
      </div>
    </div>
  );
};
