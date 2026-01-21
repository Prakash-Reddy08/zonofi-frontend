import { CustomerFunnelGroupsResponse } from '@zonofi/seller-rtk-store';
import React, { useEffect, useMemo, useState } from 'react';
import './grow-filters.scss';
import {
  CalendarComponent,
  SHARED_SVGS,
  globalStyles,
  useOuterClick,
} from '@zonofi/shared';
import {
  GetString,
  ZoAvatar,
  ZoButton,
  ZoInputText,
} from '@zonofi/zo-components';
import { camelCase, startCase } from 'lodash';
import { AppliedCustomerFilters } from '../hooks/use-grow-dashboard-view';
import { findTagType } from '../helpers';
import { TagsIcon } from '../grow-customer-conversations';
import { toast } from 'react-toastify';
import { Radio } from '@mui/material';
import _ from 'lodash';
interface GrowFiltersProps {
  statuses: CustomerFunnelGroupsResponse['data']['available_filters']['statuses'];
  teamMembers: CustomerFunnelGroupsResponse['data']['available_filters']['team_members'];
  tags: CustomerFunnelGroupsResponse['data']['available_filters']['tags'];
  onAddGroup: () => void;
  onEditWorkflow: () => void;
  appliedFilters?: AppliedCustomerFilters;
  fromConversation?: boolean;
  setAppliedFilters?: React.Dispatch<
    React.SetStateAction<AppliedCustomerFilters>
  >;
  calendar?: {
    open: boolean;
    setOpen: (state: boolean) => void;
    dateSelectionRange: { startDate: Date; endDate: Date };
    setDateSelectionRange: (val: { startDate: Date; endDate: Date }) => void;
  };
  searchKey?: string;
  setSearchKey?: React.Dispatch<React.SetStateAction<string>>;
  openFunnelSettings?: () => void;
}

