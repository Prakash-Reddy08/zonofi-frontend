import React, { useEffect, useState } from 'react';
import { Text, View, Dimensions, TouchableOpacity } from 'react-native';
import { useTheme } from 'react-native-paper';
import _identity from 'lodash/identity';
import _pickBy from 'lodash/pickBy';
import Header from './header';
import moment from 'moment';
import RenderTableList from './RenderTableList';
import { connect } from 'react-redux';
import {
  importOperations,
  workspacesOperations,
  userOperations,
} from '@zonofi/seller-store';
import { Api } from '@zonofi/seller-helpers';
import _isEmpty from 'lodash/isEmpty';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { envConfig } from '@zonofi/seller-helpers';
import { SelectColumnFilter } from './Filter';
const width = Dimensions.get('window').width;
const API_ENDPOINT = envConfig.getConfigValue('API_ENDPOINT_INTEGRATION');
console.log('API_ENDPOINT', API_ENDPOINT);

const BatchLogs = (props) => {
  const { user, uploadLedgers, batchId, getBatchLogsForCsvDownload } = props;
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;
  const [data, setData] = useState();
  const [pageNo, setPageNo] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(true);
  const [isNextPageLoading, setIsNextPageLoading] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    buildData();
  }, []);

  const buildData = async () => {
    try {
      console.log('batchId', batchId);
      const payloadObj = {
        batchId: batchId,
        pageNo: pageNo,
      };
      await getData(payloadObj);
    } catch (error) {
      console.log('error');
    }
  };

  const getData = async (payload) => {
    const headers = { authorizationToken: user.integrationToken };
    console.log('headers', headers, payload);
    const params = _pickBy(payload, _identity);
    const queryParams = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join('&');
    console.log('queryParams', queryParams);
    let url = `api/batches/logs?${queryParams}`;
    const response = await Api.get(url, {
      headers: {
        module: 'integration',
        workspaceId: user.workspaceId,
      },
    });
    groupByBasedOnRecordID(response.data);
  };

  const groupByBasedOnRecordID = (errors) => {
    console.log('groupByBasedOnRecordID', errors);
    let modifiedError = [];
    const errorValues = Object.values(errors);
    console.log('errorValues', errorValues);
    for (let index = 0; index < errorValues.length; index++) {
      const error = errorValues[index];
      let errorObj = {
        docNumber: error[0].docNumber,
        createdDate: error[0].createdDate,
        status: error[0].status,
        rowNumber: error[0].rowNumber,
        description: '',
      };
      let errorDescription = [];
      //@ts-ignore
      for (let j = 0; j < error.length; j++) {
        const element = error[j];
        console.log('error', error);
        let errDesObj = {
          errorType: element.errorType,
          description: errorObj.description,
        };
        if (element.description.startsWith('Error')) {
          console.log('startsWith', element.description);
          const description = element.description.split('Error: ')[1];
          errDesObj.description = description
            .replaceAll('":"', '')
            .replaceAll('"}}', '');
        } else if (element.description.startsWith('{"error":')) {
          const convertedObject = JSON.parse(element.description);
          errDesObj.description = convertedObject.error.message;
        } else {
          errDesObj.description = element.description;
        }
        errorDescription.push(errDesObj);
      }
      //@ts-ignore
      errorObj.description = errorDescription;
      modifiedError.push(errorObj);
    }
    console.log('modifiedError', modifiedError);
    //@ts-ignore
    setData(modifiedError);
    setLoading(false);
  };

  const onRefresh = () => {
    buildData();
  };

  const columns = [
    {
      id: 'Sr.No',
      Header: () => {
        return (
          <View
            style={[
              styles.headerRows,
              {
                width: (5 * width) / 100,
                paddingVertical: 15,
                justifyContent: 'center',
                alignItems: 'center',
              },
            ]}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p0,
                //@ts-ignore
                { color: colors.textColor2, textAlign: 'left' },
              ]}
            >
              Sr.No
            </Text>
          </View>
        );
      },
      Cell: ({ row }) => {
        let id = row?.id;
        return (
          <View
            style={[
              styles.rowStyle,
              {
                paddingVertical: 15,
                width: (5 * width) / 100,
              },
            ]}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p1,
                {
                  //@ts-ignore
                  color: colors.white,
                  textAlign: 'center',
                  flexWrap: 'wrap',
                },
              ]}
            >
              {Number(id) + 1}
            </Text>
          </View>
        );
      },
      accessor: 'rowNumber',
    },
    {
      id: 'Record number',
      Header: () => {
        return (
          <View
            style={[
              styles.headerRows,
              {
                width: (8 * width) / 100,
                paddingVertical: 15,
                justifyContent: 'center',
                alignItems: 'center',
              },
            ]}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p0,
                {
                  //@ts-ignore
                  color: colors.textColor2,
                  textAlign: 'center',
                },
              ]}
            >
              Record number
            </Text>
          </View>
        );
      },
      accessor: 'rowNumber',
      Cell: ({ row }) => {
        let recordId = row?.original?.rowNumber;
        return (
          <View
            style={[
              styles.rowStyle,
              {
                paddingVertical: 15,
                width: (7 * width) / 100,
              },
            ]}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p1,
                {
                  //@ts-ignore
                  color: colors.white,
                  textAlign: 'center',
                  flexWrap: 'wrap',
                  marginLeft: -15,
                },
              ]}
            >
              {`#${recordId}`}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'Record ID',
      Header: () => {
        return (
          <View
            style={[
              styles.headerRows,
              {
                width: (8 * width) / 100,
                paddingVertical: 15,
                justifyContent: 'center',
                alignItems: 'center',
              },
            ]}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p0,
                {
                  //@ts-ignore
                  color: colors.textColor2,
                  textAlign: 'center',
                },
              ]}
            >
              Record ID
            </Text>
          </View>
        );
      },
      accessor: 'docNumber',
      Cell: ({ row }) => {
        let docNumber = row?.original?.docNumber;
        return (
          <View
            style={[
              styles.rowStyle,
              {
                paddingVertical: 15,
                width: (9 * width) / 100,
              },
            ]}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p1,
                {
                  //@ts-ignore
                  color: colors.white,
                  textAlign: 'center',
                  flexWrap: 'wrap',
                  marginLeft: -15,
                },
              ]}
            >
              {`#${docNumber}`}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'Time of Error',
      Header: () => {
        return (
          <View
            style={[
              styles.headerRows,
              {
                width: (14 * width) / 100,
                justifyContent: 'center',
                alignItems: 'center',
                paddingVertical: 15,
              },
            ]}
          >
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
                alignItems: 'center',
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p0,
                  //@ts-ignore
                  { color: colors.textColor2, textAlign: 'left' },
                ]}
              >
                Time of Error
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      accessor: 'createdDate',
      Cell: ({ row }) => {
        let time = row?.original?.createdDate;
        return (
          <View
            style={[
              styles.rowStyle,
              {
                paddingVertical: 11,
                width: (12 * width) / 100,
                marginRight: 15,
              },
            ]}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p1,
                {
                  //@ts-ignore
                  color: colors.white,
                  textAlign: 'justify',
                  flexWrap: 'wrap',
                },
              ]}
            >
              {moment(time).format('hh:mm A • DD/MM/YYYY')}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'Status',
      Header: () => {
        return (
          <View
            style={[
              styles.headerRows,
              {
                width: (8 * width) / 100,
                justifyContent: 'center',
                alignItems: 'center',
                paddingVertical: 11,
              },
            ]}
          >
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
                alignItems: 'center',
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p0,
                  //@ts-ignore
                  { color: colors.textColor2, textAlign: 'left' },
                ]}
              >
                Status
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      accessor: 'status',
      Filter: SelectColumnFilter,
      Cell: ({ row }) => {
        let status = row?.original?.status;
        return (
          <View
            style={[
              styles.rowStyle,
              {
                paddingVertical: 11,
                width: (7 * width) / 100,
                alignItems: 'center',
                marginLeft: -10,
              },
            ]}
          >
            <Text
              style={[
                fonts.regular,
                fontSize.p1,
                {
                  //@ts-ignore
                  color: colors.white,
                  textAlign: 'justify',
                  flexWrap: 'wrap',
                },
              ]}
            >
              {status}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'Error Description',
      accessor: 'description',
      Header: () => {
        return (
          <View style={[styles.headerRows, { width: (49 * width) / 100 }]}>
            <Text
              style={[
                fonts.regular,
                fontSize.p0,
                {
                  //@ts-ignore
                  color: colors.textColor2,
                  textAlign: 'left',
                  // marginLeft: 30,
                },
              ]}
            >
              Error Description
            </Text>
          </View>
        );
      },
      Cell: ({ row }) => {
        let errorDescription = row?.original?.description;
        return (
          <View
            style={{
              flexDirection: 'row',
              width: (49 * width) / 100,
            }}
          >
            {renderDescription(errorDescription)}
          </View>
        );
      },
    },
  ];

  const renderDescription = (errorDescriptions) => {
    return (
      <View
        style={{
          flexDirection: 'column',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          width: (49 * width) / 100,
        }}
      >
        {errorDescriptions.map((error) => {
          let backgroundColor;
          switch (error.errorType) {
            case 'MANDATORY':
              backgroundColor = '#e85b49';
              break;
            case 'WARNING':
              backgroundColor = '#9F6000';
              break;
            case 'UNHANDLED':
              backgroundColor = '#e85b49';
              break;
            case 'DUPLICATE':
              backgroundColor = '#9bcfd0';
              break;
            case 'DUMP_RECORD':
              backgroundColor = '#9bcfd0';
              break;
            case 'INFORMATION':
              backgroundColor = '#2196f3';
              break;
          }
          return (
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                padding: 2,
              }}
            >
              <View
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 11,
                  backgroundColor: backgroundColor,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 5,
                  marginTop: 5,
                }}
              >
                <Icon
                  type="ionicon"
                  name="alert"
                  size={15}
                  //@ts-ignore
                  color={colors.white}
                />
              </View>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  {
                    //@ts-ignore
                    color: colors.white,
                    textAlign: 'left',
                    flexWrap: 'wrap',
                    marginRight: 10,
                  },
                ]}
              >
                {`${error.description}\n`}
              </Text>
            </View>
          );
        })}
      </View>
    );
  };
  const loadNextPage = (...args) => {
    setIsNextPageLoading(true);
    setTimeout(() => {
      //@ts-ignore
      let isNextPage = data.length < 200;
      setPageNo(pageNo + 1);
      setHasNextPage(isNextPage);
      console.log('loadNextPage', ...args, isNextPage, pageNo);
      setIsNextPageLoading(false);
      let payloadObj = {
        batchId: batchId,
        pageNo: pageNo === 1 ? pageNo + 1 : pageNo,
      };
      getData(payloadObj);
    }, 2500);
  };

  return (
    <View style={{ flex: 1 }}>
      <Header
        onRefresh={onRefresh}
        text={'Upload Log'}
        goBack={() => props.navigation.goBack()}
        getBatchLogsForCsvDownload={getBatchLogsForCsvDownload}
        batchId={batchId}
        pageNo={pageNo}
      />
      <View style={{ paddingHorizontal: 25, flex: 1 }}>
        <RenderTableList
          user={user}
          screen={'Upload Log'}
          onRefresh={onRefresh}
          uploadLedgers={uploadLedgers}
          columns={columns}
          data={data}
          loadNextPage={loadNextPage}
          hasNextPage={hasNextPage}
          isNextPageLoading={isNextPageLoading}
          loading={loading}
        />
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  imageStyle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerRows: {
    height: 50,
    borderBottomWidth: 2,
    borderColor: '#292933',
    borderTopWidth: 2,
    paddingBottom: 16,
    paddingTop: 16,
    marginRight: -4,
    marginTop: 20,
  },
  rowStyle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

const mapStateToProps = ({}, props) => {
  let batchId = props.route?.params?.batchId ?? '';
  const user = userOperations.getUser();
  //@ts-ignore
  const workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  const isGSTCredentialProvided = !_isEmpty(
    workspaceData?.businessDetails?.gstPortalUserName
  );
  //@ts-ignore
  const importsList = importOperations.getAllImports();
  return {
    user,
    workspaceData,
    isGSTCredentialProvided,
    importsList: importsList,
    batchId,
  };
};
const mapDispatchToProps = {
  uploadLedgers: importOperations.uploadLedgers,
  getBatchLogsForCsvDownload: importOperations.getBatchLogsForCsvDownload,
};

export default connect(mapStateToProps, mapDispatchToProps)(BatchLogs);
