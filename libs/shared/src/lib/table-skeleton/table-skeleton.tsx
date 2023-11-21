import React, { useContext, useMemo } from 'react';
import { Skeleton } from '@mui/material';
import { ColumnConfig } from '../types';
import { ThemeContext } from '../contexts/ThemeContext';

export interface TableSkeletonProps {
  columnConfig: Record<any, ColumnConfig>;
}

export const TableSkeleton: React.FC<TableSkeletonProps> = ({
  columnConfig,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const filteredColumnConfig = useMemo(() => {
    return;
  }, []);

  return (
    <table
      style={{
        height: '100vh',
        marginTop: '1rem',
        marginBottom: '1rem',
        marginLeft: '1rem',
        marginRight: '1rem',
        borderSpacing: 0,
        width: '100%',
        borderCollapse: 'collapse',
      }}
    >
      <thead
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 99,
          backgroundColor: theme.dropDown.background,
        }}
      >
        <tr>
          {Object?.keys(columnConfig).map((item, index) =>
            columnConfig[item]?.name?.length ? null : (
              <th
                style={{
                  textAlign: 'left',
                  paddingLeft: 12,
                  paddingRight: 20,
                  borderTop: `2px solid ${theme.table.highlight}`,
                  borderBottom: `2px solid ${theme.table.highlight}`,
                  minWidth: 100,
                  backgroundColor: theme.dropDown.background,
                }}
                tabIndex={index}
              >
                {columnConfig[item].name}
              </th>
            )
          )}
        </tr>
      </thead>
      <tbody>
        {Array.from(Array(10).keys()).map((row, index) => (
          <tr
            style={{
              backgroundColor:
                index % 2 === 0 ? 'transparent' : theme.table.secondRow,
            }}
          >
            {Object?.keys(columnConfig).map((row, index) => (
              <td>
                <Skeleton
                  animation="wave"
                  variant="text"
                  sx={{ fontSize: '2rem' }}
                  width={140}
                />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};
