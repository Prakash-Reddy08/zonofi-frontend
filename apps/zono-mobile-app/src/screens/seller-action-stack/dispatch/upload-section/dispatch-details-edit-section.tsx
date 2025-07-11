import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  colors,
  globalStyles,
  InputKeyboardType,
  Strings,
  SVGS,
  Text,
  UploadDispatchError,
  UploadDispatchFrom,
} from '@zonofi/zono-app';
import moment from 'moment';
import { Container } from './container';
import { SelectInput } from './select-input';
import { TextInputWithIcon } from './text-input-with-icon';

interface Props {
  onOpenDatePicker: () => void;
  uploadForm: UploadDispatchFrom;
  uploadError: UploadDispatchError;
  onUpdateForm: (params: Partial<UploadDispatchFrom>) => void;
}
export const DispatchDetailsEditSection: React.FC<Props> = ({
  onOpenDatePicker,
  uploadForm,
  uploadError,
  onUpdateForm,
}) => {
  return (
    <View style={[globalStyles.gap12]}>
      <Text style={styles.headerText}>{Strings.DISPATCH_DETAILS}</Text>
      <Container>
        <TextInputWithIcon
          label="AWB / LR / Docket Number*"
          placeholder="Enter AWB / LR / Docket Number"
          value={uploadForm['dispatchDocNumber']}
          onChangeText={(text) => {
            onUpdateForm({ dispatchDocNumber: text });
          }}
          error={uploadError['dispatchDocNumber']}
          style={[globalStyles.height50]}
        />
        <SelectInput
          placeholder="Select Date"
          label="Select the Dispatch Date*"
          value={
            uploadForm['dispatchDate']
              ? moment(uploadForm['dispatchDate'].toString()).format(
                  'DD/MM/YYYY'
                )
              : ''
          }
          onPress={onOpenDatePicker}
          rightIcon={<SVGS.CalendarIcon height={18} width={18} />}
          error={uploadError['dispatchDate']}
        />

        <Text style={styles.text}>{Strings.DISPATCH_BOX_OR_WEIGHT_TXT}</Text>
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.gap8]}
        >
          <TextInputWithIcon
            placeholder={'Total Box'}
            value={uploadForm['numOfBoxes']}
            icon={<SVGS.Box />}
            onChangeText={(text) => {
              onUpdateForm({ numOfBoxes: text, totalWeightINKg: '' });
            }}
            keyboardType={InputKeyboardType.NUMBER}
            error={uploadError['numOfBoxes']}
            style={[globalStyles.height50]}
          />
          <Text style={styles.or}>OR</Text>
          <TextInputWithIcon
            placeholder={'Total Weight'}
            value={uploadForm['totalWeightINKg']}
            icon={<SVGS.WeightInKg />}
            style={[globalStyles.flex1, globalStyles.height50]}
            keyboardType={InputKeyboardType.NUMBER}
            onChangeText={(text) => {
              onUpdateForm({ numOfBoxes: '', totalWeightINKg: text });
            }}
            isShowErrorIcon={false}
            error={uploadError['totalWeightINKg']}
          />
        </View>
      </Container>
    </View>
  );
};

const styles = StyleSheet.create({
  headerText: {
    ...globalStyles.ttHovesDemiBold10,
    color: colors['lightTheme'].primaryTextBlack,
  },
  text: {
    ...globalStyles.ttHovesMedium12,
    color: colors['lightTheme'].black,
  },
  or: {
    ...globalStyles.ttHovesMedium16,
    ...globalStyles.mB15,
    color: colors['lightTheme'].black,
  },
});
