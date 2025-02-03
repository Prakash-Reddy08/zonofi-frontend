import {
  colors,
  globalStyles,
  Strings,
  SVGS,
  Text
} from '@zonofi/zono-app';
import moment from 'moment';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Container } from './container';
import { SelectInput } from './select-input';
import { TextInputWithIcon } from './text-input-with-icon';

interface Props {
  dispatchDate: Date | undefined;
  onOpenDatePicker: () => void;
}
export const DispatchDetailsEditSection: React.FC<Props> = ({
  onOpenDatePicker,
  dispatchDate,
}) => {
  return (
    <View style={[globalStyles.gap12]}>
      <Text style={styles.headerText}>{Strings.DISPATCH_DETAILS}</Text>
      <Container>
        <TextInputWithIcon
          label="AWB / LR / Docket Number*"
          placeholder="Enter AWB / LR / Docket Number"
        />
        <SelectInput
          placeholder="Select Date"
          label="Select the Dispatch Date*"
          value={
            dispatchDate
              ? moment(dispatchDate.toString()).format('DD/MM/YYYY')
              : ''
          }
          onPress={onOpenDatePicker}
        />

        <Text style={styles.text}>{Strings.DISPATCH_BOX_OR_WEIGHT_TXT}</Text>
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.gap8]}
        >
          <TextInputWithIcon placeholder={'Total Box'} icon={<SVGS.Box />} />
          <Text style={styles.or}>OR</Text>
          <TextInputWithIcon
            placeholder={'Total Weight'}
            icon={<SVGS.WeightInKg />}
            style={[globalStyles.flex1]}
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
    color: colors['lightTheme'].black,
  },
});
