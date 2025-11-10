import React, { useMemo } from 'react';
import './member-chip.scss';

interface MemberChipProps {
  memberType: string;
}

export const MemberChip: React.FC<MemberChipProps> = ({ memberType }) => {
  const getMemberType = useMemo(() => {
    switch (memberType) {
      case 'guest':
        return {
          className: 'guest',
          member: 'Guest',
        };
      case 'team-member':
        return {
          className: 'team-member',
          member: 'Field Team',
        };
      case 'customer':
        return {
          className: 'customer',
          member: 'Customer',
        };
      default:
        return {
          className: 'no-type',
          member: '',
        };
    }
  }, [memberType]);
  return (
    <div className={`member-chip ${getMemberType.className}`}>
      {getMemberType.member}
    </div>
  );
};
