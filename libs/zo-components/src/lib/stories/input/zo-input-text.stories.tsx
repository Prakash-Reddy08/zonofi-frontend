import { ZoInputText } from '../../input';

export default {
  title: 'zo-input-text',
  component: ZoInputText,
};

const Template = (args) => <ZoInputText {...args} />;

export const Primary = Template.bind({});
Primary.args = {
  label: '',
  value: '',
  startAdornment: '',
  name: '',
  endAdornment: '',
  placeholder: '',
  onBlur: '',
  required: false,
  editable: false,
  showIcon: false,
  disabled: false,
  focusInput: false,
  isSelect: false,
  helperText: '',
  error: false,
  defaultValue: '',
  varient: 'outlined',
  helperTextProps: '',
  children: '',
  textDirection: '',
  textFeildStyleProps: '',
  inputFieldProps: '',
  key: '',
  ref: '',
  onKeyDown: '',
  onFocus: '',
  borderColor: '',
  inputLabelProps: '',
  title: '',
};
