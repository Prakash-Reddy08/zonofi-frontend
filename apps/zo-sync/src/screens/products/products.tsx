import React, { useState, useEffect, useRef } from 'react';
import './products.scss';
import { ZO_SVGS } from '../../assets/svg';
import { ZO_SYNC_PNGS } from '../../assets/png';
import Pagination from '../pagination/pagination';
import { useNavigate } from 'react-router-dom';
import {
  getSelectedErpType,
  getUserData,
  getWorkspaceId,
  ListErpUploadsStatus,
  useAppSelector,
  useGetErpColumnMappingMutation,
  useLazyGetUploadBatchUploadQuery,
  useListErpUploadsMutation,
} from '@zonofi/sync-store';
import Popup from 'reactjs-popup';

interface Product {
  sku: string;
  name: string;
  company: string;
  sellerprice: string;
  status: ListErpUploadsStatus;
}

export const Products = () => {
  const [listErpHistoryAPI, listErpHistoryAPIResponse] =
    useListErpUploadsMutation();
  const [getUploadBatchDetails, ResUploadBatchDetails] =
    useLazyGetUploadBatchUploadQuery();
  const [loading, setLoading] = useState<boolean>(false);
  const [dropdownOptions, setDropdownOptions] = useState([]);
  const [selectedId, setSelectedId] = useState<string>('');
  const workspaceId = useAppSelector(getWorkspaceId);
  const erpSystemCode = useAppSelector(getSelectedErpType);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const workspace = useAppSelector(getUserData);
  const sellerWorkspaceId = workspace.workspaceId;
  const [erpColumnMapping] = useGetErpColumnMappingMutation();
  const [isProductMapped, setIsProductMapped] = useState(false);
  const [products, setProducts] = useState<Product[]>(() => {
    const savedProducts = sessionStorage.getItem('products');
    return savedProducts ? JSON.parse(savedProducts) : [];
  });
  const popupRef = useRef<any>(null);
  const navigate = useNavigate();

  const [statusFilter, setStatusFilter] = useState<
    'all' | 'failed' | 'successful'
  >('all');
  const [showFilter, setShowFilter] = useState(false);
  const [tempStatusFilter, setTempStatusFilter] = useState<
    'all' | 'failed' | 'successful'
  >('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const pageSize = 10;

  useEffect(() => {
    fetchBatchDetails(currentPage);
  }, [currentPage, selectedId, erpSystemCode, sellerWorkspaceId]);

  const fetchBatchDetails = (page: number) => {
    setLoading(true);

    getUploadBatchDetails({
      params: {
        pageNo: page,
        pageSize: 10,
        ...(erpSystemCode && { erpSystemCode }),
        entity: 'PRODUCT_MASTER',
        ...(selectedId && { erpSyncBatchId: selectedId }),
        sellerWorkspaceId,
      },
    })
      .then((response: any) => {
        if (response?.data?.records?.length) {
          const startIndex = (currentPage - 1) * pageSize;
          const mappedProducts: Product[] = response.data.records.map(
            (item: any, index: number) => ({
              sno: startIndex + index + 1,
              sku: item?.parentSku || '-',
              name: item?.name || '-',
              sellerprice: item?.productVariants_listPrice
                ? `₹${(item.productVariants_listPrice / 100).toFixed(2)}`
                : '-',
              status: item?.upload_status || '-',
            })
          );
          setProducts(mappedProducts);
          setTotalPages(Math.ceil(response.data.totalRecords / 10));
        } else {
          setProducts([]);
        }
      })
      .catch(() => {
        setProducts([]);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const applyFilter = () => {
    setStatusFilter(tempStatusFilter);
    setShowFilter(false);
    if (popupRef.current) {
      popupRef.current.close();
    }
  };

  const clearFilter = () => {
    setTempStatusFilter('all');
    setStatusFilter('all');
    if (popupRef.current) {
      popupRef.current.close();
    }
  };

  const filteredProductRecords = products.filter((ledger) => {
    if (statusFilter === 'all') return true;
    if (statusFilter === 'failed')
      return ledger.status === ListErpUploadsStatus.FAILED;
    if (statusFilter === 'successful')
      return ledger.status === ListErpUploadsStatus.SUCCESSFUL;
    return true;
  });

  useEffect(() => {
    const updateOnlineStatus = () => {
      setIsOnline(navigator.onLine);
    };

    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);

    return () => {
      window.removeEventListener('online', updateOnlineStatus);
      window.removeEventListener('offline', updateOnlineStatus);
    };
  }, []);

  const getStatusTag = (status: ListErpUploadsStatus) => {
    switch (status) {
      case ListErpUploadsStatus.COLUMN_MAPPING_NOT_FOUND:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
            }}
          >
            COLUMN MAPPING NOT FOUND
          </span>
        );
      case ListErpUploadsStatus.COLUMN_MAPPING_FOUND:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
            }}
          >
            COLUMN MAPPING FOUND
          </span>
        );
      case ListErpUploadsStatus.ANALYSED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
            }}
          >
            ANALYSED
          </span>
        );
      case ListErpUploadsStatus.PREPARING:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
            }}
          >
            PREPARING
          </span>
        );
      case ListErpUploadsStatus.PROCESSING:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
            }}
          >
            PROCESSING
          </span>
        );
      case ListErpUploadsStatus.READY_TO_PROCESS:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
            }}
          >
            READY TO PROCESS
          </span>
        );
      case ListErpUploadsStatus.TRANSFORMED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
            }}
          >
            TRANSFORMED
          </span>
        );
      case ListErpUploadsStatus.COMPLETED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
            }}
          >
            COMPLETED
          </span>
        );
      case ListErpUploadsStatus.CONFIRMED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
            }}
          >
            CONFIRMED
          </span>
        );
      case ListErpUploadsStatus.SENTTOQUEUE:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
            }}
          >
            PROCESSING
          </span>
        );
      case ListErpUploadsStatus.SKIPPED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#8A2BE21A',
              borderRadius: 4,
              color: '#8A2BE2',
              fontSize: 10,
            }}
          >
            SKIPPED
          </span>
        );
      case ListErpUploadsStatus.FAILED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#c936311a',
              borderRadius: 4,
              color: '#c93631',
              fontSize: 10,
            }}
          >
            FAILED
          </span>
        );
      case ListErpUploadsStatus.SUCCESSFUL:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
            }}
          >
            SUCCESSFUL
          </span>
        );
      default:
        return <>-</>;
    }
  };

  useEffect(() => {
    const fetchBatchDetails = () => {
      setLoading(true);

      getUploadBatchDetails({
        params: {
          pageNo: currentPage,
          pageSize: 10,
          ...(erpSystemCode && { erpSystemCode }),
          entity: 'PRODUCT_MASTER',
          ...(selectedId && { erpSyncBatchId: selectedId }),
          sellerWorkspaceId,
        },
      })
        .then((response: any) => {
          const startIndex = (currentPage - 1) * pageSize;
          if (response?.data?.records?.length) {
            const mappedProducts: Product[] = response.data.records.map(
              (item: any, index: number) => ({
                sno: startIndex + index + 1,
                sku: item?.parentSku || '-',
                name: item?.name || '-',
                sellerprice: item?.productVariants_listPrice
                  ? `₹${(item.productVariants_listPrice / 100).toFixed(2)}`
                  : '-',
                status: item?.upload_status || '-',
              })
            );
            setProducts(mappedProducts);
          } else {
            setProducts([]);
          }
        })
        .catch(() => {
          setProducts([]);
        })
        .finally(() => {
          setLoading(false);
        });
    };

    fetchBatchDetails();
  }, [selectedId, erpSystemCode, sellerWorkspaceId]);

  const ListProductCall = () => {
    listErpHistoryAPI({
      workspaceId,
      params: {
        pageNo: 1,
        pageSize: 100,
        ...(erpSystemCode && { erpSystemCode }),
      },
    })
      .unwrap()
      .then((response: any) => {
        if (response?.records?.length > 0) {
          const options = response.records.map((record: any) => ({
            id: record.id,
            createdAt: new Date(record.createdAt).toLocaleString(),
          }));
          setDropdownOptions(options);
        } else {
          setDropdownOptions([]);
        }
      })
      .catch(() => {
        setDropdownOptions([]);
      });
  };

  const OnDropdownclick = () => {
    ListProductCall();
  };

  const handleDropdownChange = async (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const selectedId = e.target.value;
    setSelectedId(selectedId);
    setLoading(true);

    try {
      const response: any = await getUploadBatchDetails({
        params: {
          pageNo: 1,
          pageSize: 40,
          ...(erpSystemCode && { erpSystemCode }),
          entity: 'PRODUCT_MASTER',
          erpSyncBatchId: selectedId,
          sellerWorkspaceId,
        },
      });

      if (response?.data?.records?.length) {
        const startIndex = (currentPage - 1) * pageSize;
        const mappedProducts: Product[] = response.data.records.map(
          (item: any, index: number) => ({
            sno: startIndex + index + 1,
            sku: item?.parentSku || '-',
            name: item?.name || '-',
            sellerprice: item?.productVariants_listPrice
              ? `₹${(item.productVariants_listPrice / 100).toFixed(2)}`
              : '-',
            status: item?.upload_status || '-',
          })
        );
        setProducts(mappedProducts);
      } else {
        setProducts([]);
      }
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    ListProductCall();
  }, []);

  useEffect(() => {
    if (erpSystemCode !== 'CUSTOM') {
      setIsProductMapped(true);
    } else {
      const handleCheckCustomerMapping = async () => {
        try {
          const response = await erpColumnMapping({
            params: {
              master: 'PRODUCT_MASTER',
              workspaceId,
            },
          }).unwrap();

          setIsProductMapped(response?.isMapped === true);
        } catch (error) {
          console.error('Error fetching PRODUCT_MASTER mapping:', error);
        }
      };

      handleCheckCustomerMapping();
    }
  }, [workspaceId, erpSystemCode]);

  const handleNavigation = () => {
    navigate('/home?screen=settings');
  };

  return !isProductMapped ? (
    <div className="top_notMapped">
      <h2>Products</h2>
      <div className="customerNotMapped">
        <div className="icon_notMapped">
          <img src={ZO_SVGS.product_notMapped} />
        </div>
        <div className="notMapped_text">
          <h2>Product Masters Setup Pending</h2>
          <h3>It seems you haven’t provided column mapping for Products.</h3>
          <h3>
            Go to{' '}
            <span
              onClick={handleNavigation}
              style={{
                color: '#32A7E8',
                textDecoration: 'underline',
                cursor: 'pointer',
              }}
            >
              Settings Column Mapping
            </span>{' '}
            to set it up.
          </h3>
        </div>
      </div>
    </div>
  ) : (
    <div className="masters">
      {erpSystemCode === 'TALLY' ? (
        <div className="masters_top_sec">
          <div className="tally_logo">
            <img src={ZO_SVGS.TallyLogo} alt="Tally Logo" />
          </div>
          <div className="tallyconnect_online">
            <ul>
              <li>
                <a>
                  <span className="connecticon">connect icon</span>Tally
                  Connected
                </a>
                <span className="pipeline">|</span>
              </li>
              <li>
                <a>
                  <span className={isOnline ? 'onlineicon' : 'offlineicon'}>
                    <img
                      src={isOnline ? ZO_SVGS.Vector : ZO_SVGS.Disconnected}
                      alt={isOnline ? 'Online Icon' : 'Offline Icon'}
                    />
                  </span>
                  {isOnline ? 'Online' : 'Offline'}
                </a>
              </li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="masters_top_sec">
          <div className="custom_logo">
            <img src={ZO_SYNC_PNGS.FolderLogo} alt="Custom Logo" />
            <span>Custom Setup</span>
          </div>
          <div className="tallyconnect_online">
            <ul>
              <li>
                <a>
                  <span className="onlineicon">
                    <img src={ZO_SVGS.Vector} alt="Online Icon" />
                  </span>
                  Online
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}

      <div className="product_list_sec">
        <div className="heading">
          <div className="left">
            <p>{filteredProductRecords.length} Products Found</p>
          </div>
          <div className="filter">
            <Popup
              ref={popupRef}
              trigger={
                <div className="icons">
                  <img
                    width={50}
                    height={30}
                    src={ZO_SVGS.FilterNew}
                    alt="Filter Icon"
                  />
                </div>
              }
              position="bottom right"
              closeOnDocumentClick
              on="click"
              arrow={false}
              contentStyle={{
                borderRadius: '10px',
                padding: '15px',
                width: '250px',
                boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.2)',
              }}
            >
              <div className="popupfilter">
                <div className="popup-header">
                  <span className="filter-title">FILTERS</span>
                  <span className="clear-filters" onClick={clearFilter}>
                    Clear Filter
                  </span>
                </div>

                <div className="popup-content">
                  <label>
                    <input
                      type="radio"
                      value="successful"
                      checked={tempStatusFilter === 'successful'}
                      onChange={() => setTempStatusFilter('successful')}
                    />
                    Successful
                  </label>
                  <label>
                    <input
                      type="radio"
                      value="failed"
                      checked={tempStatusFilter === 'failed'}
                      onChange={() => setTempStatusFilter('failed')}
                    />
                    Failed
                  </label>
                </div>
                <div className="popup-footer">
                  <button className="apply-filters-btn" onClick={applyFilter}>
                    Apply Filter
                  </button>
                </div>
              </div>
            </Popup>
          </div>
          <div className="right">
            <select
              id="syncFrequency"
              value={selectedId}
              onClick={OnDropdownclick}
              onChange={handleDropdownChange}
              style={{
                backgroundImage: ZO_SVGS.ArrowDown,
              }}
            >
              {dropdownOptions.length > 0 ? (
                dropdownOptions.map((option, index) => (
                  <option key={index} value={option.id}>
                    {`ID: ${option.id} | Created At: ${option.createdAt}`}
                  </option>
                ))
              ) : (
                <option value="Loading">Loading...</option>
              )}
            </select>
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => setCurrentPage(page)}
          />
        </div>
        <div className="product_list">
          <table>
            <thead>
              <tr>
                <th style={{ paddingLeft: '20px' }}>S.No</th>
                <th>Product Name</th>
                <th>SKU</th>
                <th>Seller Price</th>
                <th>Status</th>
              </tr>
            </thead>

            {loading && (
              <tbody>
                <tr>
                  <td colSpan={5}>
                    <div className="page-loading-container">
                      <div className="loading-spinner"></div>
                    </div>
                  </td>
                </tr>
              </tbody>
            )}

            {!loading && filteredProductRecords.length > 0 && (
              <tbody>
                {filteredProductRecords.map((product, index) => (
                  <tr key={product.sku}>
                    <td style={{ paddingLeft: '20px' }}>{index + 1}</td>
                    <td style={{ fontWeight: 600 }}>{product.name}</td>
                    <td>{product.sku}</td>
                    <td>{product.sellerprice}</td>
                    <td>{getStatusTag(product.status)}</td>
                  </tr>
                ))}
              </tbody>
            )}

            {!loading && filteredProductRecords.length === 0 && (
              <tbody>
                <tr>
                  <td className="noproduct_found" colSpan={5}>
                    <span className="icon">
                      <img src={ZO_SVGS.NoProductIcon} alt="No Products" />
                    </span>
                    No products found
                  </td>
                </tr>
              </tbody>
            )}
          </table>
        </div>
      </div>
    </div>
  );
};
