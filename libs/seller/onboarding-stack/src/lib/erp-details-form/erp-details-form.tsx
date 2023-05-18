import { Button, InputField, UploadOption, colors } from '@zonofi/shared';
import React from 'react';
import { View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface ErpDetailsFormProps {
  navigate: () => void;
}

export const ErpDetailsForm: React.FC<ErpDetailsFormProps> = ({ navigate }) => {
  return (
    <View
      style={{
        marginHorizontal: wp(10),
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}
      >
        <View style={{ paddingRight: wp(1) }}>
          <InputField
            label="ERP Name"
            validationRules={[]}
            initialValue="Marg"
          />
          <UploadOption
            label={'Sample Order File'}
            onUpload={function (): void {}}
            presignedUrl={''}
          />
          <UploadOption
            label={'Sample Product Mapping File'}
            onUpload={function (): void {}}
            presignedUrl={''}
          />
        </View>
        <View style={{ paddingLeft: wp(1) }}>
          <InputField
            label="ERP Version"
            validationRules={[]}
            initialValue="Marg v.12000.89"
          />
          <UploadOption
            label={'Sample Return Order File'}
            onUpload={function (): void {}}
            presignedUrl={''}
          />
          <UploadOption
            label={'Sample Stock Inventory File'}
            onUpload={function (): void {}}
            presignedUrl={''}
          />
        </View>
      </View>
      <Button
        variant="gradient"
        gradientColors={Object.values(colors.darkBlueLinearGradient)}
        text="Save & Continue"
        outerStyle={{
          paddingVertical: hp(2),
          marginHorizontal: wp(12),
        }}
        onPress={navigate}
      />
    </View>
  );
};

export default ErpDetailsForm;
