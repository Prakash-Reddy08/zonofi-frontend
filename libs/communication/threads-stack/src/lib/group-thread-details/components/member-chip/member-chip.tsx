import React from 'react';
import './member-chip.scss';
import { UserType } from '../../hooks';

interface MemberChipProps {
  memberType?: UserType;
}

const memberTypeMap = {
  guest: { className: 'guest', label: 'Guest' },
  member: { className: 'member', label: 'Member' },
  customer: { className: 'customer', label: 'Customer' },
  cfa: { className: 'cfa', label: 'CFA' },
  sales: { className: 'sales', label: 'Sales' },
  contact: { className: 'contact', label: 'Contact' },
} as const;

export const MemberChip: React.FC<MemberChipProps> = ({ memberType }) => {
  const member = memberType ? memberTypeMap[memberType] : undefined;

  if (!member) return null;

  return (
    <div className={`member-chip ${member.className} primary-font-regular`}>
      {member.label}
    </div>
  );
};
