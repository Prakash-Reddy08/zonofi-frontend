import { Avatar, Strings } from '@zonofi/zono-app';
import { camelCase, startCase } from 'lodash';

// Utility function to create contact detail objects
export const createCustomerMemberList = (
  data: any[],
  titleProp: string | number,
  descProp: string | number,
  subDescProp: string | number,
  onPressHandler: (arg0: any, type: string) => any,
  type: string,
  extraRole?: string
) => {
  return data?.map((item) => {
    let subDescText = !!item[subDescProp]
      ? startCase(camelCase(item[subDescProp]))
      : type === 'teamMember'
      ? 'Member'
      : 'Customer';
    if (extraRole) {
      subDescText = `${subDescText} ${Strings.DOT_SEPERATOR_M} ${startCase(
        camelCase(item[extraRole])
      )}`;
    }

    return {
      leftIcon: (
        <Avatar
          size={42}
          title={item[titleProp]}
          styles={{ marginHorizontal: 0 }}
        />
      ),
      descText: item[descProp] || 'NA',
      subDescText: subDescText,
      onPress: () => onPressHandler(item, type),
      showRightIcon: true,
    };
  });
};