interface OptionsDropdownWithSearchProps {
  options: { label: string; value: string }[];
  selectedOptions: string[];
  onApply: (selectedOptions: string[]) => void;
  type: string;
  isMultiSelection: boolean;
}
const OptionsDropdownWithSearch: React.FC<OptionsDropdownWithSearchProps> = ({
  options,
  selectedOptions,
  onApply,
  type,
  isMultiSelection,
}) => {
  const [searchValue, setSearchValue] = useState('');
  const filteredOptions = useMemo(
    () =>
      options?.filter((option) =>
        option?.label?.toLowerCase()?.includes(searchValue?.toLowerCase())
      ),
    [options, searchValue]
  );
  const [selected, setSelected] = useState<string[]>(selectedOptions);
  useEffect(() => {
    setSelected(selectedOptions);
  }, [selectedOptions]);

  return (
    <div className="grow-dashboard-options-dropdown">
      <div className="grow-dashboard-options-dropdown-top">
        <ZoInputText
          startAdornment={<img src={SHARED_SVGS.SearchIconNew} alt="" />}
          name="search"
          inputFieldProps={{
            style: {
              padding: '8px 4px',
            },
            placeholder: 'Search',
            onChange: (e) => {
              setSearchValue(e.target.value);
            },
            value: searchValue,
          }}
          onBlur={() => {}}
        />
      </div>
      <div className="grow-dashboard-options-dropdown-content">
        {filteredOptions.length === 0 ? (
          <div className="primary-font-regular">No Results Found</div>
        ) : (
          filteredOptions?.map((option) => {
            const tagKey = findTagType(option?.label);
            return (
              <div
                className={`grow-dashboard-options-dropdown-content-item primary-font-regular`}
                onClick={() => {
                  if (isMultiSelection) {
                    if (selected?.includes(option?.value)) {
                      setSelected(
                        selected?.filter((item) => item !== option?.value)
                      );
                    } else {
                      setSelected([...selected, option?.value]);
                    }
                  } else {
                    setSelected([option?.value]);
                  }
                }}
              >
                {isMultiSelection ? (
                  <img
                    src={
                      selected?.includes(option?.value)
                        ? SHARED_SVGS.CheckBoxZonoBlue
                        : SHARED_SVGS.CheckBoxDefault
                    }
                    alt=""
                  />
                ) : (
                  <Radio
                    checked={selected?.includes(option?.value)}
                    size="small"
                    value={option?.value}
                    onChange={() => {}}
                    style={{
                      padding: '0px',
                      color: `${
                        selected?.includes(option?.value)
                          ? '#32A7E8'
                          : '#758195'
                      }`,
                    }}
                  />
                )}

                {type === 'tags' ? (
                  <div className="">{TagsIcon[tagKey]}</div>
                ) : (
                  <ZoAvatar title={option?.label} />
                )}
                {startCase(camelCase(option?.label))}
              </div>
            );
          })
        )}
      </div>
      <div className="grow-dashboard-options-dropdown-footer">
        <ZoButton
          size="small"
          label={`Apply ${selected?.length > 0 ? `(${selected?.length})` : ''}`}
          onClick={() => {
            onApply(selected);
          }}
        />
        <ZoButton
          size="small"
          label={'Clear Selection'}
          variant="secondaryDanger"
          onClick={() => {
            setSelected([]);
          }}
          disabled={selected?.length === 0}
          style={{
            border: 'none',
          }}
        />
      </div>
    </div>
  );
};
export const GrowFilters: React.FC<GrowFiltersProps> = ({
  statuses,
  teamMembers,
  tags,
  onAddGroup,
  onEditWorkflow,
  appliedFilters,
  setAppliedFilters,
  fromConversation,
  calendar,
  searchKey,
  setSearchKey,
  openFunnelSettings,
}) => {
  const [isTeamFilterOpen, setIsTeamFilterOpen] = useState(false);
  const [isTagsFilterOpen, setIsTagsFilterOpen] = useState(false);
  const [isActionsOpen, setIsActionsOpen] = useState(false);
  const [isGroupByFiltersOpen, setIsGroupByFiltersOpen] = useState(false);
  const teamMembersRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.grow-dashboard-teams-filters'))
      return;
    setIsTeamFilterOpen(false);
  });
  const tagsRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.grow-dashboard-tags-filters'))
      return;
    setIsTagsFilterOpen(false);
  });
  const actionsRef = useOuterClick((event) => {
    if (
      (event.target as Element).closest(
        '.grow-dashboard-filters-right-actions-dropdown'
      )
    )
      return;
    setIsActionsOpen(false);
  });

  const groupByRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.grow-dashboard-group-by-filters'))
      return;
    setIsGroupByFiltersOpen(false);
  });

  const areAnyFiltersApplied = useMemo(() => {
    return (
      appliedFilters?.status !== 'all' ||
      appliedFilters?.teamMemberIds?.length > 0 ||
      appliedFilters?.tagIds?.length > 0
    );
  }, [appliedFilters]);

  const groupByTypes = [
    { id: 'default', label: 'Default' },
    { id: 'companyName', label: 'Customer' },
    { id: 'groups', label: 'Groups' },
    { id: 'status', label: 'Status' },
    { id: 'assignedTo', label: 'Assigned to' },
  ];
  return (
    <div className="grow-dashboard-filters">
      <div className="grow-dashboard-filters-left">
        <div className="grow-dashboard-status-filters">
          <div
            className={`grow-dashboard-status-filters chip seller-font-size-regular primary-font-regular ${
              appliedFilters?.status === 'all' ? 'selected' : ''
            }`}
            onClick={() => {
              if (appliedFilters?.status === 'all') {
                return;
              } else {
                setAppliedFilters?.((prev) => ({
                  ...prev,
                  status: 'all',
                }));
              }
            }}
          >
            All
          </div>
          {statuses?.map((status) => (
            <div
              className={`grow-dashboard-status-filters chip seller-font-size-regular primary-font-regular ${
                appliedFilters?.status === status.status ? 'selected' : ''
              }`}
              key={status.status}
              onClick={() => {
                if (appliedFilters?.status === status.status) {
                  return;
                } else {
                  setAppliedFilters?.((prev) => ({
                    ...prev,
                    status: status.status || 'all',
                  }));
                }
              }}
            >
              {startCase(camelCase(status?.status))}
            </div>
          ))}
        </div>

        <>
          <div className="groups-filter-vertical-line"></div>
          <div className="grow-dashboard-teams-filters">
            <div
              ref={teamMembersRef}
              className={`chip primary-font-regular seller-font-size-regular ${
                isTeamFilterOpen ? 'dropdown-selected' : ''
              }`}
              onClick={() => {
                setIsTeamFilterOpen(!isTeamFilterOpen);
                setIsTagsFilterOpen(false);
              }}
            >
              <img src={SHARED_SVGS.UserIcon} alt="" width={16} />
              Assign To
              {(appliedFilters?.teamMemberIds?.length || 0) > 0 ? (
                <div className="gow-dashboard-filters-count primary-font-semibold seller-font-size-regular">
                  {appliedFilters?.teamMemberIds?.length}
                </div>
              ) : (
                <img src={SHARED_SVGS.DownArrow} alt="" width={16} />
              )}
            </div>
            {isTeamFilterOpen && (
              <OptionsDropdownWithSearch
                options={teamMembers?.map((member) => {
                  return {
                    label: member.name,
                    value: member.id,
                  };
                })}
                selectedOptions={appliedFilters?.teamMemberIds || []}
                onApply={(selectedOptions) => {
                  setAppliedFilters?.((prev) => ({
                    ...prev,
                    teamMemberIds: selectedOptions,
                  }));
                  setIsTeamFilterOpen(false);
                }}
                type="team-members"
                isMultiSelection={fromConversation ? false : true}
              />
            )}
          </div>
          <div className="grow-dashboard-tags-filters">
            <div
              className={`chip primary-font-regular seller-font-size-regular ${
                isTagsFilterOpen ? 'dropdown-selected' : ''
              }`}
              ref={tagsRef}
              onClick={() => {
                setIsTagsFilterOpen(!isTagsFilterOpen);
                setIsTeamFilterOpen(false);
              }}
            >
              <img src={SHARED_SVGS.TagBlackIcon} alt="" width={16} />
              Tags
              {(appliedFilters?.tagIds?.length || 0) > 0 ? (
                <div className="gow-dashboard-filters-count primary-font-semibold seller-font-size-regular">
                  {appliedFilters?.tagIds?.length}
                </div>
              ) : (
                <img src={SHARED_SVGS.DownArrow} alt="" width={16} />
              )}
            </div>
            {isTagsFilterOpen && (
              <OptionsDropdownWithSearch
                options={tags?.map((tag) => {
                  return {
                    label: tag.name,
                    value: tag.name,
                  };
                })}
                selectedOptions={appliedFilters?.tagIds || []}
                onApply={(selectedOptions) => {
                  setAppliedFilters?.((prev) => ({
                    ...prev,
                    tagIds: selectedOptions,
                  }));
                  setIsTagsFilterOpen(false);
                }}
                type="tags"
                isMultiSelection={fromConversation ? false : true}
              />
            )}
          </div>
        </>

        {fromConversation &&
          // <div className="grow-dashboard-group-by-filters">
          //   <div
          //     className="chip primary-font-regular seller-font-size-regular"
          //     ref={groupByRef}
          //     onClick={() => {
          //       setIsGroupByFiltersOpen(!isGroupByFiltersOpen);
          //       setIsTeamFilterOpen(false);
          //       setIsTagsFilterOpen(false);
          //     }}
          //   >
          //     <img src={SHARED_SVGS.GroupByIcon} alt="" />
          //     Group By
          //     {!_.isEmpty(appliedFilters?.groupById) &&
          //     appliedFilters?.groupById !== 'default' ? (
          //       <div className="gow-dashboard-filters-label primary-font-semibold">
          //         {
          //           groupByTypes?.find(
          //             (x) => x?.id === appliedFilters?.groupById
          //           )?.label
          //         }
          //       </div>
          //     ) : (
          //       <img src={SHARED_SVGS.DownArrow} alt="" width={16} />
          //     )}
          //   </div>
          //   {isGroupByFiltersOpen && (
          //     <div
          //       className="grow-dashboard-options-dropdown"
          //       style={{ minWidth: 200 }}
          //     >
          //       <div
          //         className="grow-dashboard-options-dropdown-content"
          //         style={{ maxHeight: '-webkit-fill-available' }}
          //       >
          //         {groupByTypes?.map((item) => (
          //           <div
          //             className={`grow-dashboard-options-dropdown-content-item primary-font-regular`}
          //             onClick={() => {
          //               if (appliedFilters?.groupById === item.id) {
          //                 return;
          //               } else {
          //                 setAppliedFilters?.((prev) => ({
          //                   ...prev,
          //                   groupById: item.id,
          //                 }));
          //               }
          //               setIsGroupByFiltersOpen(false);
          //             }}
          //             style={{
          //               gap: 16,
          //             }}
          //           >
          //             <Radio
          //               checked={appliedFilters?.groupById === item?.id}
          //               size="small"
          //               value={item?.id}
          //               onChange={() => {}}
          //               style={{
          //                 padding: '0px',
          //                 color: `${
          //                   appliedFilters?.groupById === item?.id
          //                     ? '#32A7E8'
          //                     : '#758195'
          //                 }`,
          //               }}
          //             />
          //             <GetString text={item?.label} />
          //           </div>
          //         ))}
          //       </div>
          //       {/* <div className="grow-dashboard-options-dropdown-footer">
          //       <ZoButton
          //         size="small"
          //         label={`Apply`}
          //         onClick={() => {
          //           onApply(selected);
          //         }}
          //       />
          //     </div> */}
          //     </div>
          //   )}
          // </div>
          null}

        {areAnyFiltersApplied && (
          <div
            className="grow-dashboard-filters-left-clear primary-font-regular seller-font-size-regular"
            onClick={() =>
              setAppliedFilters?.({
                status: 'all',
                teamMemberIds: [],
                tagIds: [],
              })
            }
          >
            Clear Filter
          </div>
        )}
      </div>
      <div className="grow-dashboard-filters-right">
        {!fromConversation && (
          <>
            <ZoInputText
              startAdornment={<img src={SHARED_SVGS.SearchIconNew} alt="" />}
              placeholder="Search by customer name"
              name="search"
              onBlur={() => {}}
              inputFieldProps={{
                placeholder: 'Search by customer name',
                onChange: (e) => {
                  setSearchKey?.(e.target.value);
                },
                value: searchKey || '',
              }}
              customZoInputContainerStyle={{
                backgroundColor: '#fff',
                height: '28px',
              }}
              inputStyles={{
                height: '28px',
              }}
              endAdornment={
                (searchKey?.length || 0) > 0 ? (
                  <img
                    src={SHARED_SVGS.CloseCrossIconRed}
                    alt=""
                    onClick={() => {
                      setSearchKey?.('');
                    }}
                    style={{
                      cursor: 'pointer',
                    }}
                  />
                ) : undefined
              }
            />
            <div className="groups-filter-vertical-line"></div>
          </>
        )}

        {!fromConversation ? (
          <div
            className="grow-dashboard-filters-right-actions-dropdown"
            ref={actionsRef}
          >
            <div
              className="grow-dashboard-filters-right-actions-dropdown-text primary-font-semibold seller-font-size-regular"
              onClick={() => setIsActionsOpen((prev) => !prev)}
            >
              Actions{' '}
              <img
                src={SHARED_SVGS.DownArrowBlue}
                alt=""
                width={16}
                className={`${isActionsOpen ? 'expanded' : ''}`}
              />
            </div>
            {isActionsOpen && (
              <>
                <div className="grow-dashboard-filters-right-actions-dropdown-content">
                  <div
                    className="grow-dashboard-filters-right-actions-dropdown-content-item primary-font-regular"
                    onClick={() => {
                      onAddGroup();
                      setIsActionsOpen(false);
                    }}
                  >
                    <img src={SHARED_SVGS.AddCircleIcon} alt="" />
                    Add Group
                  </div>
                  <div
                    className="grow-dashboard-filters-right-actions-dropdown-content-item primary-font-regular"
                    onClick={() => {
                      onEditWorkflow();
                      setIsActionsOpen(false);
                    }}
                  >
                    <img src={SHARED_SVGS.WorkFlow} alt="" />
                    Edit Workflow
                  </div>
                  <div
                    className="grow-dashboard-filters-right-actions-dropdown-content-item primary-font-regular"
                    onClick={() => {
                      openFunnelSettings?.();
                    }}
                  >
                    <img src={SHARED_SVGS.SettingsBlack} alt="" />
                    ZoGrow Settings
                  </div>
                </div>
                <div
                  className="grow-dashboard-filters-right-actions-dropdown-backdrop"
                  onClick={() => {
                    setIsActionsOpen(false);
                  }}
                />
              </>
            )}
          </div>
        ) : (
          calendar && (
            <CalendarComponent
              iconViewColor={'#8C8C8C'}
              calendar={calendar}
              iconSize={18}
            />
          )
        )}
      </div>
    </div>
  );
};
