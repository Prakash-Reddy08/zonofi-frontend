import React, { useEffect, useState } from 'react';
import { View, StatusBar, Pressable, TouchableOpacity } from 'react-native';
import { ActivityIndicator, Appbar, useTheme } from 'react-native-paper';
import IonIcon from 'react-native-vector-icons/Ionicons';
import { useJsonToCsv } from 'react-json-csv';
import moment from 'moment-timezone';
import { FileDownload } from '../Icons';
import { AlertMessage } from '../AlertMessage';
import _ from 'lodash';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetBulkBatchLogsQuery,
} from '@zonofi/seller-rtk-store';

const headers = {
  recordNumber: 'Record Number',
  refNumber: 'Record ID',
  createdDate: 'Time of Error',
  status: 'Status',
  description: 'Error Description',
};

const Header = (props) => {
  const { saveAsCsv } = useJsonToCsv();
  const headers: any = {};
  const { goBack = () => {}, batchId, pageNo } = props;
  const theme: any = useTheme();
  const { colors } = theme;
  const [loader, setLoader] = useState(false);
  const [getBatchLogsForCsvDownload, csvResponse] =
    useLazyGetBulkBatchLogsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  async function getDate() {
    setLoader(true);
    await getBatchLogsForCsvDownload({
      batchId: batchId,
      pageNo: pageNo,
      includeRecords: true,
      workspaceId: workspaceId,
    });
  }

  useEffect(() => {
    if (csvResponse.isSuccess) {
      if (csvResponse.data?.result) {
        const csvArray = csvResponse.data?.result[0]?.batchLogs?.map(function (
          el
        ) {
          const val = Object.assign({}, el);
          const emptyKeys =
            Object.keys(val?.rawData)?.filter(
              (key) => val?.rawData[key] === '' || val?.rawData[key] === null
            ) ?? [];
          Object.keys(val?.rawData).map(function (key) {
            if (
              !Array.isArray(val?.rawData[key]) &&
              !emptyKeys.includes(key) &&
              key?.toLowerCase() !== 'workspaceid'
            ) {
              val[key] = val?.rawData[key];
              headers[key] = _.startCase(key);
            }
          });
          headers.description = 'Description';
          headers.refNumber = 'Ref Number';
          headers.status = 'Status';
          val.createdDate = moment(val.createdDate).format(
            'hh:mm A • DD/MM/YYYY'
          );
          return val;
        });

        const csvReport = {
          data: csvArray ?? [],
          fields: headers,
          filename: csvResponse.data?.result[0]?.uploadedFileName
            ? `${csvResponse.data?.result[0]?.uploadedFileName} `
            : 'uploadlog',
        };

        saveAsCsv({ ...csvReport });
        setLoader(false);
      } else {
        setLoader(false);
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try download after some time.'
        );
      }
    }
  }, [csvResponse]);

  const handleDownload = () => {
    getDate();
  };

  return (
    <View>
      <StatusBar backgroundColor={'#21222b'} />
      <Appbar.Header
        statusBarHeight={0}
        style={{ backgroundColor: '#21222b', height: 70 }}
      >
        <Pressable onPress={goBack}>
          <IonIcon
            name="chevron-back"
            color={colors.white}
            size={32}
            style={{ alignItems: 'center', justifyContent: 'center' }}
          />
        </Pressable>
        <Appbar.Content
          title={props.text}
          titleStyle={[
            theme.fonts.regular,
            theme.fontSize.h4,
            { color: colors.white, marginLeft: -9 },
          ]}
        />

        <TouchableOpacity
          onPress={() => handleDownload()}
          disabled={false}
          style={{
            width: 69,
            height: 38,
            borderRadius: 6,
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#34353E',
            marginRight: 10,
          }}
        >
          {loader ? (
            <ActivityIndicator size="small" color="#fff" {...props} />
          ) : (
            <FileDownload color={'#FFFFFF'} />
          )}
        </TouchableOpacity>
      </Appbar.Header>
    </View>
  );
};

export default Header;
