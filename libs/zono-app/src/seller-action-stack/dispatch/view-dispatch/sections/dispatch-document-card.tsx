import { Text } from '../../../../common';
import { Strings } from '../../../../constants';
import { colors, globalStyles } from '../../../../styles';
import { UploadFile } from '../../../../types';
import { View } from 'react-native';
import { DocumentView } from '../../../upload-invoice';
import { useDownloadFile } from '../../../../hooks';
import React from 'react';

interface Props {
  documents: UploadFile[];
}

export const DispactchDocumentCard: React.FC<Props> = ({ documents }) => {
  return (
    <View style={[globalStyles.gap12, globalStyles.mB16]}>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          {
            color: colors['lightTheme'].primaryTextBlack,
          },
        ]}
      >
        {Strings.TRANSPORTER_VEHICLE_DETAILS}
      </Text>
      <View style={[globalStyles.flexRowAlCenter, globalStyles.gap12]}>
        {documents.map((item, index) => (
          <DocumentViewWithDownLoad key={index} item={item} />
        ))}
      </View>
    </View>
  );
};

interface DocumentViewWithDownLoadProps {
  item: UploadFile;
}
export const DocumentViewWithDownLoad: React.FC<
  DocumentViewWithDownLoadProps
> = ({ item }) => {
  const { downloadFile, isLoading, isFileExists } = useDownloadFile({
    downloadFormat: item.type,
    onClose: () => {},
    onSuccess: () => {},
  });

  return (
    <DocumentView
      item={item}
      showViewText={true}
      needCross={false}
      needDownload={true}
      needViewComponent={false}
      onDownloadPress={(file: UploadFile) => {
        downloadFile({
          method: 'GET',
          filename: file.name || 'N/A',
          url: file.path,
          body: null,
        });
      }}
      isDownloading={isLoading}
      isDownloadFileExist={!!isFileExists}
    />
  );
};
