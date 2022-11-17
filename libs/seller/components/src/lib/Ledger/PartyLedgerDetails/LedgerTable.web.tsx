//@ts-nocheck

import React from 'react';
//todo
import { useTable, useFilters, usePagination, useSortBy } from 'react-table';
//todo
import { Table, Container, Row, Col } from 'react-bootstrap';
import './style.css';
import { AnalyticsService } from '@zonofi/seller-helpers';

function LedgerTable({
  columns,
  data,
  initialState,
  isFilterOpen,
  setIsShowTransaction,
  setClearingTransactionData,
  isShowTransaction,
  flatListRef,
}) {
  const filterTypes = React.useMemo(
    () => ({
      // Add a new fuzzyTextFilterFn filter type.
      // fuzzyText: fuzzyTextFilterFn,
      // Or, override the default text filter to use
      // "startWith"
      text: (rows, id, filterValue) => {
        return rows.filter((row) => {
          const rowValue = row.values[id];
          return rowValue !== undefined
            ? String(rowValue)
                .toLowerCase()
                .startsWith(String(filterValue).toLowerCase())
            : true;
        });
      },
    }),
    []
  );

  const defaultColumn = React.useMemo(
    () => ({
      // Let's set up our default Filter UI
      // Filter: DefaultColumnFilter,
    }),
    []
  );

  // Use the state and functions returned from useTable to build your UI
  const {
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
    page,
    state: { pageIndex, pageSize },
  } = useTable(
    {
      columns,
      data,
      defaultColumn, // Be sure to pass the defaultColumn option
      filterTypes,
      initialState,
      // initialState: { pageIndex: 2, pageSize: 20 },
    },
    useFilters,
    useSortBy,
    usePagination
  );

  const RenderRow = React.useCallback(
    ({ index, style }) => {
      const row = rows[index];
      prepareRow(row);
      return (
        <tr
          {...row.getRowProps({
            // onClick: (e) => {
            //   onClickOrderItem(row?.original?.id);
            // },
            style,
          })}
          style={{
            ...style,
            border:
              isShowTransaction && index === 0
                ? '2px #99cff6 solid'
                : 'tranparent',
          }}
          onClick={() => {
            if (row?.original?.clearingTransactions?.length) {
              AnalyticsService.logEvent({
                category: 'Ledger',
                action: 'ledger_clearingtransaction_expanded',
              });
              setIsShowTransaction(true);
              //This will split the transaction data into credit transaction and clearing transactions
              const { clearingTransactions, ...ledgerTransaction } =
                row?.original;

              //Add the ledger transaction at the start of the array, which has the credit amount
              const clearingTransactionWithCreditTransaction = [
                ledgerTransaction,
                ...clearingTransactions,
              ];
              setClearingTransactionData(
                clearingTransactionWithCreditTransaction
              );
              // linkTo(`/admin/ledger/ledgerDetails/clearingTransaction`);
            }
          }}
        >
          {row.cells.map((cell) => {
            return (
              <td
                style={{
                  color: 'white',
                  paddingTop: 14,
                  paddingBottom: 14,
                  fontSize: 12,
                  fontFamily: 'regular',
                }}
                {...cell.getCellProps()}
              >
                {cell.render('Cell')}
              </td>
            );
          })}
        </tr>
      );
    },
    [prepareRow, rows]
  );

  // Render the UI for your table
  return (
    <Container fluid>
      <Row>
        <Col md={12}>
          <div
            className="tablediv"
            style={{
              height: isShowTransaction
                ? 'calc(100vh - 150px)'
                : isFilterOpen
                ? 'calc(100vh - 180px)'
                : 'calc(100vh - 160px)',
              marginTop: isShowTransaction && 20,
            }}
          >
            <Table className="flex-table" borderless>
              <thead>
                {headerGroups.map((headerGroup) => (
                  <tr {...headerGroup.getHeaderGroupProps()}>
                    {headerGroup.headers.map((column) => {
                      return <th>{column.render('Header')}</th>;
                    })}
                  </tr>
                ))}
              </thead>
              <tbody
                ref={flatListRef}
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  overflowY: 'scroll',
                  maxHeight: '85%',
                }}
                {...getTableBodyProps()}
              >
                {page.map((row, i) => {
                  let evenRow = i % 2 === 0;
                  return RenderRow({
                    index: i,
                    style: {
                      backgroundColor: evenRow ? null : '#21222b',
                      justifyContent: 'center',
                      alignItems: 'center',
                      cursor: 'pointer',
                      width: '99.5%',
                      borderRadius: '6px',
                    },
                  });
                })}
              </tbody>
            </Table>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default LedgerTable;
