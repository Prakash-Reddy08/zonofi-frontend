import React, { useState, useEffect } from "react";
import "./products.scss";
import { ZO_SVGS } from "../../assets/svg";
import { ZO_SYNC_PNGS } from "../../assets/png";
import {
  getSelectedErpType,
  getUserData,
  getWorkspaceId,
  ListProductUploadStatus,
  useAppSelector,
  useLazyGetUploadBatchUploadQuery,
  useListErpUploadsMutation,
} from "@zonofi/sync-store";

interface Product {
  sku: string;
  name: string;
  company: string;
  status: string;
}

export const Products = () => {
  const [syncFrequency, setSyncFrequency] = useState<string>("Todays Sync");
  const [listErpHistoryAPI, listErpHistoryAPIResponse] = useListErpUploadsMutation();
  const [getUploadBatchDetails, ResUploadBatchDetails] = useLazyGetUploadBatchUploadQuery();
  const [loading, setLoading] = useState<boolean>(false);
  const [dropdownOptions, setDropdownOptions] = useState([]);
  const [selectedId, setSelectedId] = useState<string>('');
  const [products, setProducts] = useState<Product[]>([]);

  const workspaceId = useAppSelector(getWorkspaceId);
  const erpSystemCode = useAppSelector(getSelectedErpType);
  const workspace = useAppSelector(getUserData);
  const sellerWorkspaceId = workspace.workspaceId;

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

  const handleDropdownChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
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
        const mappedProducts: Product[] = response.data.records.map((item: any) => ({
          sku: item?.mapping_suggested?.[0]?.sku || 'N/A',
          name: item?.name || 'N/A',
          company: item?.CompanyName || item?.companyCode,
          status: item?.mapping_status || 'N/A',
        }));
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
                  <span className="connecticon">connect icon</span>Tally Connected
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
                  <span className="connecticon">connect icon</span>Tally Connected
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
      )}
      <div className="product_list_sec">
        <div className="heading">
          <div className="left">
            {loading ? (
              <p>No products found</p>
            ) : products.length > 0 ? (
              <p>{products.length} products found</p>
            ) : (
              <p>No products found</p>
            )}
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
                    {`ID: ${option.id} | Created At: ${new Date(option.createdAt).toLocaleString()}`}
                  </option>
                ))
              ) : (
                <option value="Loading">Loading...</option>
              )}
            </select>
          </div>
        </div>
        <div className="product_list">
          {loading ? (
            <p style={{textAlign : "center", color:"#2abb7f", fontWeight:"bold", fontSize:"20px"}}>Getting products...</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th style={{ paddingLeft: '20px' }}>S.No</th>
                  <th>Company</th>
                  <th>Product Name</th>
                  <th>SKU</th>
                  <th>Status</th>
                </tr>
              </thead>
              {products.length > 0 ? (
                <tbody>
                  {products.map((product, index) => (
                    <tr key={product.sku}>
                      <td style={{ paddingLeft: '20px' }}>{index + 1}</td>
                      <td>
                        {product.company}
                        {/* {product.status === "Failed" && (
                        <span className="error-message failed">Could not process this record</span>
                      )} */}
                      </td>
                      <td style={{ fontWeight: 600 }}>{product.name}</td>
                      <td>{product.sku}</td>
                      <td>
                        <div className={`status ${product.status.toLowerCase()}`}>{product.status}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              ) : (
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
          )}
        </div>
      </div>
    </div>
  );
};
