import React from 'react';
import { useRolesAndAccess } from '../hooks/useRolesAndAccessTab';
import { CustomHeader } from '@zonofi/seller-design-system';
import { AllInclusiveTable, TableSkeleton } from '@zonofi/shared';
import { SalesManData } from '../hooks/useSalesManagementTabs';
interface RolesAndAccessProps {
  salesManData?: SalesManData;
}
export const RolesAndAccess = (props: RolesAndAccessProps) => {
  const { salesManData } = props;
  const { columns, getColumnData } = useRolesAndAccess({ salesManData });
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        overflow: 'hidden',
      }}
    >
      <div style={{ padding: '0px 16px' }}>
        <CustomHeader
          left={['heading']}
          customHeight={50}
          right={[]}
          heading={{ text: 'Functional Access', fontSize: 16 }}
          subHeading={{
            text: '42 Full Access | 42 Read Access | 37 Write Access',
            fontSize: 14,
          }}
        />
      </div>
      <div style={{ flex: 1, overflow: 'hidden' }}>
        {false ? (
          <div style={{ height: '100vh', display: 'flex' }}>
            <TableSkeleton columnCount={5} />
          </div>
        ) : (
          <AllInclusiveTable
            customStyles={{
              borderTop: '1px solid #EEEFF2',
              borderBottom: '1px solid #EEEFF2',
            }}
            columns={columns}
            data={getColumnData() || []}
            wrapperClassName={'fixActionColumn'}
          />
        )}
      </div>
    </div>
  );
};
