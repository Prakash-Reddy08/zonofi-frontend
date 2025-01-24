import React from 'react';
import './all-inclusive-table.scss';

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
                <th
                  className=""
                  style={index === 0 ? { paddingLeft: 20 } : {}}
                  key={index}
                >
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
                  <td
                    style={index === 0 ? { paddingLeft: 20 } : {}}
                    key={index}
                  >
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
