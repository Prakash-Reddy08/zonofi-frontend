import { FC } from 'react';
import { View } from 'react-native';
import { UploadFile } from '../../types';
import { Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { DocumentView } from '../upload-invoice';
import { Strings } from '../../locales';

interface PaymentDocumentViewProps {
  uploadedFiles: UploadFile | null;
  onRemoveFile: () => void;
}

export const PaymentDocumentView: FC<PaymentDocumentViewProps> = ({
  uploadedFiles,
  onRemoveFile,
}) => {
  if (!uploadedFiles) return null;

  return (
    <View>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          globalStyles.letterSpaceOneAndtwoTenth,
          globalStyles.mT8,
          globalStyles.mB12,
          { color: colors['lightTheme'].secondaryBlack },
        ]}
      >
        {Strings.PAYMENT_DOCUMENT}
      </Text>
      <View
        style={[
          globalStyles.p16,
          globalStyles.borderRd12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <View style={[globalStyles.alignSelfFlexStart]}>
          <DocumentView
            item={uploadedFiles}
            onCrossPress={onRemoveFile}
            needViewComponent={false}
            imageWidth={ACTUAL_WIDTH * 0.4}
            imageHeight={ACTUAL_HEIGHT * 0.165}
            resizeMode="cover"
          />
        </View>
      </View>
    </View>
  );
};
