import React, { createContext, ReactNode } from 'react';
import { rbacConfig } from '../rbac';
import { LinkingConfig, RBACConfig, RBACRoles } from '../types';

export interface RBACContextInterface {
  user: User;
  getRBACConfig?: () => RBACConfig;
  storeUser?: (user: User) => void;
}

export const RbacContext = createContext<RBACContextInterface | undefined>(
  undefined
);

interface ProviderProps {
  children: ReactNode;
}

interface User {
  name: string;
  mobile: string;
  role: RBACRoles;
}

export const RbacContextProvider = (props: ProviderProps): JSX.Element => {
  const { children } = props;

  const [user, setUser] = React.useState<User>({
    name: '',
    mobile: '',
    role: RBACRoles.ALL,
  });

  /**
   * @description Function to store user details in setState.
   * @param response No response.
   * @returns {void}
   */
  const storeUser = (user: User) => {
    if (user.mobile === '09111122330001') {
      setUser({
        ...user,
        role: RBACRoles.ROLE1,
      });
    } else {
      setUser({
        ...user,
        role: RBACRoles.ROLE2,
      });
    }
  };

  // const getLinking = (linking: LinkingConfig) => {
  //   if (user.role) {
  //     switch (user.role) {
  //       case RBACRoles.ROLE1:
  //         const moduleNames = rbacConfig.roles.role1.module.map(
  //           (val) => val.name
  //         );
  //         const appScreensObject = linking.config.screens.App.screens;
  //         const appScreens = Object.keys(appScreensObject);
  //         // appScreens.every((val) => {

  //         // })

  //         let link = {};

  //         moduleNames.forEach((val1) => {
  //           appScreens.forEach((val2) => {
  //             if (val1 === val2) {
  //               if (appScreensObject[val1]) {
  //                 link = { ...link, val1: appScreensObject[val1] };
  //               }
  //             }
  //           });
  //         });
  //         console.log(link, 'LINKKER');
  //         break;

  //       default:
  //         break;
  //     }
  //   }
  // };

  return (
    <RbacContext.Provider value={{ user, storeUser }}>
      {children}
    </RbacContext.Provider>
  );
};
