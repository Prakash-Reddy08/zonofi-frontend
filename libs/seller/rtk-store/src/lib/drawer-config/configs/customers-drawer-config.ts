import { CustomerDrawerKey, DrawerConfigValues } from '@zonofi/shared';

export const CustomersDrawerConfig: Record<
  CustomerDrawerKey,
  DrawerConfigValues
> = {
  details: {
    tabName: 'Details',
    sections: [
      {
        sectionName: '',
        blocks: [
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'name',
                label: 'Customer Name',
                required: true,
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'code',
                label: 'Customer Code',
                required: false,
              },
              {
                inputType: 'textInput',
                name: 'mobile',
                label: 'Mobile Number',
                required: false,
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'email',
                label: 'Email ID',
                required: false,
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'dropdownInput',
                name: 'teamMember',
                label: 'Assign to Team Member',
                required: false,
              },
            ],
          },
        ],
      },
      {
        sectionName: 'Address Details',
        blocks: [
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'address',
                label: 'Full Address',
                required: false,
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'pin',
                label: 'Pin Code',
                required: false,
              },
              {
                inputType: 'dropdownInput',
                name: 'state',
                label: 'State',
                required: false,
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'city',
                label: 'City',
                required: false,
              },
            ],
          },
        ],
      },
      {
        sectionName: 'Other Details',
        blocks: [
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'gst',
                label: 'GST Number',
                required: false,
              },
              {
                inputType: 'textInput',
                name: 'cst',
                label: 'CST Number',
                required: false,
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'dlNumber',
                label: 'DL Number',
                required: false,
              },
              {
                inputType: 'datePicker',
                name: 'dlExpiry',
                label: 'DL Expiry Date',
                required: false,
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'dropdownInput',
                name: 'upDownCountry',
                label: 'Up/Down Country',
                required: false,
              },
            ],
          },
        ],
      },
    ],
  },
};
