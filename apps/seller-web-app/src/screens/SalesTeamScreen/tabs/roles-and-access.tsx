import React from 'react';
import { useRolesAndAccess } from '../hooks/useRolesAndAccessTab';
import { CustomHeader } from '@zonofi/seller-design-system';
import { SalesManData } from '../hooks/useSalesManagementTabs';
import { GetString } from '@zonofi/ui-components';
interface RolesAndAccessProps {
  salesManData?: SalesManData;
}
export const RolesAndAccess = (props: RolesAndAccessProps) => {
  const { salesManData } = props;
  const { getFirstColumnData, getSecondColumnData } = useRolesAndAccess({
    salesManData,
  });
  return (
    <div className="role-access">
      <div>
        <CustomHeader
          left={['heading']}
          customHeight={50}
          right={[]}
          heading={{ text: 'Functional Access', fontSize: 16 }}
          subHeading={{
            text: `42 Full Access | ${
              getFirstColumnData().readAccess + getSecondColumnData().readAccess
            } Read Access | ${
              getFirstColumnData().writeAccess +
              getSecondColumnData().writeAccess
            } Write Access`,
            fontSize: 14,
          }}
        />
      </div>
      <div className="role-access-wrapper">
        <div className="role-access-divider">
          {getFirstColumnData().data.map((item) => (
            <span style={{ paddingTop: '12px' }}>
              <GetString text={item?.role} fontSize="16px" />
              <GetString
                text={`Grant permission for ${item?.role}`}
                fontSize="14px"
                fontColor="#808285"
              />
            </span>
          ))}
        </div>
        <div className="role-access-divider">
          {getSecondColumnData().data.map((item) => (
            <span style={{ paddingTop: '12px' }}>
              <GetString text={item?.role} fontSize="16px" />
              <GetString
                text={`Grant permission for ${item?.role}`}
                fontSize="14px"
                fontColor="#808285"
              />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
