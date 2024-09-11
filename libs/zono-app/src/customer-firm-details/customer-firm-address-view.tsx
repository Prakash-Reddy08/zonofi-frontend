import React from 'react';
import { ScrollView, View } from 'react-native';
import {
  FirmSection,
  SVGS,
  Strings,
  useCustomerAddressDetails,
} from '@zonofi/zono-app';

interface CustomerFirmAddressViewProps {
  onAddressSaveDetails: (item: any) => void;
}

export const CustomerFirmAddressView: React.FC<
  CustomerFirmAddressViewProps
> = ({ onAddressSaveDetails }) => {
  const { statesList, firmSections, handleIsAddressSameChange, onSaveDetails } =
    useCustomerAddressDetails({
      onAddressSaveDetails,
    });

  const ICON_MAP = {
    FirmAddressIcon: <SVGS.FirmAddress />,
  };

  return (
    <View>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
      >
        {firmSections.map((section, index) => (
          <FirmSection
            key={index}
            data={section.data.map((item) => ({
              ...item,
              //@ts-ignore
              icon: ICON_MAP?.[item?.icon],
            }))}
            editMode={section.editMode}
            setEditMode={section.setEditMode}
            onSave={onSaveDetails}
            setFieldState={section.setFieldState}
            title={section.title}
            buttonTitle={section.buttonTitle}
            state={section.state}
            condition={[Strings.PIN_CODE, Strings.CITY]}
            requireCheck={section.requireCheck}
            isAddressSame={section.isAddressSame}
            onCheckPress={handleIsAddressSameChange}
            statesList={statesList}
            loading={section.loading}
          />
        ))}
      </ScrollView>
    </View>
  );
};
