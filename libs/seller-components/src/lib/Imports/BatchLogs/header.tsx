import FileDownload from 'Common/Components/Icons/FileDownload';
import React, { useState } from 'react';
import { View, StatusBar, Pressable, TouchableOpacity } from 'react-native';
import { ActivityIndicator, Appbar, useTheme } from 'react-native-paper';
import IonIcon from 'react-native-vector-icons/Ionicons';
import { useJsonToCsv } from 'react-json-csv';
import moment from 'moment-timezone';
import { AlertMessage } from 'Common/Components/AlertMessage';

const headers = {
  recordNumber: 'Record Number',
  refNumber: 'Record ID',
  createdDate: 'Time of Error',
  status: 'Status',
  description: 'Error Description',
};

const Header = (props) => {
  const { saveAsCsv } = useJsonToCsv();
  const {
    goBack = () => {},
    batchId,
    pageNo,
    getBatchLogsForCsvDownload,
  } = props;
  const theme: any = useTheme();
  const { colors } = theme;
  const [loader, setLoader] = useState(false);

  async function getDate() {
    setLoader(true);
    const csvResponse = await getBatchLogsForCsvDownload({
      batchId: batchId,
      pageNo: pageNo,
    });

    if (csvResponse?.result) {
      let csvArray = csvResponse?.result[0]?.batchLogs?.map(function (
        el,
        index,
      ) {
        let val = Object.assign({}, el);
        val.recordNumber = `#${index + 1}`;
        val.createdDate = moment(val.createdDate).format(
          'hh:mm A • DD/MM/YYYY',
        );
        return val;
      });

      let csvReport = {
        data: csvArray ?? [],
        fields: headers,
        filename: `${csvResponse?.result[0]?.uploadedFileName}`,
      };
      saveAsCsv({ ...csvReport });
      setLoader(false);
    } else {
      setLoader(false);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try download after some time.',
      );
    }
  }

  const handleDownload = () => {
    getDate();
  };

  return (
    <View>
      <StatusBar backgroundColor={'#21222b'} />
      <Appbar.Header style={{ backgroundColor: '#21222b', height: 70 }}>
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
          }}>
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
