import { RBACPermissions } from '../../types';

export const rbacConfig = {
  roles: {
    role1: {
      name: 'role1',
      module: [
        {
          name: 'principal',
          entities: [
            {
              name: 'order',
              path: 'orders',
              permissions: [RBACPermissions.READ, RBACPermissions.WRITE],
            },

            {
              name: 'claim',
              path: 'claims',
              permissions: [RBACPermissions.READ, RBACPermissions.WRITE],
            },
          ],
        },
        {
          name: 'sales',
          entities: [
            {
              name: 'order',
              path: 'orders',
              permissions: [RBACPermissions.READ, RBACPermissions.WRITE],
            },

            {
              name: 'product',
              path: 'products',
              permissions: [RBACPermissions.READ, RBACPermissions.WRITE],
            },
          ],
        },
      ],
    },
    role2: {
      name: 'role2',
      module: [
        {
          name: 'prinicipal',
          entities: [
            {
              name: 'scheme',
              path: 'schemes',
              permissions: [RBACPermissions.READ, RBACPermissions.WRITE],
            },

            {
              name: 'claim',
              path: 'claims',
              permissions: [RBACPermissions.READ, RBACPermissions.WRITE],
            },
          ],
        },
      ],
    },
  },
};
