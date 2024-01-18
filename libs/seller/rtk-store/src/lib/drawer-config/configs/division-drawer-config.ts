import { DrawerConfigValues, DivisionDrawerKey } from '@zonofi/shared';

export const DivisionDrawerConfig: Record<
  DivisionDrawerKey,
  DrawerConfigValues
> = {
  details: {
    tabName: '',
    sections: [
      {
        sectionName: '',
        blocks: [
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'name',
                label: 'Division Name',
                required: true,
              },
            ],
          },
          {
            inputs: [
              {
                inputType: 'textInput',
                name: 'code',
                label: 'Code',
                required: true,
              },
              {
                inputType: 'checkboxDropdownInput',
                name: 'headDivision',
                label: 'Head Division',
                required: true,
              },
            ],
          },
        ],
      },
    ],
  },
};
