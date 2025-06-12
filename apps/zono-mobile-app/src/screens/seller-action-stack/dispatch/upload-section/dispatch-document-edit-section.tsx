import {
  colors,
  DocumentView,
  globalStyles,
  Strings,
  SVGS,
  Text,
  UploadFile,
} from '@zonofi/zono-app';
import { Container } from './container';
import { TouchableOpacity, View } from 'react-native';
import { StyleSheet } from 'react-native';

const BUTTON_WIDTH = 158;
const BUTTON_HEIGHT = 134;

interface Props {
  items: UploadFile[];
  onRemove: (index: number) => void;
  onUpload: () => void;
}

export const DispatchDocumentEditSection: React.FC<Props> = ({
  items,
  onRemove,
  onUpload,
}) => {
  return (
    <View style={[globalStyles.gap12]}>
      <Text style={styles.headerText}>{Strings.DISPATCH_DOCUMENT}</Text>
      <Container
        style={[globalStyles.flexRow, globalStyles.gap4, globalStyles.flexWrap]}
      >
        {!items.length && (
          <TouchableOpacity onPress={onUpload} style={styles.uploadButton}>
            <SVGS.UploadImage width={20} height={16} />
            <Text style={styles.uploadButtonText}>{Strings.UPLOAD_FILE}</Text>
          </TouchableOpacity>
        )}
        {items?.map((doc, key) => (
          <DocumentView
            key={key}
            item={doc}
            onCrossPress={() => onRemove(key)}
            needViewComponent={false}
            notImageMediaStyle={{ paddingHorizontal: 50 }}
          />
        ))}
      </Container>
    </View>
  );
};

const styles = StyleSheet.create({
  headerText: {
    ...globalStyles.ttHovesDemiBold10,
    color: colors['lightTheme'].primaryTextBlack,
  },
  uploadButton: {
    width: BUTTON_WIDTH,
    height: BUTTON_HEIGHT,
    backgroundColor: colors['lightTheme'].cyanLight,
    borderColor: colors['lightTheme'].snowColor,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    borderWidth: 1,
    borderRadius: 12,
  },
  uploadButtonText: {
    ...globalStyles.ttHovesMedium14,
    color: colors['lightTheme'].blueRibbon,
  },
});
