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
  DispatchDeliveryEditSection,
  DispatchDestinationEditSection,
  DispatchDetailsEditSection,
  DispatchDocumentEditSection,
  DispatchReferenceEditSection,
  DispatchTransportEditSection,
} from './upload-section';

export const UploadDispatchScreen: React.FC<
  SellerActionStackNavProps<'UploadDispatchScreen'>
> = ({ navigation, route }) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB80,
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
        contentContainerStyle={[globalStyles.p16,globalStyles.gap16]}
      >
        <DispatchDocumentEditSection
          items={[]}
          onRemove={() => {}}
          onUpload={() => {}}
        />
        <DispatchDetailsEditSection />
        <DispatchTransportEditSection key={1} />
        <DispatchDestinationEditSection key={2} />
        <DispatchDeliveryEditSection />
        <DispatchReferenceEditSection />
      </ScrollView>
    </View>
  );
};
