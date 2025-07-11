// -- RoleEnum.ts --
export enum TeamRole {
  OrderOperator = 'Order Operator',
  OrderManager = 'Order Manager',
  Member = 'Member',
  Admin = 'Admin',
  FinanceManger = 'Finance Manger',
  CatalogueManager = 'Catalogue Manager',
  CRMUser = 'CRM User',
}

export const RoleStyles: Record<TeamRole, React.CSSProperties> = {
  [TeamRole.OrderOperator]: {
    backgroundColor: '#E5F9B3',
  },
  [TeamRole.OrderManager]: {
    backgroundColor: '#CCEFE0',
  },
  [TeamRole.Member]: {
    backgroundColor: '#F7CFC5',
  },
  [TeamRole.Admin]: {
    backgroundColor: '#C2DBFF',
  },
  [TeamRole.FinanceManger]: {
    backgroundColor: '#CEEAF9',
  },
  [TeamRole.CatalogueManager]: {
    backgroundColor: '#E3D0FF',
  },
  [TeamRole.CRMUser]: {
    backgroundColor: '#FFEBC2',
  },
};
