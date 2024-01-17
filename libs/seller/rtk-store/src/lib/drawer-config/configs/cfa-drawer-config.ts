import { CFADrawerKey, DrawerConfigValues } from '@zonofi/shared';

export const CFADrawerConfig: Record<CFADrawerKey, DrawerConfigValues> = {
  details: {
    tabName: 'Details',
    sections: [
      {
        sectionName: 'CFA Details',
        blocks: [
          {
            width: 'full',
            inputs: [
              {
                inputType: 'textInput',
                label: 'Location Name',
                name: 'name',
                required: true,
              },
            ],
          },
          {
            width: 'full',
            inputs: [
              {
                inputType: 'textInput',
                label: 'CFA Code',
                name: 'code',
                required: true,
              },
            ],
          },
          {
            width: 'full',
            inputs: [
              {
                inputType: 'textInput',
                label: 'Phone Number',
                name: 'phone',
                required: true,
              },
            ],
          },
          {
            width: 'full',
            inputs: [
              {
                inputType: 'textInput',
                label: 'Email',
                name: 'email',
                required: true,
              },
            ],
          },
          {
            width: 'full',
            inputs: [
              {
                inputType: 'textInput',
                label: 'Address',
                name: 'address',
                required: true,
              },
            ],
          },
          {
            width: 'full',
            inputs: [
              {
                inputType: 'textInput',
                label: 'Pin Code',
                name: 'pin',
                required: true,
              },
              {
                inputType: 'textInput',
                label: 'City',
                name: 'city',
                required: true,
              },
            ],
          },
          {
            width: 'full',
            inputs: [
              {
                inputType: 'textInput',
                label: 'State',
                name: 'state',
                required: true,
              },
              {
                inputType: 'textInput',
                label: 'Country',
                name: 'country',
                required: true,
              },
            ],
          },
        ],
      },
      {
        sectionName: 'Division & Customers',
        blocks: [
          {
            width: 'full',
            inputs: [
              {
                inputType: 'textInput',
                name: 'divisions',
                label: 'No. Of Divisions',
                required: true,
              },
              {
                inputType: 'textInput',
                name: 'customers',
                label: 'No. Of Customers',
                required: true,
              },
            ],
          },
        ],
      },
    ],
  },
  customers: {
    tabName: 'Customers',
    sections: [
      {
        sectionName: '',
        blocks: [],
      },
    ],
  },
};
