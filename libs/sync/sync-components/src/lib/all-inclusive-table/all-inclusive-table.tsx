import React from 'react';
import './all-inclusive-table.scss';

interface History {
  date: string;
  company: string;
  products: string;
  customers: string;
  vouchers: string;
  status: string;
}

interface AllInclusiveTable {
  columns: {
    headerLabels: string[];
    customHeaderStyle?: any;
  };
  data: any[];
}

export const AllInclusiveTable: React.FC<AllInclusiveTable> = ({
  columns,
  data,
}) => {
  const historys: History[] = [
    {
      date: '10/10/2024 10:32 AM',
      company: 'Tally_account_connection 1',
      products: '10/10',
      customers: '10/10',
      vouchers: '10/10',
      status: 'Processing...',
    },
    {
      date: '10/10/2024 10:32 AM',
      company: 'Tally_account_connection 2',
      products: '10/10',
      customers: '10/10',
      vouchers: '10/10',
      status: 'Processed',
    },
    {
      date: '10/10/2024 10:32 AM',
      company: 'Tally_account_connection 3',
      products: '10/10',
      customers: '10/10',
      vouchers: '10/10',
      status: 'Processed',
    },
    {
      date: '10/10/2024 10:32 AM',
      company: 'Tally_account_connection 4',
      products: '10/10',
      customers: '10/10',
      vouchers: '10/10',
      status: 'Processed',
    },
    {
      date: '10/10/2024 10:32 AM',
      company: 'Tally_account_connection 5',
      products: '10/10',
      customers: '10/10',
      vouchers: '10/10',
      status: 'Processed',
    },
  ];

  return (
    <div className="all-inclusive-table">
      <table cellPadding={0} cellSpacing={0}>
        <thead
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 99,
          }}
        >
          <tr className="all-inclusive-table-header-row">
            {columns?.headerLabels?.map((i, index) => {
              return (
                <th className="" style={index === 0 ? { paddingLeft: 20 } : {}}>
                  {i}
                </th>
              );
            })}
          </tr>
        </thead>

        <tbody>
          {data?.map((item) => (
            <tr>
              {Object?.keys(item)?.map((i, index) => {
                return (
                  <td style={index === 0 ? { paddingLeft: 20 } : {}}>
                    {item[i]}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
