import {
  Division,
  useGetLoggedInUserType,
  ColumnConfig,
  ColumnKey,
  useCreateOrUpdateDivisionMutation,
  useAppSelector,
  getPrincipalWorkspaceDetails,
  getWorkspace,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  CustomSvg,
  Environment,
  SHARED_SVGS,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { Hoverable } from 'react-native-web-hover';
import { getConfigValue } from '@zonofi/common';
import Popup from 'reactjs-popup';
import Icon from 'react-native-easy-icon';
import { da } from 'date-fns/locale';
import './division-list.scss';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';

/* eslint-disable-next-line */
export interface DivisionListProps {
  data: Division[];
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  sortBy: string;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  onClickEdit?: (id: string) => any;
}

export const DivisionList: React.FC<DivisionListProps> = ({
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  sortBy,
  columnConfig,
  onClickEdit,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon
  );

  const isPharmconnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  const loggedInUserType = useGetLoggedInUserType();

  const [makeDivisionDefault] = useCreateOrUpdateDivisionMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const companyCode = useAppSelector(getWorkspace)?.code;

  const DivisionEditAction: React.FC<{ data: Division }> = ({ data }) => (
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
            {/* <Icon
              type={'feather'}
              name={'more-vertical'}
              color={colors.manatee.color}
              size={25}
            /> */}
            <img width={18} src={SHARED_SVGS.DotmenuIcon} />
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
                  backgroundColor: hovered ? '#ebf6fd' : 'white',
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                }}
                onPress={() => {
                  onClickEdit && onClickEdit(data?.id);
                }}
              >
                <Text
                  style={[
                    {
                      fontSize: 16,
                      color: '#595959',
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
                  backgroundColor: hovered ? '#ebf6fd' : 'white',
                  paddingHorizontal: 16,
                  paddingVertical: 8,
                }}
                onPress={() => {
                  const updatedDivisionBody = {
                    name: data?.name,
                    code: data?.code,
                    companyCode: companyCode,
                    isActive: true,
                    stateCode: data?.stateId,
                    headDivisionCode: data?.headDivision?.code || '',
                    isDefault: data?.isDefault ? false : true,
                  };
                  makeDivisionDefault({
                    workspaceId: selectedPrincipal?.sellerId,
                    body: updatedDivisionBody,
                  });
                }}
              >
                <Text
                  style={[
                    {
                      fontSize: 16,
                      color: '#595959',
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

  const getRowCellDataMap = (data: Division[]) => {
    return data.map((division, index) => {
      return {
        // name: {
        //   companyName: division.name,
        //   customStatus: division?.isDefault ? 'default' : undefined,
        // },
        name: (
          <div id="generic-table-cell-text" className="divisionName-container">
            <ZoAvatar
              title={division.name}
              shape="round"
              variant={AvatarSizeVariants.LARGE}
            />
            <div className="divisionName-text-wrapper">
              <span
                className="divisionName-container-name"
                style={{ ...theme.fontConfig.regular }}
              >
                {division.name}
              </span>

              {division?.isDefault && (
                <span
                  className="divisionName-default-badge"
                  style={{ ...theme.fontConfig.regular }}
                >
                  Default
                </span>
              )}
            </div>
          </div>
        ),
        divisionCode: division.code,
        headerDivisionName: division?.headDivision?.name,
        headerDivisionCode: division?.headDivision?.code,
        noOfCustomers: division?.numberOfCustomer || '-',
        action:
          loggedInUserType === 'principal' ? (
            <DivisionEditAction data={division} />
          ) : null,
      };
    });
  };

  return (
    <View style={{ flex: 1 }}>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(data ?? [])}
        wrapperClassName={'fixActionColumn divisionList-data-table'}
      />
    </View>
  );
};

export default DivisionList;
