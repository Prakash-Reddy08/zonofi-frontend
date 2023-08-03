import React, { useContext, useEffect, useState } from 'react';
import { View, StatusBar, Pressable, TouchableOpacity, StyleSheet } from 'react-native';
import { ActivityIndicator, Appbar, useTheme } from 'react-native-paper';

import { useJsonToCsv } from 'react-json-csv';
import moment from 'moment-timezone';
import { FileDownload } from '../Icons';
import { AlertMessage } from '../AlertMessage';
import LinearGradient from 'react-native-linear-gradient';
import _ from 'lodash';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetBulkBatchLogsQuery,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';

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
  const theme2: any = useTheme();
  const { colors } = theme2;
  const [loader, setLoader] = useState(false);
  const [getBatchLogsForCsvDownload, csvResponse] =
    useLazyGetBulkBatchLogsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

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
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 0.0, x: 0.0 }}
    >
      <View
        style={[styles.mainView, { backgroundColor: theme.header.primary }]}
      >
        <StatusBar backgroundColor={theme.header.primary} />
      <Appbar.Header
        statusBarHeight={0}
        style={{ backgroundColor: '#21222b', height: 45 }}
      >
        <Pressable onPress={goBack}>
          <Icon
            name="chevron-back"
            type="ionicon"
            color={theme.text.secondary}
            size={32}
            style={{ alignItems: 'center', justifyContent: 'center' }}
          />
        </Pressable>
        <Appbar.Content
          title={props.text}
          titleStyle={[
            theme2.fonts.regular,
            theme2.fontSize.h4,
            { color: theme.text.secondary, marginLeft: -9 },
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
            <ActivityIndicator size="small" color={theme.text.primary} {...props} />
          ) : (
            <FileDownload color={theme.text.primary} />
          )}
        </TouchableOpacity>
      </Appbar.Header>
      </View>
    </LinearGradient>
  );
};

export default Header;

const styles = StyleSheet.create({
  mainView: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '99%',
    height: '100%',
    margin: 10,
    borderRadius: 10,
  },
})