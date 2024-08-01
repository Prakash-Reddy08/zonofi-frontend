import {
  CustomPopUp,
  ThemeContext,
  CheckListItem,
  Button,
  colors,
} from '@zonofi/shared';
import { useRef, useContext, useState, useEffect } from 'react';
import React from 'react';
import { PopupActions } from 'reactjs-popup/dist/types';
import { View, Image, Text } from 'react-native';
import { useMappingDownloadMutation } from '@zonofi/seller-rtk-store';

import EStyleSheet from 'react-native-extended-stylesheet';
import { Z_SVGS } from '@zonofi/seller-design-system';
import moment from 'moment';

interface DateSelectionRange {
  startDate: any;
  endDate: any;
}

interface Props {
  downLoadOptions: any;

  isDisabled?: boolean;
  dateSelectionRange?: DateSelectionRange;
}

export const MappingDonwloadAction: React.FC<Props> = ({
  downLoadOptions,
  isDisabled,
  dateSelectionRange,
}) => {
  const { theme } = useContext(ThemeContext);
  const [highlight, setHighlight] = useState(false);
  const [downloadMappingReport, downloadMappingReportResponse] = useMappingDownloadMutation();
  const [selectedContentType, setSelectedContentType] = useState(['csv']);
  const popupRef = useRef<PopupActions>();

  useEffect(() => {
    

    if (downloadMappingReportResponse.isSuccess) {
     
      const blob = new Blob([downloadMappingReportResponse.data], {
        type: '',
      });
      const startDate = moment(dateSelectionRange?.startDate).format(
        'DD_MM_YYYY'
      );
      const endDate = moment(dateSelectionRange?.endDate).format('DD_MM_YYYY');
     

      const filename = `mappingReport_${startDate}_to_${endDate}.${selectedContentType[0]}`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }
    
   

    if (downloadMappingReportResponse.isError || downloadMappingReportResponse.isSuccess) {
      popupRef.current?.close();
    }
  }, [downloadMappingReportResponse]);

  return (
    <CustomPopUp
      popupRef={popupRef}
      icon={
        <View
          style={[
            styles.icon,
            highlight
              ? theme.filterButton.selected
              : theme.filterButton.unselected,
          ]}
        >
          <Image
            source={{ uri: Z_SVGS.DownloadNew }}
            style={{ width: 32, height: 32 }}
          />
        </View>
      }
      event="click"
      onOpen={() => setHighlight(true)}
      onClose={() => setHighlight(false)}
      content={
        <View style={{ backgroundColor: theme.primary, padding: 10 }}>
          <Text
            style={{
              fontFamily: theme.fontConfig.bold.fontFamily,
              fontSize: 16,
              textAlign: 'center',
              paddingBottom: 10,
            }}
          >
            Download Mapping Report
          </Text>
         
          <CheckListItem
            listItem={{
              id: 'csv',
              value: 'CSV',
            }}
            onPress={() => setSelectedContentType(['csv'])}
            selectedIds={selectedContentType}
            showCheckIcon={true}
          />
          <Button
            isLoading={downloadMappingReportResponse.isLoading}
            onPress={() => {
              downloadMappingReport({
                ...downLoadOptions,
                
              });
            }}
            disabled={downloadMappingReportResponse.isLoading}
            variant={'gradient'}
            text={'Download'}
            gradientColors={Object.values(theme.gradientFilter)}
            plainColor={theme.disabledButton.background}
            outerStyle={{ marginVertical: 8 }}
            style={{
              paddingVertical: 8,
              borderRadius: 4,
              marginHorizontal: 8,
            }}
            textStyle={[
              {
                fontSize: 16,
                textAlign: 'center',
              },
              {
                ...theme.fontConfig.bold,
                color: colors.white.color,
              },
            ]}
          />
        </View>
      }
    />
  );
};

const styles = EStyleSheet.create({
  icon: {
    paddingVertical: 4,
    borderRadius: 6,
    paddingHorizontal: 10,
    borderWidth: 1,
  },
});
