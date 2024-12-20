import React, { useState, useEffect } from 'react';
import './products.scss';
import { ZO_SVGS } from '../../assets/svg';
import { ZO_SYNC_PNGS } from '../../assets/png';
import {
  getSelectedErpType,
  getUserData,
  getWorkspaceId,
  ListErpUploadsStatus,
  useAppSelector,
  useLazyGetUploadBatchUploadQuery,
  useListErpUploadsMutation,
} from '@zonofi/sync-store';

interface Product {
  sku: string;
  name: string;
  company: string;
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
  const workspace = useAppSelector(getUserData);
  const sellerWorkspaceId = workspace.workspaceId;
  const [products, setProducts] = useState<Product[]>(() => {
    const savedProducts = sessionStorage.getItem('products');
    return savedProducts ? JSON.parse(savedProducts) : [];
  });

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
            PROCESSING
          </span>
        );
      case ListErpUploadsStatus.COLUMN_MAPPING_FOUND:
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
      case ListErpUploadsStatus.ANALYSED:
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
            PROCESSING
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
            PROCESSING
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
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
            }}
          >
            PROCESSING
          </span>
        );
      case ListErpUploadsStatus.COMPLETED:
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
            PROCESSING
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
          ...(erpSystemCode && { erpSystemCode }),
          entity: 'PRODUCT_MASTER',
          ...(selectedId && { erpSyncBatchId: selectedId }),
          sellerWorkspaceId,
        },
      })
        .then((response: any) => {
          if (response?.data?.records?.length) {
            const mappedProducts: Product[] = response.data.records.map(
              (item: any) => ({
                sku: item?.parentSku || '-',
                name: item?.name || '-',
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
        pageSize: 40,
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
          ...(erpSystemCode && { erpSystemCode }),
          entity: 'PRODUCT_MASTER',
          erpSyncBatchId: selectedId,
          sellerWorkspaceId,
        },
      });

      if (response?.data?.records?.length) {
        const mappedProducts: Product[] = response.data.records.map(
          (item: any) => ({
            sku: item?.parentSku || '-',
            name: item?.name || '-',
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

  return (
    <div className="masters">
      {erpSystemCode === 'TALLY' ? (
        <div className="masters_top_sec">
          <div className="tally_logo">
            <img src={ZO_SVGS.TallyLogo} alt="Tally Logo" />
          </div>
          <div className="tallyconnect_online">
            <ul>
              <li>
                <a href="/">
                  <span className="connecticon">connect icon</span>Tally
                  Connected
                </a>
                <span className="pipeline">|</span>
              </li>
              <li>
                <a href="/">
                  <span className="onlineicon">
                    <img src={ZO_SVGS.Vector} alt="Online Icon" />
                  </span>
                  Online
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
                <a href="/">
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
            <p>{products.length} Products Found</p>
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
        </div>

        <div className="product_list">
          <table>
            <thead>
              <tr>
                <th style={{ paddingLeft: '20px' }}>S.No</th>
                <th>Product Name</th>
                <th>SKU</th>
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

            {!loading && products.length > 0 && (
              <tbody>
                {products.map((product, index) => (
                  <tr key={product.sku}>
                    <td style={{ paddingLeft: '20px' }}>{index + 1}</td>
                    <td style={{ fontWeight: 600 }}>{product.name}</td>
                    <td>{product.sku}</td>
                    <td>{getStatusTag(product.status)}</td>
                  </tr>
                ))}
              </tbody>
            )}

            {!loading && products.length === 0 && (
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
