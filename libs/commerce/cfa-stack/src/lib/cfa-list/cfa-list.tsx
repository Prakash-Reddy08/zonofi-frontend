import { SVGS } from '@zonofi/commerce-design-system';
import { titleTruncate } from '@zonofi/common';
import {
  Location,
  UpdateProps,
  ColumnConfig,
  ColumnKey,
  useCreateCfaMutation,
  useAppSelector,
  getWorkspaceId,
  CfaUpdateRequest,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  SHARED_SVGS,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';
import React, { useContext } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Hoverable } from 'react-native-web-hover';
import Popup from 'reactjs-popup';
import './cfa-list.scss';

export interface CfaListProps {
  onOpenDrawer: (obj: UpdateProps) => void;
  data: Location[];
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  onClickEdit?: (id: string) => any;
  columnConfig: Record<ColumnKey, ColumnConfig>;
}

export const CfaList: React.FC<CfaListProps> = ({
  onOpenDrawer,
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  onClickEdit,
  columnConfig,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [makeCFADefault, makeCFADefaultResponse] = useCreateCfaMutation();
  const workspaceId = useAppSelector(getWorkspaceId);

  const CfaEditAction: React.FC<{ data: Location }> = ({ data }) => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-end',
        cursor: 'pointer',
      }}
    >
      <Popup
        trigger={
          <View>
            <Icon
              type={'feather'}
              name={'more-vertical'}
              color={colors.manatee.color}
              size={25}
            />
          </View>
        }
        on={['click']}
        position={['bottom right', 'top right']}
        closeOnDocumentClick
        arrowStyle={{ color: theme.tag }}
      >
        <View
          style={{
            shadowColor: colors.black.color,
            shadowOpacity: 0.29,
            shadowRadius: 12,
            shadowOffset: { height: 4, width: 0 },
            backgroundColor: colors.white.color,
            borderWidth: 1,
            borderColor: '#C9CCD680',
            borderRadius: 4,
            paddingVertical: 6,
            minWidth: 100,
          }}
        >
          <Hoverable>
            {({ hovered }) => (
              <TouchableOpacity
                style={{
                  backgroundColor: hovered ? '#4481B41F' : 'white',
                  paddingLeft: 8,
                  paddingVertical: 6,
                  paddingRight: 12,
                }}
                onPress={() => onClickEdit && onClickEdit(data?.id)}
              >
                <Text
                  style={[
                    {
                      fontSize: 16,
                      color: theme.text.primary,
                      ...theme.fontConfig.regular,
                    },
                  ]}
                >
                  Edit
                </Text>
              </TouchableOpacity>
            )}
          </Hoverable>
          <Hoverable>
            {({ hovered }) => (
              <TouchableOpacity
                style={{
                  backgroundColor: hovered ? '#4481B41F' : 'white',
                  paddingLeft: 8,
                  paddingVertical: 6,
                  paddingRight: 12,
                }}
                onPress={() => {
                  const updatedCfa: CfaUpdateRequest = {
                    id: data?.id,
                    supplierName: data?.supplierName,
                    fulfillmentLocationCode: data?.fulfillmentLocationCode,
                    fulfillmentAddress: data?.fulfillmentAddress,
                    GSTNumber: data?.GSTNumber,
                    businessPan: data?.PAN,
                    isDefault: data?.isDefault ? false : true,
                    postalCode: data?.postalCode,
                    stateCode: data?.state,
                    country: 'IN',
                    workspaceId: workspaceId,
                    cityName: data?.city,
                    phone: data?.phone,
                  };
                  makeCFADefault({
                    workspaceId: workspaceId,
                    body: updatedCfa,
                  });
                }}
              >
                <Text
                  style={[
                    {
                      fontSize: 16,
                      color: theme.text.primary,
                      ...theme.fontConfig.regular,
                    },
                  ]}
                >
                  {data?.isDefault ? 'Remove as default' : 'Make as default'}
                </Text>
              </TouchableOpacity>
            )}
          </Hoverable>
        </View>
      </Popup>
    </div>
  );

  const getRowCellDataMap = (locations: Location[]) => {
    return locations?.map((data: Location) => ({
      // cfaName: {
      //   companyName: data.supplierName,
      //   customStatus: data?.isDefault ? 'default' : undefined,
      //   isHyperLink: true,
      //   onClick: () => {
      //     onOpenDrawer({
      //       id: data.id,
      //       cfaCode: data.fulfillmentLocationCode,
      //     });
      //   },
      // },
      cfaName: (
        <div
          id="generic-table-cell-text"
          className="cfaName-container"
          onClick={() =>
            onOpenDrawer({
              id: data.id,
              cfaCode: data.fulfillmentLocationCode,
            })
          }
        >
          <ZoAvatar
            title={data.supplierName}
            shape="round"
            variant={AvatarSizeVariants.LARGE}
          />
          <div className="cfaName-text-wrapper">
            <span
              className="cfaName-container-name"
              style={{ ...theme.fontConfig.regular }}
            >
              {data.supplierName}
            </span>

            {data?.isDefault && (
              <span
                className="cfaName-default-badge"
                style={{ ...theme.fontConfig.regular }}
              >
                Default
              </span>
            )}
          </div>
        </div>
      ),
      gst: data?.GSTNumber ? data.GSTNumber : '-',
      mobile: data.phone ? `+${data?.phone}` : '-',
      cfaCode: data?.fulfillmentLocationCode ?? '-',
      city: data?.cityName ?? '-',
      state: data.stateName,
      pincode: data?.postalCode ?? '-',
      divisions: data?.numberOfDivisions ?? '-',
      customers: data?.numberOfCustomers ?? '-',
      options: <CfaEditAction data={data} />,
    }));
  };

  const columnss = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon
  );

  return (
    <AllInclusiveTable
      columns={columnss}
      data={getRowCellDataMap(data)}
      wrapperClassName={'fixActionColumn cfaList-data-table'}
    />
  );
};

export default CfaList;
