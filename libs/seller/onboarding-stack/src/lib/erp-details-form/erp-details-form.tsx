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
    <View style={{ marginHorizontal: wp(20) }}>
      <InputField label="ERP Name" validationRules={[]} initialValue="Marg" />
      <InputField
        label="ERP Version"
        validationRules={[]}
        initialValue="Marg v.12000.89"
      />
      <UploadOption
        label={'Sample Order File'}
        title={'Upload Sample Order File'}
        info={
          'xls, xlsx, csv, txt, xlsb & pdf file of maximum 5 mb size is supported.'
        }
        onUpload={function (): void {}}
      />
      <UploadOption
        label={'Sample Return Order File'}
        title={'Upload Sample Return File'}
        info={
          'xls, xlsx, csv, txt, xlsb & pdf file of maximum 5 mb size is supported.'
        }
        onUpload={function (): void {}}
      />
      <Button
        variant="gradient"
        gradientColors={Object.values(colors.darkBlueLinearGradient)}
        text="Save & Continue"
        outerStyle={{
          paddingVertical: hp(2),
          marginHorizontal: wp(3),
        }}
        onPress={navigate}
      />
    </View>
  );
};

export default ErpDetailsForm;
