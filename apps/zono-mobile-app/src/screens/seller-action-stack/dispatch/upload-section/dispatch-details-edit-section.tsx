import {
  AnimatedDatePicker,
  colors,
  globalStyles,
  Strings,
  SVGS,
  Text,
} from '@zonofi/zono-app';
import moment from 'moment';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Container } from './container';
import { TextInputWithIcon } from './text-input-with-icon';

interface Props {}
export const DispatchDetailsEditSection: React.FC<Props> = () => {
  const [isOpenDateModal, setIsOpenDateModal] = React.useState(false);
  const [date, setDate] = React.useState<Date | undefined>();
  return (
    <View style={[globalStyles.gap12]}>
      <Text style={styles.headerText}>{Strings.DISPATCH_DETAILS}</Text>
      <Container>
        <TextInputWithIcon
          label="AWB / LR / Docket Number*"
          placeholder="Enter AWB / LR / Docket Number"
        />
        <AnimatedDatePicker
          title="Select the Dispatch Date*"
          dateValue={date ? moment(date.toString()).format('DD/MM/YYYY') : ''}
          onDatePress={() => {
            setIsOpenDateModal(true);
          }}
          onConfirmSingle={({ date }) => {
            setDate(date);
            setIsOpenDateModal(false);
          }}
          onDismissSingle={() => {
            setIsOpenDateModal(false);
          }}
          date={date}
          visible={isOpenDateModal}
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
