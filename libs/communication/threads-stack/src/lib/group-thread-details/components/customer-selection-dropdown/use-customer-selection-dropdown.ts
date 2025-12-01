import {
  CustomerData,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerListQuery,
  useLazyGetCustomerListSearchQuery,
  useLazySearchCustomerQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState, useRef } from 'react';
import { SelectedCustomer } from '../../hooks';

interface UseCustomerSelectionDropdownProps {
  setSelectedCustomer: (customer: SelectedCustomer) => void;
  taggedCustomerId: string;
}

export const useCustomerSelectionDropdown = ({
  setSelectedCustomer,
  taggedCustomerId,
}: UseCustomerSelectionDropdownProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [pageNo, setPageNo] = useState<number>(1);
  const [customers, setCustomers] = useState<CustomerData[]>([]);
  const [searchResults, setSearchResults] = useState<CustomerData[]>([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const customerListContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [fetchCustomersListReq, fetchCustomersListRes] =
    useLazyGetCustomerListQuery();
  const [fetchCustomersSearchReq, fetchCustomersSearchRes] =
    useLazyGetCustomerListSearchQuery();
  const [getCustomerByIdReq, getCustomerByIdRes] = useLazySearchCustomerQuery();

  const closeDropdown = () => {
    setIsDropdownOpen(false);
    setSearchTerm('');
    inputRef.current?.blur();
  };

  useEffect(() => {
    if (isDropdownOpen) {
      inputRef.current?.focus();
    } else {
      inputRef.current?.blur();
      setSearchTerm('');
    }
  }, [isDropdownOpen]);

  useEffect(() => {
    if (taggedCustomerId) {
      getCustomerByIdReq({
        workspaceId: workspaceId,
        inviteId: taggedCustomerId,
        includeInactive: true,
        includeCFA: true,
      });
    }
  }, [taggedCustomerId]);

  useEffect(() => {
    if (searchTerm) {
      return;
    }
    fetchCustomersListReq({
      workspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: 20,
    });
  }, [workspaceId, pageNo, searchTerm]);

  useEffect(() => {
    if (searchTerm) {
      fetchCustomersSearchReq({
        workspaceId: workspaceId,
        searchKey: searchTerm,
      });
    }
  }, [workspaceId, searchTerm]);

  useEffect(() => {
    if (fetchCustomersListRes.isSuccess && fetchCustomersListRes.data) {
      const responseCustomers = fetchCustomersListRes.data?.customers;
      if (
        responseCustomers &&
        Array.isArray(responseCustomers) &&
        responseCustomers.length > 0
      ) {
        if (pageNo === 1) {
          setCustomers(responseCustomers);
        } else {
          setCustomers((prev) => [...prev, ...responseCustomers]);
        }
      }
    }
  }, [fetchCustomersListRes.isSuccess, fetchCustomersListRes.data]);

  useEffect(() => {
    if (fetchCustomersSearchRes.isSuccess && fetchCustomersSearchRes.data) {
      setSearchResults(fetchCustomersSearchRes.data?.customers || []);
    }
  }, [fetchCustomersSearchRes]);

  useEffect(() => {
    if (getCustomerByIdRes.isSuccess && getCustomerByIdRes.data) {
      setSelectedCustomer({
        id: getCustomerByIdRes.data?.inviteId || '',
        name: getCustomerByIdRes.data?.name || '',
        phone: getCustomerByIdRes.data?.telephone || '',
      });
    }
  }, [getCustomerByIdRes]);

  useEffect(() => {
    if (!isDropdownOpen) return;

    const container = customerListContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      const isAtBottom = scrollTop + clientHeight >= scrollHeight - 10;

      if (isAtBottom) {
        const responseData = fetchCustomersListRes.data;
        if (responseData) {
          const { endRecord, totalCount } = responseData;
          if (
            endRecord !== null &&
            totalCount !== null &&
            endRecord < totalCount &&
            !fetchCustomersListRes.isLoading
          ) {
            setPageNo((prev) => prev + 1);
          }
        }
      }
    };

    container.addEventListener('scroll', handleScroll);

    return () => {
      container.removeEventListener('scroll', handleScroll);
    };
  }, [
    fetchCustomersListRes.data,
    fetchCustomersListRes.isLoading,
    isDropdownOpen,
  ]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        closeDropdown();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return {
    closeDropdown,
    customerListContainerRef,
    customers: searchTerm ? searchResults : customers,
    dropdownRef,
    inputRef,
    isDropdownOpen,
    searchTerm,
    setIsDropdownOpen,
    setSearchTerm,
    totalCustomers: searchTerm ? searchResults.length : customers.length,
  };
};
