import React, { useContext, useState, useRef } from 'react';
import { TouchableOpacity, View, Text, Modal, StyleSheet } from 'react-native';
import {
  ThemeContext,
  Avatar,
  AllInclusiveTable,
  ColumnKey,
  ColumnConfig,
  colors,
  CustomSvg,
  titleTruncate,
  hash,
  fontConfig,
  CustomPopUp,
} from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import LinearGradient from 'react-native-linear-gradient';
import {
  CustomerData,
  dispatch,
  updateSelectedCustomerDetails,
  openCartModal,
  useAppSelector,
  getNavigateFunctions,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/commerce-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import TeamMemberDetailsDrawer from './TeamMemberDetailsDrawer';

interface TeamInvitesListProps {
  teamInvitesList: any[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
}

enum InviteStatus {
  ACCEPT = 'A',
  PENDING = 'P',
  NOT_INVITED = 'N',
}

export const TeamInvitesList: React.FC<TeamInvitesListProps> = ({
  teamInvitesList,
  columnConfig,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [selectedDivisionId, setSelectedDivisionId] = useState('');
  const [openOptions, setOpenOptions] = useState(false);
  const optionsRef = useRef() as any;

  const renderStatus = (inviteStatus: InviteStatus) => {
    switch (inviteStatus) {
      case InviteStatus.ACCEPT:
        return;
      case InviteStatus.PENDING:
        return;
      case InviteStatus.NOT_INVITED:
        return;
      default:
        return null;
    }
  };

  const backGrounds = [
    colors.colorVarient.varientA,
    colors.colorVarient.varientB,
    colors.colorVarient.varientC,
    colors.colorVarient.varientD,
    colors.colorVarient.varientE,
    colors.colorVarient.varientF,
    colors.colorVarient.varientG,
    colors.colorVarient.varientH,
    colors.colorVarient.varientI,
    colors.colorVarient.varientJ,
    colors.colorVarient.varientK,
  ];

  const getTag = (mainText: string, truncate: number, styleType: number) => {
    const bgColor = backGrounds[hash(mainText, backGrounds.length)];
    const width = styleType === 0 ? 80 : 'auto';
    c += 1;
    return (
      <View
        style={[
          { backgroundColor: bgColor, borderColor: bgColor },
          styles.tagContainer,
          { width },
        ]}
      >
        <Text style={styles.tagText}>{titleTruncate(mainText, truncate)}</Text>
      </View>
    );
  };

  const renderDivisions = (divisions, id) => {
    let maxLimit = 8;
    if (id === selectedDivisionId) {
      maxLimit = divisions?.length;
    }
    return (
      <View>
        {divisions?.length > 0 ? (
          <View
            style={{
              width: '5vw',
              flexDirection: 'row',
              alignItems: 'flex-start',
            }}
          >
            {divisions && (
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: 'auto',
                }}
              >
                <View style={styles.container2}>
                  <View
                    style={{
                      flexDirection: 'row',
                      height: 'auto',
                      flexWrap: 'wrap',
                      width: 387,
                    }}
                  >
                    {divisions
                      .slice(0, maxLimit)
                      .map((item) => getTag(item.name, 11, 0))}
                  </View>
                  {divisions.length > 8 && (
                    <TouchableOpacity
                      onPress={() => {
                        setSelectedDivisionId(
                          selectedDivisionId === id ? '' : id
                        );
                      }}
                      style={styles.tagContainer2}
                    >
                      {selectedDivisionId === id ? (
                        <Icon
                          type={'antdesign'}
                          name={'caretup'}
                          size={16}
                          color={colors.manatee.color}
                        />
                      ) : (
                        <View
                          style={[
                            {
                              borderColor: colors.manatee.color,
                              borderStyle: 'solid',
                              borderWidth: 1,
                              borderRadius: 4,
                            },
                          ]}
                        >
                          <Text style={[styles.extraValue]}>
                            {`+ ${divisions.length - maxLimit}`}
                          </Text>
                        </View>
                      )}
                    </TouchableOpacity>
                  )}
                </View>
                <View>
                  <CustomPopUp
                    popupRef={optionsRef}
                    icon={
                      <View
                        style={[
                          {
                            marginHorizontal: 20,
                            borderRadius: 4,
                            height: 40,
                            width: 40,
                          },
                          openOptions && {
                            ...theme.filterButton.selected,
                            borderWidth: 1,
                          },
                        ]}
                      >
                        <View style={{ padding: 8 }}>
                          <CustomSvg
                            svg={SVGS.ThreeDotsHorizontal}
                            colors={{
                              fill: openOptions
                                ? theme.filterButton.selected.borderColor
                                : theme.filter.text,
                            }}
                          />
                        </View>
                      </View>
                    }
                    event="click"
                    onOpen={() => setOpenOptions(true)}
                    onClose={() => setOpenOptions(false)}
                    arrow={false}
                    color={theme.primary}
                    position={['bottom right']}
                    content={
                      <TouchableOpacity
                        style={{
                          flexDirection: 'row',
                          padding: 16,
                          alignItems: 'center',
                        }}
                        onPress={() => {}}
                      >
                        <CustomSvg
                          svg={SVGS.DeleteIcon}
                          colors={{ fill: theme.text.primary }}
                        />
                        <Text
                          style={[
                            {
                              color: theme.text.primary,
                              ...theme.fontConfig.semiBold,
                            },
                            { fontSize: 16, lineHeight: 21, paddingLeft: 8 },
                          ]}
                        >
                          Delete PO
                        </Text>
                      </TouchableOpacity>
                    }
                  />
                </View>
              </View>
            )}
          </View>
        ) : (
          <TouchableOpacity
            style={[
              styles.buttonStyle,
              {
                backgroundColor: theme.enableEdit
                  ? 'rgb(33, 34, 43)'
                  : '#4481B41A',
                borderColor: theme.enableEdit ? '#474747' : '#4481B480',
              },
            ]}
          >
            <Text
              style={{
                color: theme.enableEdit ? theme.input.label : '#4481B4',
                fontFamily: theme.fontConfig.medium.fontFamily,
              }}
            >
              + Assign Divisions
            </Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  const getRowCellDataMap = (teamInvitesList: any[]) => {
    return teamInvitesList.map((item: any) => {
      return {
        user: (
          <View style={styles.profileContainer}>
            <Avatar
              title={item?.name}
              cfa={true}
              profileUrl={item?.profileUrl ?? undefined}
              size={32}
            />
            <View style={styles.flexColumn}>
              <View style={styles.flexRow}>
                <Text
                  style={[
                    styles.title,
                    {
                      color: theme.text.primary,
                      fontFamily: theme.fontConfig.semiBold.fontFamily,
                    },
                  ]}
                >
                  {item?.name ?? 'NA'}
                </Text>
                {renderStatus(item?.inviteStatus)}
              </View>
              <View style={styles.flexRow}>
                <Text
                  style={[
                    styles.text,
                    {
                      color: theme.enableEdit ? theme.text.primary : '#808285',
                      fontFamily: theme.fontConfig.regular.fontFamily,
                    },
                  ]}
                >
                  {item?.mobile ?? ''}
                </Text>
                <Text
                  style={[
                    styles.text,
                    {
                      color: theme.enableEdit
                        ? colors.manatee.color
                        : '#24118A',
                      fontFamily: theme.fontConfig.regular.fontFamily,
                    },
                  ]}
                >
                  {` | ${item?.userType}` ?? ''}
                </Text>
              </View>
            </View>
          </View>
        ),
        role: item?.role,
        divisionsCFALocation:
          item.userType === 'CFA' ? (
            <Text
              style={[
                styles.text2,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                },
              ]}
            >
              {item?.fulfillmentLocationCode}
            </Text>
          ) : (
            renderDivisions(item.divisions, item.id)
          ),
      };
    });
  };
  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  return (
    <>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(teamInvitesList ?? []) ?? []}
      />
      <TeamMemberDetailsDrawer
        open={false}
        onClose={() => {}}
        TeamMemberId={''}
      />
    </>
  );
};

const styles = StyleSheet.create({
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 180,
  },
  tagContainer: {
    borderWidth: 0.5,
    borderRadius: 3,
    paddingHorizontal: 4,
    paddingVertical: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 2,
    marginVertical: 3,
    alignItems: 'center',
  },
  flexColumn: {
    flexDirection: 'column',
  },
  flexRow: {
    flexDirection: 'row',
  },
  title: {
    marginRight: 4,
    fontSize: 16,
  },
  text: {
    fontSize: 12,
  },
  text2: {
    fontSize: 16,
  },
  tagText: {
    fontSize: 12,
    color: colors.white.color,
    lineHeight: 25,
    ...fontConfig.default.regular,
  },
  container2: {
    alignItems: 'center',
    flexDirection: 'row',
    width: 'auto',
  },
  tagContainer2: {
    minWidth: 25,
    marginLeft: -7,
    justifyContent: 'center',
    alignItems: 'center',
  },
  extraValue: {
    color: colors.white.color,
    fontSize: 13,
    padding: 3,
    ...fontConfig.default.regular,
  },
  buttonStyle: {
    flexDirection: 'row',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 33,
    width: 117,
    borderWidth: 1,
    borderRadius: 4,
    borderStyle: 'solid',
    marginRight: 20,
  },
});
