import React from 'react';
import { ScrollView, View } from 'react-native';
import { FirmSection, SVGS, useCustomerFirmDetails } from '@zonofi/zono-app';

interface CustomerFirmDetailsViewProps {
  onFirmSaveDetails: (item: any) => void;
}

export const CustomerFirmDetailsView: React.FC<
  CustomerFirmDetailsViewProps
> = ({ onFirmSaveDetails }) => {
  const { firmSections, onSaveDetails } = useCustomerFirmDetails({
    onFirmSaveDetails,
  });

  const ICON_MAP = {
    FirmNameIcon: <SVGS.FirmName />,
    FormCodeIcon: <SVGS.FormCode />,
    FirmMailIcon: <SVGS.FirmMail />,
    FirmCallIcon: <SVGS.FirmCall />,
    FirmGSTIcon: <SVGS.FirmGST />,
    FirmCSTIcon: <SVGS.FirmCST />,
    FirmDLIcon: <SVGS.FirmDL />,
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
              icon: ICON_MAP?.[item?.icon],
            }))}
            editMode={section.editMode}
            setEditMode={section.setEditMode}
            onSave={onSaveDetails}
            setFieldState={section.setFieldState}
            title={section.title}
            buttonTitle={section.buttonTitle}
            state={section.state}
            loading={section.loading}
          />
        ))}
      </ScrollView>
    </View>
  );
};
