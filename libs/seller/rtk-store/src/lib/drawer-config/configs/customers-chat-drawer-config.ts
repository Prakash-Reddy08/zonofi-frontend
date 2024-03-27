import { CustomerDrawerKey, DrawerConfigValues } from '@zonofi/shared';

export const CustomersDrawerConfig: Record<
  CustomerDrawerKey,
  DrawerConfigValues
> = {
  details: {
    tabName: 'Customer Info',
    sections: [
      {
        sectionName: 'Customer Details',
        blocks: [
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'fullName',
                label: 'Full Name',
                required: true,
                placeholder: 'Enter Name',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'mobile',
                label: 'Mobile Number',
                required: true,
                placeholder: '9999999999',
                prefixType: 'mobile',
                inputValueType: 'mobileNumber',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'email',
                label: 'Email ID',
                required: true,
                placeholder: 'Enter Email Id',
                inputValueType: 'email',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'firmName',
                label: 'Firm Name',
                required: true,
                placeholder: 'Enter firm Name',
              },
            ],
          },
        ],
      },
      {
        sectionName: 'Firm Address',
        blocks: [],
      },
    ],
  },
  address: {
    tabName: 'Address Details',
    sections: [
      {
        sectionName: 'Physical Address',
        blocks: [
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'address1',
                label: 'Address 1',
                required: true,
                placeholder: 'Enter Address',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'address2',
                label: 'Address 2',
                required: false,
                placeholder: 'Enter Address',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'pin',
                label: 'Pin Code',
                required: true,
                inputValueType: 'postalCode',
              },
              {
                inputType: 'textInput',
                name: 'city',
                label: 'City',
                required: true,
                placeholder: 'Enter City Name',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'dropdownInput',
                name: 'state',
                label: 'State',
                required: true,
                placeholder: 'Select',
              },
              {
                inputType: 'textInput',
                name: 'country',
                label: 'Country',
                required: true,
                placeholder: 'Select',
              },
            ],
          },
        ],
      },
      {
        sectionName: 'Shipping Address',
        blocks: [
          {
            customBlock: 'addressCheckBox',
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'shippingAddress1',
                label: 'Address 1',
                required: false,
                placeholder: 'Enter Address',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'shippingAddress2',
                label: 'Address 2',
                required: false,
                placeholder: 'Enter Address',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'shippingPin',
                label: 'Pin Code',
                required: false,
                inputValueType: 'postalCode',
              },
              {
                inputType: 'textInput',
                name: 'shippingCity',
                label: 'City',
                required: false,
                placeholder: 'Enter City Name',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'dropdownInput',
                name: 'shippingState',
                label: 'State',
                required: false,
                placeholder: 'Select',
              },
              {
                inputType: 'textInput',
                name: 'shippingCountry',
                label: 'Country',
                required: false,
                placeholder: 'Select',
              },
            ],
          },
        ],
      },
    ],
  },
  link: {
    tabName: 'CFA/Division',
    sections: [
      {
        sectionName: '',
        sectionId: 'cfaDivisionLink',
        isCustomSection: true,
      },
    ],
  },
};
