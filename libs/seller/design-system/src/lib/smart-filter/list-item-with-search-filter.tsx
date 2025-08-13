import React, { FC, useEffect, useState } from 'react';
import './list-item-with-search-filter.scss';
import { ZoInputText } from '@zonofi/zo-components';
import {
  dispatch,
  getAppliedFiltersByScreen,
  getFilters,
  getSiftByScreen,
  getWorkspaceId,
  InputItem,
  ListInputItemOptionsWithSearch,
  SiftScreenEnum,
  updateIndividualSiftByKeyAndScreen,
  updateListInputItem,
  updateListInputItemWithSearch,
  updateSiftByScreen,
  useAppSelector,
  useLazyGetCustomerListSearchQuery,
  useLazySearchThreadsQuery,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';

interface ListItemWithSearchFilterProps {
  type: ListInputItemOptionsWithSearch;
  siftScreenType?: SiftScreenEnum;
  filterKeyName?: string;
}
export const ListItemWithSearchFilter: FC<ListItemWithSearchFilterProps> = ({
  type,
  siftScreenType,
  filterKeyName,
}) => {
  let allFilters: any = {};
  if (siftScreenType) {
    allFilters = useAppSelector(getSiftByScreen(siftScreenType));
  }

  const filters =
    filterKeyName && allFilters ? allFilters?.[filterKeyName] : [];

  console.log('filters47', allFilters, filters, filterKeyName);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [searchKey, setSearchKey] = useState<string>('');
  const [searchThreadsAPI, searchThreadsAPIResponse] =
    useLazySearchThreadsQuery();
  const [options, setOptions] = useState<{ label: string; value: string }[]>(
    [],
  );
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout> | null = null;

    if (searchKey.length >= 2) {
      if (type === ListInputItemOptionsWithSearch.customers) {
        timeout = setTimeout(() => {
          searchThreadsAPI({
            sellerWorkspaceId: workspaceId,
            searchKey,
          });
        }, 500);
      } else {
        const filteredata = filters?.filter((item: any) =>
          item?.value
            ?.toLowerCase()
            ?.replace(' ', '')
            ?.includes(searchKey?.toLowerCase()?.replace(' ', '')),
        );
        setOptions(
          filteredata?.map((item: any) => ({
            label: item?.value,
            value: item?.id,
          })),
        );
      }
    } else {
      if (type !== ListInputItemOptionsWithSearch.customers) {
        const options = searchThreadsAPIResponse?.data?.customerThreads?.map(
          (item) => ({
            label: item?.companyName ?? '',
            value: item?.customer?.id ?? '',
          }),
        );
        setOptions(options || []);
      }
    }
    return () => {
      if (timeout) {
        clearTimeout(timeout);
      }
    };
  }, [type, searchKey]);

  useEffect(() => {
    if (searchThreadsAPIResponse?.isSuccess && searchThreadsAPIResponse?.data) {
      const options = searchThreadsAPIResponse?.data?.customerThreads?.map(
        (item) => ({
          label: item?.companyName ?? '',
          value: item?.customer?.id ?? '',
        }),
      );
      setOptions(options || []);
    }
  }, [searchThreadsAPIResponse]);

  useEffect(() => {
    if (type !== ListInputItemOptionsWithSearch.customers) {
      setOptions(
        filters?.map((item: any) => ({ label: item?.value, value: item?.id })),
      );
    }
  }, [filterKeyName]);

  return (
    <div className="list-item-with-search-filter">
      <div className="list-item-with-search-filter-search-section">
        <ZoInputText
          value={searchKey}
          onBlur={() => {}}
          name="search"
          inputFieldProps={{
            placeholder: 'Search',
            onChange: (e) => {
              setSearchKey(e.target.value);
            },
          }}
        />
      </div>
      <div className="list-item-with-search-filter-options-section">
        {options?.map((item) => {
          const isSelected = filters?.find(
            (filter: any) => filter.value === item.value,
          )?.selected;
          return (
            <div
              className="list-item-with-search-filter-options-section-item primary-font-regular"
              onClick={() => {
                // check if the item.value is in filters[].value if not add else remove
                const data = isSelected
                  ? filters.filter((filter: any) => filter.value !== item.value)
                  : [
                      ...filters,
                      { id: item.value, value: item.value, selected: true },
                    ];
                console.log(siftScreenType);
                if (siftScreenType) {
                  dispatch(
                    updateIndividualSiftByKeyAndScreen({
                      value: data,
                      key: filterKeyName ?? '',
                      screen: siftScreenType,
                    }),
                  );
                }
              }}
            >
              <img
                src={
                  isSelected
                    ? SHARED_SVGS.CheckBoxBlueSVG
                    : SHARED_SVGS.CheckBoxDefault
                }
                alt=""
                width={16}
                height={16}
              />
              {item.label}
            </div>
          );
        })}
      </div>
    </div>
  );
};
