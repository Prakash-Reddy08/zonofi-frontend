import i18n from 'i18next';

let ERROR_MESSAGES: Record<string, string> = {};

i18n.on('initialized', () => {
  ERROR_MESSAGES = {
    REQUIRED: i18n.t('errors:ERR_MSG_REQUIRED'),
    DIGITS_ONLY: i18n.t('errors:ERR_MSG_DIGITS_ONLY'),
    ALPHA_NUMERIC: i18n.t('errors:ERR_MSG_ALPHA_NUMERIC'),
    TEXT_INPUT: i18n.t('errors:ERR_MSG_TEXT_INPUT'),
    MOBILE: i18n.t('errors:ERR_MSG_MOBILE'),
    EMAIL: i18n.t('errors:ERR_MSG_EMAIL'),
    EMAIL_OR_MOBILE: i18n.t('errors:ERR_MSG_EMAIL_OR_MOBILE'),
    NAME: i18n.t('errors:ERR_MSG_NAME'),
    MIN_NAME_LENGTH: i18n.t('errors:ERR_MSG_MIN_NAME_LENGTH'),
    AMOUNT: i18n.t('errors:ERR_MSG_AMOUNT'),
    DATE: i18n.t('errors:ERR_MSG_DATE'),
    GSTIN: i18n.t('errors:ERR_MSG_GSTIN'),
    PAN: i18n.t('errors:ERR_MSG_PAN'),
    AADHAR: i18n.t('errors:ERR_MSG_AADHAR'),
    PINCODE: i18n.t('errors:ERR_MSG_PINCODE'),
    BANK_ACCOUNT: i18n.t('errors:ERR_MSG_BANK_ACCOUNT'),
    IFSC: i18n.t('errors:ERR_MSG_IFSC'),
    CHEQUE: i18n.t('errors:ERR_MSG_CHEQUE'),
    VEHICLE: i18n.t('errors:ERR_MSG_VEHICLE'),
  };
});

export { ERROR_MESSAGES };
