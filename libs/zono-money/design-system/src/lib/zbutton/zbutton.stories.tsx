import { Story, Meta } from '@storybook/react';
import { ButtonVariants, ZButton, ZButtonProps } from './zbutton';

export default {
  component: ZButton,
  title: 'ZButton',
} as Meta;

const Template: Story<ZButtonProps> = (args) => <ZButton {...args} />;

export const Primary = Template.bind({});
Primary.args = {
  text: 'Continue',
  variant: ButtonVariants.color_filled_action,
};
