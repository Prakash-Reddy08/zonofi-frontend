import { CustomerFunnelGroupsResponse } from '@zonofi/seller-rtk-store';
import React, { useMemo, useState } from 'react';
import './grow-filters.scss';
import { SHARED_SVGS, useOuterClick } from '@zonofi/shared';
import { ZoAvatar, ZoButton, ZoInputText } from '@zonofi/zo-components';
import { camelCase, startCase } from 'lodash';
interface GrowFiltersProps {
  statuses: CustomerFunnelGroupsResponse['data']['available_filters']['statuses'];
  teamMembers: CustomerFunnelGroupsResponse['data']['available_filters']['team_members'];
  tags: CustomerFunnelGroupsResponse['data']['available_filters']['tags'];
  onAddGroup: () => void;
  onEditWorkflow: () => void;
}

interface OptionsDropdownWithSearchProps {
  options: { label: string; value: string }[];
  selectedOptions: string[];
}
const OptionsDropdownWithSearch: React.FC<OptionsDropdownWithSearchProps> = ({
  options,
  selectedOptions,
}) => {
  const [searchValue, setSearchValue] = useState('');
  const filteredOptions = useMemo(
    () =>
      options?.filter((option) =>
        option?.label?.toLowerCase()?.includes(searchValue?.toLowerCase())
      ),
    [options, searchValue]
  );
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
          filteredOptions?.map((option) => (
            <div
              className={`grow-dashboard-options-dropdown-content-item primary-font-regular`}
            >
              <img
                src={
                  selectedOptions?.includes(option?.value)
                    ? SHARED_SVGS.CheckBoxZonoBlue
                    : SHARED_SVGS.CheckBoxDefault
                }
                alt=""
              />
              <ZoAvatar title={option?.label} />
              {option?.label}
            </div>
          ))
        )}
      </div>
      <div className="grow-dashboard-options-dropdown-footer">
        <ZoButton
          size="small"
          label={`Apply ${
            selectedOptions?.length > 0 ? `(${selectedOptions?.length})` : ''
          }`}
          onClick={() => {}}
        />
        <ZoButton
          size="small"
          label={'Clear Selection'}
          variant="secondaryDanger"
          onClick={() => {}}
          disabled={selectedOptions?.length === 0}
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
  return (
    <div className="grow-dashboard-filters">
      <div className="grow-dashboard-filters-left">
        <div className="grow-dashboard-status-filters">
          {statuses?.map((status) => (
            <div className="grow-dashboard-status-filters chip primary-font-regular">
              {startCase(camelCase(status?.value))}
            </div>
          ))}
        </div>
        <div className="groups-filter-vertical-line"></div>
        <div className="grow-dashboard-teams-filters">
          <div
            ref={teamMembersRef}
            className="chip primary-font-regular"
            onClick={() => {
              setIsTeamFilterOpen(!isTeamFilterOpen);
              setIsTagsFilterOpen(false);
            }}
          >
            <img src={SHARED_SVGS.UserIcon} alt="" width={16} />
            Assign To <img src={SHARED_SVGS.DownArrow} alt="" width={16} />
          </div>
          {isTeamFilterOpen && (
            <OptionsDropdownWithSearch
              options={teamMembers?.map((member) => {
                return {
                  label: member.name,
                  value: member.id,
                };
              })}
              selectedOptions={[]}
            />
          )}
        </div>
        <div className="grow-dashboard-tags-filters">
          <div
            className="chip primary-font-regular"
            ref={tagsRef}
            onClick={() => {
              setIsTagsFilterOpen(!isTagsFilterOpen);
              setIsTeamFilterOpen(false);
            }}
          >
            <img src={SHARED_SVGS.TagBlackIcon} alt="" width={16} />
            Tags <img src={SHARED_SVGS.DownArrow} alt="" width={16} />
          </div>
          {isTagsFilterOpen && (
            <OptionsDropdownWithSearch
              options={tags?.map((tag) => {
                return {
                  label: tag.name,
                  value: tag.name,
                };
              })}
              selectedOptions={[]}
            />
          )}
        </div>
      </div>
      <div className="grow-dashboard-filters-right">
        <img src={SHARED_SVGS.SearchIconNew} alt="" />
        <div className="groups-filter-vertical-line"></div>
        <div className="grow-dashboard-filters-right-actions-dropdown">
          <div
            className="grow-dashboard-filters-right-actions-dropdown-text"
            onClick={() => setIsActionsOpen((prev) => !prev)}
          >
            Actions <img src={SHARED_SVGS.DownArrowBlue} alt="" width={16} />
          </div>
          {isActionsOpen && (
            <div className="grow-dashboard-filters-right-actions-dropdown-content">
              <div
                className="grow-dashboard-filters-right-actions-dropdown-content-item primary-font-regular"
                onClick={onAddGroup}
              >
                <img src={SHARED_SVGS.AddCircleIcon} alt="" />
                Add Group
              </div>
              <div
                className="grow-dashboard-filters-right-actions-dropdown-content-item primary-font-regular"
                onClick={onEditWorkflow}
              >
                <img src={SHARED_SVGS.WorkFlow} alt="" />
                Edit Workflow
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
