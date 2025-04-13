import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { SUPER_ADMIN_ROUTES, USERS_LIST } from '@zonofi/shared';
import {
  RolesScreen,
  SupportUsers as SupportUserScreen,
  SupportUserManageAccessScreen,
} from '../screens';
import { PrincipalUserScreen } from '../screens/principal-users-stack';
import { MappingReportScreen } from '../screens/mappingl-report-stack/mapping-report-screen';
import { WabaUserScreen } from '../screens';
import { WabaUsersTemplateScreen } from '../screens/waba-users-stack/waba-users-template-screen';
import { WabaUsersTemplateScreenSuper } from '../screens/waba-users-stack/waba-users-template-super-screen';

export const AppNavigator = () => {
  return (
    <Routes>
      <Route path={SUPER_ADMIN_ROUTES.ROLES_LIST} element={<RolesScreen />} />
      <Route path={USERS_LIST.USERS} element={<SupportUserScreen />} />
      <Route
        path={USERS_LIST.MANAGE_ACCESS}
        element={<SupportUserManageAccessScreen />}
      />
      <Route
        path={USERS_LIST.PRINCIPAL_USERS}
        element={<PrincipalUserScreen />}
      />
      <Route
        path={USERS_LIST.MAPPING_REPORT}
        element={<MappingReportScreen />}
      />
      <Route path={USERS_LIST.WABA_USERS} element={<WabaUserScreen />}></Route>
      <Route
        path={USERS_LIST.WABA_USERS_TEMPLATES}
        element={<WabaUsersTemplateScreen />}
      />
      <Route
        path={USERS_LIST.WABA_USERS_MASTER_TEMPLATES}
        element={<WabaUsersTemplateScreen />}
      />
      <Route
        path={USERS_LIST.WABA_USERS_TEMPLATE_MANAGER}
        element={<WabaUsersTemplateScreenSuper />}
      />
    </Routes>
  );
};
