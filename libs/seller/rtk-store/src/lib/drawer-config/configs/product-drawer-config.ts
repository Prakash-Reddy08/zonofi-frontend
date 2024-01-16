import { DrawerConfigValues, ProductDrawerKey } from '@zonofi/shared';

export const ProductDrawerConfig: Record<ProductDrawerKey, DrawerConfigValues> =
  {
    details: {
      tabName: 'Details',
      sections: [
        {
          sectionName: 'Product Details',
          blocks: [
            {
              width: 'half',
              inputs: [
                {
                  inputType: 'textInput',
                  name: '',
                  label: '',
                  required: false,
                },
                {
                  inputType: 'textInput',
                  name: '',
                  label: '',
                  required: false,
                },
              ],
            },
            {
              width: 'half',
              inputs: [
                {
                  inputType: 'textInput',
                  name: '',
                  label: '',
                  required: false,
                },
                {
                  inputType: 'textInput',
                  name: '',
                  label: '',
                  required: false,
                },
              ],
            },
          ],
        },
        {
          sectionName: 'Pricing & Tax',
          blocks: [
            {
              width: 'full',
              inputs: [
                {
                  inputType: 'textInput',
                  name: '',
                  label: '',
                  required: false,
                },
                {
                  inputType: 'textInput',
                  name: '',
                  label: '',
                  required: false,
                },
              ],
            },
            {
              width: 'full',
              inputs: [
                {
                  inputType: 'textInput',
                  name: '',
                  label: '',
                  required: false,
                },
                {
                  inputType: 'textInput',
                  name: '',
                  label: '',
                  required: false,
                },
              ],
            },
          ],
        },
        {
          sectionName: 'Base Unit & Pack Size',
          blocks: [
            {
              width: 'full',
              inputs: [
                {
                  inputType: 'textInput',
                  name: '',
                  label: '',
                  required: false,
                },
                {
                  inputType: 'textInput',
                  name: '',
                  label: '',
                  required: false,
                },
              ],
            },
            {
              width: 'full',
              inputs: [
                {
                  inputType: 'textInput',
                  name: '',
                  label: '',
                  required: false,
                },
                {
                  inputType: 'textInput',
                  name: '',
                  label: '',
                  required: false,
                },
              ],
            },
          ],
        },
      ],
    },
    other: {
      tabName: 'Other Info',
      sections: [
        {
          sectionName: 'section 1',
          blocks: [
            {
              width: 'full',
              inputs: [
                {
                  inputType: 'textInput',
                  name: '',
                  label: '',
                  required: false,
                },
                {
                  inputType: 'textInput',
                  name: '',
                  label: '',
                  required: false,
                },
              ],
            },
            {
              width: 'full',
              inputs: [
                {
                  inputType: 'textInput',
                  name: '',
                  label: '',
                  required: false,
                },
                {
                  inputType: 'textInput',
                  name: '',
                  label: '',
                  required: false,
                },
              ],
            },
          ],
        },
        {
          sectionName: 'section 2',
          blocks: [
            {
              width: 'full',
              inputs: [
                {
                  inputType: 'textInput',
                  name: '',
                  label: '',
                  required: false,
                },
                {
                  inputType: 'textInput',
                  name: '',
                  label: '',
                  required: false,
                },
              ],
            },
            {
              width: 'full',
              inputs: [
                {
                  inputType: 'textInput',
                  name: '',
                  label: '',
                  required: false,
                },
                {
                  inputType: 'textInput',
                  name: '',
                  label: '',
                  required: false,
                },
              ],
            },
          ],
        },
      ],
    },
  };
