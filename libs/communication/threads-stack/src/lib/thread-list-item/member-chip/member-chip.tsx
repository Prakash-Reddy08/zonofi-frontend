import React from 'react';
import './member-chip.scss';
import { MemberType } from './interface';

interface MemberChipProps {
  memberType?: MemberType;
}

const memberTypeMap = {
  guest: { className: 'guest', label: 'Guest' },
  'team-member': { className: 'team-member', label: 'Field Team' },
  customer: { className: 'customer', label: 'Customer' },
  cfa: { className: 'cfa', label: 'CFA' },
} as const;

export const MemberChip: React.FC<MemberChipProps> = ({ memberType }) => {
  const member = memberType ? memberTypeMap[memberType] : undefined;

  if (!member) return null;

  return (
    <div className={`member-chip ${member.className}`}>{member.label}</div>
  );
};
