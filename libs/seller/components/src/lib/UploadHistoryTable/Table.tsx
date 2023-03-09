import React, { useMemo, useEffect, useState } from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { SVGS } from '../Assets';
import { useTable, useFilters } from 'react-table';
import { Container, Table } from 'react-bootstrap';
import { Columns } from './Data';
import { Colors } from './colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import moment from 'moment-timezone';
import { isWeb } from '@zonofi/seller-helpers';
import {
  UploadHistoryResponse,
  useLazyGetUploadHistoryQuery,
} from '@zonofi/seller-rtk-store';

interface UploadHistoryTableProps {
  label: string;
  taskType: string;
  onClose: any;
  handleUpload: () => {};
  downloadBatchLogCsv: (batchId: any) => void;
  workspaceId: string;
  // getUploadHistory: any;
  buttonText: string;
  isUploaded: any;
}

const TabledUploadHistory: React.FC<UploadHistoryTableProps> = ({
  label,
  taskType,
  onClose,
  handleUpload,
  downloadBatchLogCsv,
  workspaceId,
  // getUploadHistory,
  buttonText,
  isUploaded,
}) => {
  const [getUploadHistory] = useLazyGetUploadHistoryQuery();
  const [data, setData] = useState([]);
  const [latestRecord, setLatestRecord] = useState(null);
  const MemomizedColumns = useMemo(() => Columns(downloadBatchLogCsv), []);
  const { getTableProps, headerGroups, rows, prepareRow } = useTable(
    {
      columns: MemomizedColumns,
      data: data,
    },
    useFilters
  );

  useEffect(() => {
    buildUploadData();
  }, [isUploaded]);

  useEffect(() => {
    if (latestRecord?.totalRecords > latestRecord?.processedRecords) {
      setTimeout(() => {
        buildUploadData();
      }, 10000);
    }
  }, [latestRecord, isUploaded]);

  const buildUploadData = async () => {
    let payloadObj: any = {
      workspaceId: workspaceId,
      taskType: taskType,
    };
    let response: UploadHistoryResponse;
    try {
      response = await getUploadHistory(payloadObj).unwrap();
    } catch (error) {
      console.error(error);
    }
    let groupByData = response.data.reduce((rv, x) => {
      (rv[moment(x['creationTime']).format('DD:MM:YYYY')] =
        rv[moment(x['creationTime']).format('DD:MM:YYYY')] || []).push(x);
      return rv;
    }, {});
    let finalData = [];
    let i = 0;
    Object.keys(groupByData).map((d) => {
      let j = groupByData[d]?.length ?? 0;
      groupByData[d].map((gd) => {
        gd.batch = 'Batch ' + j--;
        gd.no = ++i;
        finalData.push(gd);
      });
    });
    setData(finalData);
    const latestItem = finalData.sort(function (a: any, b: any) {
      // Sort by count
      var dStatus = a.status - b.status;
      if (dStatus) return dStatus;

      // If there is a tie, sort by year
      var dLastUpdatedTime = a.lastUpdatedTime - b.lastUpdatedTime;
      return dLastUpdatedTime;
    });
    setLatestRecord(latestItem && latestItem.length > 0 ? response[0] : null);
  };

  return (
    <Container
      style={{
        display: 'flex',
        flexDirection: 'inherit' as const,
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
        width: '100%',
      }}
    >
      <div
        style={{
          fontSize: '2rem',
          fontFamily: 'Fira Sans',
          lineHeight: '3rem',
          letterSpacing: '0px',
          color: '#FFFFFF',
          opacity: 1,
          marginTop: '1rem',
          marginBottom: '0.5rem',
        }}
      >
        <span>{label}</span>
        <span
          onClick={() => {
            onClose(false);
          }}
        >
          <View style={styles.close}>
            <img src={SVGS.CloseIconSVG} />
          </View>
        </span>
      </div>
      <Container
        style={{
          height: '80%',
          width: '90%',
          overflow: 'auto',
          backgroundColor: 'inherit',
        }}
      >
        <Table
          {...getTableProps()}
          style={{
            backgroundColor: Colors.zonoPrimaryDark,
            maxHeight: '95%',
            overflowY: 'auto',
            letterSpacing: '0px',
            color: '#FFFFFF',
            opacity: 1,
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
          }}
        >
          <thead
            style={{
              borderTopColor: Colors.zonoMidnightGrety,
              borderTopWidth: '2px',
              borderTopStyle: 'solid',
              borderBottomColor: Colors.zonoMidnightGrety,
              borderBottomWidth: '2px',
              borderBottomStyle: 'solid',
            }}
          >
            {headerGroups.map((headerGroup) => (
              <tr
                {...headerGroup.getHeaderGroupProps()}
                style={{
                  width: '100%',
                  display: 'flex',
                }}
              >
                {headerGroup.headers.map((column) => (
                  <th
                    {...column.getHeaderProps()}
                    style={{
                      display: 'flex',
                      alignSelf: 'center',
                      padding: '16px',
                      textAlign: 'left',
                      width: column.id === 'timeOfUpload' ? '11rem' : '6rem',
                    }}
                  >
                    {column.render('Header')}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody style={{ display: 'flex', flexDirection: 'column' }}>
            {rows.map((row, i) => {
              prepareRow(row);
              return (
                <tr
                  {...row.getRowProps()}
                  style={{
                    borderBottom: 'none',
                    width: '100%',
                    display: 'flex',
                  }}
                >
                  {row.cells.map((cell) => {
                    return (
                      <td
                        {...cell.getCellProps()}
                        style={{
                          borderBottom: 'none',
                          padding: '16px',
                          display: 'flex',
                          textAlign: 'left',
                          width:
                            cell.column.id === 'timeOfUpload'
                              ? '11rem'
                              : '6rem',
                        }}
                      >
                        {cell.render('Cell')}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </Table>
      </Container>
      <LinearGradient
        colors={['#50C9FF', '#007AB2']}
        start={{ x: 0, y: 1 }}
        end={{ x: 1, y: 0 }}
        style={styles.modalButton}
      >
        <TouchableOpacity
          onPress={() => {
            handleUpload();
          }}
        >
          <Text style={styles.buttonText}>{buttonText}</Text>
        </TouchableOpacity>
      </LinearGradient>
    </Container>
  );
};

const styles = EStyleSheet.create(
  isWeb() && {
    paper: {
      marginLeft: '2vw',
      marginRight: '2vw',
      marginTop: '1vw',
      marginBottom: '2vw',
      height: '65vh',
      overflow: 'auto',
      backgroundColor: 'inherit',
    },
    table: {
      backgroundColor: Colors.zonoPrimaryDark,
      maxHeight: '60vh',
      overflowY: 'auto',
      textAlign: 'left',
      letterSpacing: '0px',
      color: '#FFFFFF',
      opacity: 1,
    },
    thead: {
      borderTopColor: Colors.zonoMidnightGrety,
      borderTopWidth: '2px',
      borderTopStyle: 'solid',
      borderBottomColor: Colors.zonoMidnightGrety,
      borderBottomWidth: '2px',
      borderBottomStyle: 'solid',
    },
    buttonText: {
      fontSize: '22rem',
      fontFamily: 'Fira Sans',
      fontWeight: 'bold',
      letterSpacing: 0,
      color: '#FFFFFF',
      textTransform: 'capitalize',
      opacity: 1,
      marginLeft: '10rem',
      alignSelf: 'center',
    },
    modalButton: {
      width: '355rem',
      borderRadius: 6,
      justifyContent: 'center',
      height: '56rem',
      alignItems: 'center',
      marginBottom: '25rem',
    },
    close: {
      right: 30,
      top: 20,
      position: 'absolute',
      height: 24,
      width: 24,
      cursor: 'pointer',
    },
  }
);

export default TabledUploadHistory;
