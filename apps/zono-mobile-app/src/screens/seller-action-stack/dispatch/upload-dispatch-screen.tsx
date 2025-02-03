import {
  getSelectedPrincipalAccount,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  DatePickerModal,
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
import React from 'react';

export const UploadDispatchScreen: React.FC<
  SellerActionStackNavProps<'UploadDispatchScreen'>
> = ({ navigation, route }) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [openDateModal, setOpenDateModal] = React.useState<boolean>(false);
  const [dispatchDate, setDispatchDate] = React.useState<Date | undefined>();

  const onOpenDatePicker = () => {
    setOpenDateModal(true);
  };
  const onCloseDatePicker = () => {
    setOpenDateModal(false);
  };

  const onConfirmDate = ({ date }: { date: Date }) => {
    setDispatchDate(date);
    onCloseDatePicker();
  };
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
        contentContainerStyle={[globalStyles.p16, globalStyles.gap16]}
      >
        <DispatchDocumentEditSection
          items={[]}
          onRemove={() => {}}
          onUpload={() => {}}
        />
        <DispatchDetailsEditSection
          dispatchDate={dispatchDate}
          onOpenDatePicker={onOpenDatePicker}
        />
        <DispatchTransportEditSection key={1} />
        <DispatchDestinationEditSection key={2} />
        <DispatchDeliveryEditSection />
        <DispatchReferenceEditSection />
      </ScrollView>
      <DatePickerModal
        visible={openDateModal}
        locale="en"
        mode="single"
        date={dispatchDate}
        onDismiss={onCloseDatePicker}
        onConfirm={onConfirmDate}
        saveLabel="apply"
        label="Select Dispatch Date"
      />
    </View>
  );
};
