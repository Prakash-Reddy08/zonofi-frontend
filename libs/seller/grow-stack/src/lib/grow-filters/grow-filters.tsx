import { CustomerFunnelGroupsResponse } from '@zonofi/seller-rtk-store';
import React, { useEffect, useMemo, useState } from 'react';
import './grow-filters.scss';
import { SHARED_SVGS, useOuterClick } from '@zonofi/shared';
import { ZoAvatar, ZoButton, ZoInputText } from '@zonofi/zo-components';
import { camelCase, startCase } from 'lodash';
import { AppliedCustomerFilters } from '../hooks/use-grow-dashboard-view';
import { findTagType } from '../helpers';
import { TagsIcon } from '../grow-customer-conversations';
import { toast } from 'react-toastify';
interface GrowFiltersProps {
  statuses: CustomerFunnelGroupsResponse['data']['available_filters']['statuses'];
  teamMembers: CustomerFunnelGroupsResponse['data']['available_filters']['team_members'];
  tags: CustomerFunnelGroupsResponse['data']['available_filters']['tags'];
  onAddGroup: () => void;
  onEditWorkflow: () => void;
  appliedFilters?: AppliedCustomerFilters;
  setAppliedFilters?: React.Dispatch<
    React.SetStateAction<AppliedCustomerFilters>
  >;
}

interface OptionsDropdownWithSearchProps {
  options: { label: string; value: string }[];
  selectedOptions: string[];
  onApply: (selectedOptions: string[]) => void;
  type: string;
}
const OptionsDropdownWithSearch: React.FC<OptionsDropdownWithSearchProps> = ({
  options,
  selectedOptions,
  onApply,
  type,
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
                  if (selected?.includes(option?.value)) {
                    setSelected(
                      selected?.filter((item) => item !== option?.value)
                    );
                  } else {
                    setSelected([...selected, option?.value]);
                  }
                }}
              >
                <img
                  src={
                    selected?.includes(option?.value)
                      ? SHARED_SVGS.CheckBoxZonoBlue
                      : SHARED_SVGS.CheckBoxDefault
                  }
                  alt=""
                />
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
}) => {
  const [isTeamFilterOpen, setIsTeamFilterOpen] = useState(false);
  const [isTagsFilterOpen, setIsTagsFilterOpen] = useState(false);
  const [isActionsOpen, setIsActionsOpen] = useState(false);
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
  const areAnyFiltersApplied = useMemo(() => {
    return (
      appliedFilters?.status !== 'all' ||
      appliedFilters?.teamMemberIds?.length > 0 ||
      appliedFilters?.tagIds?.length > 0
    );
  }, [appliedFilters]);
  return (
    <div className="grow-dashboard-filters">
      <div className="grow-dashboard-filters-left">
        <div className="grow-dashboard-status-filters">
          {statuses?.map((status) => (
            <div
              className={`grow-dashboard-status-filters chip seller-font-size-regular primary-font-regular ${
                appliedFilters?.status === status.value ? 'selected' : ''
              }`}
              key={status.value}
              onClick={() => {
                if (appliedFilters?.status === status.value) {
                  return;
                } else {
                  setAppliedFilters?.((prev) => ({
                    ...prev,
                    status: status.value || 'all',
                  }));
                }
              }}
            >
              {startCase(camelCase(status?.value))}
            </div>
          ))}
        </div>
        <div className="groups-filter-vertical-line"></div>
        <div className="grow-dashboard-teams-filters">
          <div
            ref={teamMembersRef}
            className="chip primary-font-regular seller-font-size-regular"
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
            />
          )}
        </div>
        <div className="grow-dashboard-tags-filters">
          <div
            className="chip primary-font-regular seller-font-size-regular"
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
            />
          )}
        </div>
        {areAnyFiltersApplied && (
          <div
            className="grow-dashboard-filters-left-clear primary-font-regular seller-font-size-regular"
            onClick={() =>
              setAppliedFilters?.({
                status: 'all',
                teamMemberIds: [],
                tagIds: [],
                searchKey: '',
              })
            }
          >
            Clear Filter
          </div>
        )}
      </div>
      <div className="grow-dashboard-filters-right">
        <ZoInputText
          startAdornment={<img src={SHARED_SVGS.SearchIconNew} alt="" />}
          placeholder="Search by customer name"
          name="search"
          onBlur={() => {}}
          inputFieldProps={{
            placeholder: 'Search by customer name',
            onChange: (e) => {
              setAppliedFilters?.((prev) => ({
                ...prev,
                search: e.target.value,
              }));
            },
            value: appliedFilters?.searchKey || '',
          }}
          customZoInputContainerStyle={{
            backgroundColor: '#fff',
            height: '28px',
          }}
          inputStyles={{
            height: '28px',
          }}
        />
        <div className="groups-filter-vertical-line"></div>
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
                    toast('Hello', { position: 'top-center' });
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
      </div>
    </div>
  );
};
