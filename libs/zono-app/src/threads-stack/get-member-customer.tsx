import { Avatar } from '@zonofi/zono-app';

// Utility function to create contact detail objects
export const createContactDetailObj = (
  data: any[],
  titleProp: string | number,
  descProp: string | number,
  subDescProp: string | number,
  onPressHandler: (arg0: any, type: string) => any,
  type: string
) => {
  return data?.map((item) => ({
    leftIcon: (
      <Avatar
        size={42}
        title={item[titleProp]}
        styles={{ marginHorizontal: 0 }}
      />
    ),
    descText: item[descProp] || 'NA',
    subDescText: !!item[subDescProp]
      ? item[subDescProp]
      : type === 'teamMember'
      ? 'MEMBER'
      : 'CUSTOMER',
    onPress: () => onPressHandler(item, type),
    showRightIcon: true,
  }));
};
