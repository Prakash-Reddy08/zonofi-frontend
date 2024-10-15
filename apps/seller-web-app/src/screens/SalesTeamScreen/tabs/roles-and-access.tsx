import React from 'react';
import { useRolesAndAccess } from '../hooks/useRolesAndAccessTab';
import { CustomHeader } from '@zonofi/seller-design-system';
import { SalesManData } from '../hooks/useSalesManagementTabs';
import { GetString } from '@zonofi/ui-components';
import { SHARED_SVGS } from '@zonofi/shared';
interface RolesAndAccessProps {
  salesManData?: SalesManData;
}
export const RolesAndAccess = (props: RolesAndAccessProps) => {
  const { salesManData } = props;
  const { columnData } = useRolesAndAccess({
    salesManData,
  });
  return (
    <div className="role-access">
      <div>
        <CustomHeader
          left={['heading']}
          customHeight={50}
          right={['search']}
          heading={{ text: 'Functional Access', fontSize: 16 }}
          subHeading={{
            text: `${columnData().data.length} Full Access | ${
              columnData().readAccess
            } Read Access | ${columnData().writeAccess} Write Access`,
            fontSize: 14,
          }}
          search={{
            placeholderText: 'Search Roles And Access',
          }}
        />
      </div>
      <div className="role-access-wrapper">
        {columnData().data.map((item) => {
          const readAccess = item?.slugs?.some((x) => x.slug.includes('read'));
          const writeAccess = item?.slugs?.some((x) =>
            x.slug.includes('write')
          );
          return (
            <div className="role-access-check-box-wrapper">
              <span style={{ paddingTop: '12px' }}>
                <GetString
                  text={item?.role}
                  fontSize="16px"
                  style={{ overflowWrap: 'unset' }}
                />
                <GetString
                  text={`Grant permission for ${item?.role}`}
                  fontSize="14px"
                  fontColor="#808285"
                  style={{ overflowWrap: 'unset' }}
                />
              </span>
              <div
                style={{ display: 'flex', paddingRight: '20px', gap: '12px' }}
              >
                <img
                  alt=""
                  src={
                    readAccess
                      ? SHARED_SVGS.CheckBoxZonoBlue
                      : SHARED_SVGS.ChechBoxGreySVG
                  }
                />
                <GetString text="Read" style={{ overflowWrap: 'unset' }} />

                <img
                  alt=""
                  src={
                    writeAccess
                      ? SHARED_SVGS.CheckBoxZonoBlue
                      : SHARED_SVGS.ChechBoxGreySVG
                  }
                />
                <GetString text="Write" style={{ overflowWrap: 'unset' }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
