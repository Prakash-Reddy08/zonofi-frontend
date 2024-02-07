import { CustomerDrawerKey, DrawerConfigValues } from '@zonofi/shared';

export const CustomersDrawerConfig: Record<
  CustomerDrawerKey,
  DrawerConfigValues
> = {
  details: {
    tabName: 'Customer Details',
    sections: [
      {
        sectionName: 'Customer Details',
        blocks: [
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'firmName',
                label: 'Firm Name',
                required: true,
                placeholder: 'Enter Firm Name',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'name',
                label: 'Customer Name',
                required: true,
                placeholder: 'Enter Customer Name',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'code',
                label: 'Customer Code',
                required: true,
                placeholder: 'Ex: DR394883F',
              },
              {
                inputType: 'textInput',
                name: 'mobile',
                label: 'Mobile Number',
                required: true,
                placeholder: '9999999999',
                prefixType: 'mobile',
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
              },
            ],
          },
        ],
      },
      {
        sectionName: 'Linking',
        blocks: [
          {
            inputs: [
              {
                inputType: 'dropdownInput',
                name: 'cfa',
                label: 'CFA',
                required: true,
                placeholder: 'Select',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'dropdownInput',
                name: 'headDivisions',
                label: 'Sales Organisation / Head Division',
                required: true,
                placeholder: 'Select',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'dropdownInput',
                name: 'divisions',
                label: 'Divisions',
                required: true,
                placeholder: 'Select',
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
                placeholder: 'Select',
              },
            ],
          },
        ],
      },
      {
        sectionName: 'Licence Details',
        blocks: [
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'gst',
                label: 'GST Number',
                required: true,
                placeholder: 'Enter GST Number',
              },
              {
                inputType: 'textInput',
                name: 'cst',
                label: 'CST Number',
                required: false,
                placeholder: 'Enter CST Number',
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'dlNumber',
                label: 'DL Number',
                required: true,
                placeholder: 'Enter DL Number',
              },
              {
                inputType: 'datePicker',
                name: 'dlExpiry',
                label: 'DL Expiry Date',
                required: true,
                placeholder: 'DD/MM/YYYY',
              },
            ],
          },
          // {
          //   inputs: [
          //     {
          //       inputType: 'dropdownInput',
          //       name: 'upDownCountry',
          //       label: 'Up/Down Country (Optional)',
          //       required: false,
          //       placeholder: 'Select',
          //     },
          //   ],
          // },
        ],
      },
      {
        sectionName: 'Credit Settings (Optional)',
        blocks: [
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'creditLimit',
                label: 'Gross Credit Limit',
                required: false,
                placeholder: 'Enter Limit',
              },
              {
                inputType: 'textInput',
                name: 'creditLimitPeriod',
                label: 'Credit Limit Period',
                required: false,
                placeholder: '',
              },
            ],
          },
        ],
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
                inputType: 'dropdownInput',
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
                inputType: 'dropdownInput',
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
};
