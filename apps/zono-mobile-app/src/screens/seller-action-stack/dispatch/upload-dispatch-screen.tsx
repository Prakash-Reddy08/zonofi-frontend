import {
  getSelectedPrincipalAccount,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  globalStyles,
  SellerActionStackNavProps,
  TopHeader,
} from '@zonofi/zono-app';
import { ScrollView, View } from 'react-native';
import {
  DispatchDetailsEditSection,
  DispatchDocumentEditSection,
} from './upload-section';

export const UploadDispatchScreen: React.FC<
  SellerActionStackNavProps<'UploadDispatchScreen'>
> = ({ navigation, route }) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].background },
      ]}
    >
      <TopHeader
        headerText="Upload Dispatch"
        subHeaderText={selectedPrincipal?.customerName || 'N/A'}
        onCrossPress={() => {
          navigation.canGoBack() && navigation.goBack();
        }}
        showBorderBottom
      />
      <ScrollView
        style={[globalStyles.p16, globalStyles.mB20]}
        contentContainerStyle={[globalStyles.gap16]}
      >
        <DispatchDocumentEditSection
          items={[]}
          onRemove={() => {}}
          onUpload={() => {}}
        />
        <DispatchDetailsEditSection />
      </ScrollView>
    </View>
  );
};
