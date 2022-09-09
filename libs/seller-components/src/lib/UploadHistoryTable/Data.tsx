import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { Colors } from './colors';
import { STRINGS } from './strings';
import circleDown from '../../Assets/circleDown.svg';
//todo
import moment from 'moment-timezone';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';

/**
 * @description Each Column has three items, an Id, Header & Accessor.
 * @information Header - For Column Header & Accessor renders the cells under that columns.
 * */
export const Columns = (downloadCsv: any) => {
  return [
    {
      id: 'no',
      Header: () => {
        return <Text style={styles.thead}>{STRINGS.NUMBER}</Text>;
      },
      accessor: (data: any) => {
        return <Text style={styles.textAccessor}>{data.no}</Text>;
      },
    },
    {
      id: 'timeOfUpload',
      Header: () => {
        return <Text style={styles.thead}>{STRINGS.TIME_OF_UPLOAD}</Text>;
      },
      accessor: (data: any) => {
        var timeOfUpload = moment(data.creationTime).format('DD-MM-YYYY HH:mm');
        return <Text style={styles.textAccessor}>{timeOfUpload}</Text>;
      },
    },
    {
      id: 'batch',
      Header: () => {
        return <Text style={styles.thead}>{STRINGS.BATCH}</Text>;
      },
      accessor: (data: any) => {
        return <Text style={styles.textAccessor}>{data.batch}</Text>;
      },
    },
    {
      id: 'noOfRecords',
      Header: () => {
        return <Text style={styles.thead}>{STRINGS.NO_OF_RECORDS}</Text>;
      },
      accessor: (data: any) => {
        return <Text style={styles.textAccessor}>{data.totalRecords}</Text>;
      },
    },
    {
      id: 'noOfSuccessfull',
      Header: () => {
        return <Text style={styles.thead}>{STRINGS.NO_OF_SUCCESSFULL}</Text>;
      },
      accessor: (data: any) => {
        return (
          <Text style={styles.textAccessor}>{data.successfulRecords}</Text>
        );
      },
    },
    {
      id: 'noOfFailed',
      Header: () => {
        return <Text style={styles.thead}>{STRINGS.NO_OF_FAILED}</Text>;
      },
      accessor: (data: any) => {
        return (
          <Text
            style={[
              styles.textAccessor,
              data.failedRecords > 0 ? styles.redColor : styles.whiteColor,
            ]}
          >
            {data.failedRecords}
          </Text>
        );
      },
    },
    {
      id: 'noOfPending',
      Header: () => {
        return <Text style={styles.thead}>{STRINGS.NO_OF_PENDING}</Text>;
      },
      accessor: (data: any) => {
        return (
          <Text style={[styles.textAccessor]}>
            {data.totalRecords - data.processedRecords}
          </Text>
        );
      },
    },
    {
      id: 'progress',
      Header: () => {
        return <Text style={styles.thead}>{STRINGS.PROGRESS}</Text>;
      },
      accessor: (data: any) => {
        let percentage = (
          (data.processedRecords / data.totalRecords) *
          100
        ).toFixed(0);
        let isFailed = data.failedRecords > 0;
        return (
          <Text
            style={[
              styles.textAccessorProgress,
              isFailed ? styles.redColor : styles.greenColor,
              styles.italic,
            ]}
          >
            {isFailed
              ? 'Failed'
              : (+percentage < 100 ? percentage + '%' : '') + ' Completed'}
          </Text>
        );
      },
    },
    {
      id: 'download',
      accessor: (data: any) => {
        return (
          <TouchableOpacity
            onPress={() => {
              downloadCsv(data.id);
            }}
          >
            <img src={circleDown} />
          </TouchableOpacity>
        );
      },
    },
  ];
};

export const InvoiceTableData = [
  {
    no: '1',
    batch: 'Batch 01',
    timeOfUpload: '10min',
    noOfRecords: '1500',
    noOfSuccessfull: '1200',
    noOfFailed: '200',
    noOfPending: '100',
    progress: '10%',
    download: '/download',
  },
];

const styles = EStyleSheet.create({
  thead: {
    fontSize: '15rem',
    lineHeight: '20rem',
    fontFamily: 'Fira Sans',
    justifyContent: 'center',
    alignItems: 'center',
    color: Colors.zonoDarkGrey,
  },
  textAccessor: {
    fontSize: '13rem',
    lineHeight: '18rem',
    fontFamily: 'Fira Sans',
    justifyContent: 'center',
    alignItems: 'center',
    color: Colors.zonoWhite,
  },
  textAccessorProgress: {
    fontSize: '12rem',
    lineHeight: '18rem',
    fontFamily: 'Fira Sans',
    justifyContent: 'center',
    alignItems: 'center',
    color: Colors.zonoWhite,
  },
  greenColor: {
    color: '#87E2BD',
  },
  italic: {
    fontStyle: 'italic',
  },
  whiteColor: {
    color: '#FFFFFF',
  },
  redColor: {
    color: '#E85B49',
  },
});
