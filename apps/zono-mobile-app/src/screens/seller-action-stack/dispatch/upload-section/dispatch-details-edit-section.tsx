import { StyleSheet, View } from 'react-native';
import { Container } from './container';
import {
  AnimatedDatePicker,
  AnimatedTextInput,
  colors,
  globalStyles,
  Strings,
  SVGS,
  Text,
} from '@zonofi/zono-app';
import React from 'react';
import moment from 'moment';

interface Props {}
export const DispatchDetailsEditSection: React.FC<Props> = () => {
  const [isOpenDateModal, setIsOpenDateModal] = React.useState(false);
  const [date, setDate] = React.useState<Date | undefined>();
  return (
    <View style={[globalStyles.gap12]}>
      <Text style={styles.headerText}>{Strings.DISPATCH_DETAILS}</Text>
      <Container>
        <AnimatedTextInput label="AWB / LR / Docket Number*" />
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
          <AnimatedTextInput
            label={'Total Box'}
            leftIcon={<SVGS.Box />}
            isLeftIcon={true}
            containerStyle={[globalStyles.flex1]}
          />
          <Text style={styles.or}>OR</Text>
          <AnimatedTextInput
            label={'Total Weight'}
            leftIcon={<SVGS.WeightInKg />}
            isLeftIcon={true}
            containerStyle={[globalStyles.flex1]}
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
