import {
  nameValidate,
  valueRequired,
  emailValidate,
  dateValidation,
  chequeNumberValidate,
} from '@zonofi/common';
import {
  colors,
  InputKeyboardType,
  Inputs,
  RecordPaymentInputFormKeys,
  Strings,
  UserCreationInfoFormKeys,
} from '@zonofi/shared';

export const InputFormValuesCheque: Inputs[] = [
  {
    key: RecordPaymentInputFormKeys.CHQNUMBER,
    label: Strings.CHEQUE_NUMBER,
    initialValue: '',
    validationRules: [chequeNumberValidate],
    mask: '999999',
    inputKeyBoardType: InputKeyboardType.PHONE,
    maxLength: 6,
    backgroundColor: colors.charlestonGrey.color,
    cursorHidden: false,
  },
  {
    key: RecordPaymentInputFormKeys.CHQDAY,
    label: Strings.CHEQUE_DATE,
    initialValue: '',
    inputKeyBoardType: InputKeyboardType.PHONE,
    mask: 'DD/MM/YYYY',
    maskType: 'datetime',
    validationRules: [dateValidation],
    backgroundColor: colors.charlestonGrey.color,
    cursorHidden: false,
  },
  {
    key: RecordPaymentInputFormKeys.BANK_BRANCH_NAME,
    label: Strings.BANK_BRANCH_NAME,
    initialValue: '',
    validationRules: [valueRequired],
    backgroundColor: colors.charlestonGrey.color,
    cursorHidden: false,
  },
  {
    key: RecordPaymentInputFormKeys.NOTES,
    label: Strings.NOTE,
    initialValue: '',
    validationRules: [],
    backgroundColor: colors.charlestonGrey.color,
    cursorHidden: false,
  },
];

export const InputFormValuesUPI: Inputs[] = [
  {
    key: RecordPaymentInputFormKeys.BANK_BRANCH_NAME,
    label: Strings.BANK_BRANCH_NAME,
    initialValue: '',
    validationRules: [valueRequired],
    backgroundColor: colors.charlestonGrey.color,
    cursorHidden: false,
  },
  {
    key: RecordPaymentInputFormKeys.NOTES,
    label: Strings.NOTE,
    initialValue: '',
    validationRules: [],
    backgroundColor: colors.charlestonGrey.color,
    cursorHidden: false,
  },
];

export const InputFormValuesNote: Inputs[] = [
  {
    key: RecordPaymentInputFormKeys.NOTES,
    label: Strings.NOTE,
    initialValue: '',
    validationRules: [],
    backgroundColor: colors.charlestonGrey.color,
    cursorHidden: false,
  },
];

export const InputFormValuesUserCreation: Inputs[] = [
  {
    key: UserCreationInfoFormKeys.NAME,
    label: Strings.YOUR_NAME,
    initialValue: '',
    validationRules: [valueRequired, nameValidate],
    cursorHidden: false,
  },
  {
    key: UserCreationInfoFormKeys.EMAIL,
    label: Strings.ENTER_EMAIL,
    initialValue: '',
    validationRules: [emailValidate],
    cursorHidden: false,
    inputKeyBoardType: InputKeyboardType.EMAIL,
  },
];
