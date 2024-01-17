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
            width: 'full',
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
            width: 'full',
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
            width: 'full',
            inputs: [
              {
                inputType: 'textInput',
                name: 'email',
                label: 'Email ID',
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
            width: 'full',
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
            width: 'half',
            inputs: [
              {
                inputType: 'textInput',
                name: 'pin',
                label: 'Pin Code',
                required: false,
              },
              {
                inputType: 'textInput',
                name: 'state',
                label: 'State',
                required: false,
              },
            ],
          },
          {
            width: 'full',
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
            width: 'half',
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
            width: 'half',
            inputs: [
              {
                inputType: 'textInput',
                name: 'dlNumber',
                label: 'DL Number',
                required: false,
              },
              {
                inputType: 'textInput',
                name: 'dlExpiry',
                label: 'DL Expiry Date',
                required: false,
              },
            ],
          },
          {
            width: 'full',
            inputs: [
              {
                inputType: 'textInput',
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
