import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import './roles-list-left-header.scss';

type Props = {};

const RolesListLeftHeader = (props: Props) => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className='role_list_left_header zono-font-bold'>
      Roles
    </div>
  );
};

export default RolesListLeftHeader;
