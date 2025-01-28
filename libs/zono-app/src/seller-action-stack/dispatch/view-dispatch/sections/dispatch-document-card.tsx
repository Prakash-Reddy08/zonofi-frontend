import { Text } from '../../../../common';
import { Strings } from '../../../../constants';
import { colors, globalStyles } from '../../../../styles';
import { UploadFile } from '../../../../types';
import { Linking, View } from 'react-native';
import { DocumentView } from '../../../upload-invoice';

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
          <DocumentView
            item={item}
            key={index}
            showViewText={true}
            onViewPress={(file: UploadFile) => {
              Linking.openURL(file.path);
            }}
            needCross={false}
            viewComponentStyle={[{ flex: undefined }]}
          />
        ))}
      </View>
    </View>
  );
};
