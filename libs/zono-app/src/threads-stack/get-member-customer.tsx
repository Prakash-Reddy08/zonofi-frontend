import { IssueRole } from '@zonofi/seller-rtk-store';
import { camelCase, isUndefined, startCase } from 'lodash';
import { Avatar } from '../common';
import { Strings } from '../locales';

// Utility function to create contact detail objects
export const createCustomerMemberList = (
  data: any[],
  titleProp: string | number,
  descProp: string | number,
  subDescProp: string | number,
  onPressHandler: (arg0: any, type: string) => any,
  type: string,
  extraRole?: string,
) => {
  return data?.map((item) => {
    let subDescText = !!item[subDescProp]
      ? startCase(camelCase(item[subDescProp]))
      : type === 'teamMember'
        ? 'Member'
        : 'Customer';
    let subSubDescText: boolean | string = false;
    if (extraRole && !isUndefined(item[extraRole])) {
      if (item[extraRole] === IssueRole.ASSIGNED) {
        subSubDescText = Strings.ASSIGNEE;
      } else if (extraRole !== 'issueRole') {
        subDescText = `${subDescText} ${Strings.DOT_SEPERATOR_M} ${startCase(
          camelCase(item[extraRole]),
        )}`;
      }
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
      subSubDescText,
    };
  });
};
