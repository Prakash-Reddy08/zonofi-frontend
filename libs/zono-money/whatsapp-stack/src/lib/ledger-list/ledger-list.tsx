import React from 'react';
import './ledger-list.scss';
import { PartyAccountBook } from '@zonofi/zono-money-store';
import { getFormattedAmount } from '@zonofi/common';

export const LedgerList: React.FC<{
  ledger: PartyAccountBook[];
}> = ({ ledger }) => {
  return (
    <table
      border={0}
      style={{ width: '100%' }}
      className="font-primary-regular"
    >
      <thead>
        <tr>
          <th
            className=""
            style={{ textAlign: 'left', fontWeight: 500, fontSize: 13 }}
          >
            Ledger
          </th>
          <th
            className=""
            style={{ textAlign: 'right', fontWeight: 500, fontSize: 13 }}
          >
            Debit
          </th>
          <th
            className=""
            style={{ textAlign: 'right', fontWeight: 500, fontSize: 13 }}
          >
            Credit
          </th>
        </tr>
      </thead>

      <tbody>
        {ledger?.map((i, idx) => {
          return (
            <tr>
              <td>
                <div className="ledger-list-item">
                  <span className="font-primary-semibold">15 Nov</span>
                  <div className="ledger-list-item-description">
                    <span>1761403292352</span>
                    <span>•</span>
                    <span>Credit Note</span>
                  </div>
                </div>
              </td>
              <td
                style={{
                  textAlign: 'right',
                  color: '#DD360C',
                }}
              >
                {getFormattedAmount(20130000.84)}
              </td>
              <td
                style={{
                  textAlign: 'right',
                  color: '#1E855A',
                }}
              >
                {getFormattedAmount(150000.77)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};
