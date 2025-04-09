import React, { useState, useEffect, useContext } from 'react';
import './CFAsTab.scss';
import { Products } from '@zonofi/seller-rtk-store';
import {
  Select,
  MenuItem,
  FormControl,
  TextField,
  Checkbox,
  Autocomplete,
} from '@mui/material';
import { ChevronDown } from 'lucide-react';
import {
  useLazyGetAllLocationsQuery,
  useAppSelector,
  getPrincipalWorkspaceDetails,
  usePostProductDetailsMutation,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, AvatarNameStatus } from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';
import Icon from 'react-native-easy-icon';

interface CFA {
  cfaCode: string;
  name: string;
  contact: string;
  phone: string;
  moq: number;
  stock: number;
  color: 'blue' | 'green' | 'orange';
}

const getRandomColor = (): 'blue' | 'green' | 'orange' => {
  const colors: ('blue' | 'green' | 'orange')[] = ['blue', 'green', 'orange'];
  return colors[Math.floor(Math.random() * colors.length)];
};

const CustomDropdownIcon = () => (
  <ChevronDown size={24} style={{ color: '#000000', marginRight: '6px' }} />
);

const commonSelectStyles = {
  height: '40px',
  '& .MuiSelect-select': {
    paddingTop: '8px',
    paddingBottom: '8px',
    color: 'black',
    fontSize: '14px',
    fontFamily: 'Segoe-UI',
  },
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: '#e5e7eb',
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: '#e5e7eb',
  },
};

const CFAsTab: React.FC<{
  data: Products;
  fetchProductDetails: () => void;
}> = ({ data, fetchProductDetails }) => {
  const [cfaSearchAPI, cfaSearchAPIResponse] = useLazyGetAllLocationsQuery();
  const [cfaSearchTerm, setCfaSearchTerm] = useState('');
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [selectedCFAs, setSelectedCFAs] = useState<any[]>(
    data?.cfaSummary || []
  );
  const [isEditing, setIsEditing] = useState(false);
  const [updateProduct] = usePostProductDetailsMutation();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const handleCfaSearch = (searchValue: string) => {
    setCfaSearchTerm(searchValue);
    cfaSearchAPI({
      workspaceId: selectedPrincipal.sellerId,
      searchKey: searchValue,
    });
  };

  useEffect(() => {
    if (selectedPrincipal?.sellerId) {
      cfaSearchAPI({
        workspaceId: selectedPrincipal.sellerId,
        searchKey: '',
      });
    }
  }, [selectedPrincipal?.sellerId]);

  const cfas = data?.cfaSummary?.map((cfa) => ({
    cfaCode: cfa.cfaCode,
    name: cfa.supplierName,
    contact: '-',
    phone: '-',
    moq: cfa.minOrderQty || 1,
    stock: 0,
    color: getRandomColor(),
  }));

  const handleButtonClick = async () => {
    if (isEditing) {
      try {
        // Get existing product details
        const existingProduct = data?.products?.[0];
        const productVariant = existingProduct?.productVariants?.[0];

        if (!productVariant) {
          throw new Error('Product variant not found');
        }

        // Create updated variant maintaining existing fields
        const updatedVariant = {
          name: productVariant.name,
          sku: productVariant.sku,
          sortOrder: productVariant.sortOrder || 0,
          shortName: productVariant.name,
          shortDescription: productVariant.shortDescription || undefined,
          taxCategoryCode: productVariant.taxCategory?.code,
          hsnCode: productVariant.hsnCode || undefined,
          baseUom: productVariant.baseUom,
          packSize: productVariant.packSize,
          minOrderQty: productVariant.minOrderQty || 1,
          maxOrderQty: productVariant.maxOrderQty,
          qtyMultiplier: productVariant.qtyMultiplier,
          grossWeight: productVariant.grossWeight,
          netWeight: productVariant.netWeight,
          volume: productVariant.volume,
          warrentyInformation: productVariant.warrentyInformation || '',
          condition: productVariant.condition,
          facets: productVariant.facets || [],
          MRP: productVariant.MRP,
          PTR: productVariant.PTR || 0,
          price: productVariant.price,
          upcCode: productVariant.upcCode,
          stock: productVariant.stock || 0,
          ZINS: productVariant.ZINS || false,
          listPrice: productVariant.listPrice || 0,
          sales: productVariant.sales || 0,
          minRemShelfLife: productVariant.minRemShelfLife,
          expiryDate: productVariant.expiryDate || '',
          manufacturingDate: productVariant.manufacturingDate || '',
          bestBeforeOrAfter: productVariant.bestBeforeOrAfter,
          bestAfter: productVariant.bestAfter,
          quantity: Number(productVariant.quantity),
          id: productVariant.id,
          // Add the new image to existing images
          //  assets: [
          //    {
          //      fileName: file.file.name,
          //      mimeType: file.file.type,
          //      sequence: productVariant.assets.length + 1,
          //      type: 'IMAGE',
          //      subType:
          //        productVariant.assets.length === 0 ? 'featured' : 'gallery',
          //      isArchived: 0,
          //      isNewAsset: 1,
          //    },
          //  ],
        };
        // Create minimal update payload
        const updateBody = {
          parentSku: productVariant.sku,
          name: productVariant.name,
          productVariants: [updatedVariant],
          productAttributes: [
            {
              baseUom: productVariant.baseUom,
              packSize: productVariant.packSize,
            },
          ],
          divisionCFACodes: selectedCFAs.map((cfa) => {
            return {
              divisionCode: data.divisionSummary[0].divisionCode,
              cfaCode: cfa.cfaCode,
              isActive: true,
              minOrderQty: cfa.minOrderQty || 1,
            };
          }),
          customFields: {},
        };

        // Update product
        await updateProduct({
          workspaceId: selectedPrincipal?.sellerId,
          body: updateBody,
        })
          .unwrap()
          .then(() => {
            fetchProductDetails();
            setIsEditing(false);
          })
          .catch((error) => {
            console.error('Failed to update CFAs:', error);
            setIsEditing(false);
          });
      } catch (error) {
        console.error('Failed to update CFAs:', error);
        setIsEditing(false);
        // alert('Failed to update CFAs');
      }
    } else {
      setIsEditing(true);
    }
  };

  const handleCfaSelect = (selectedCfaCode: string) => {
    const selectedCfa = cfaSearchAPIResponse?.data?.cfas?.find(
      (cfa) => cfa.fulfillmentLocationCode === selectedCfaCode
    );
    if (selectedCfa) {
      setSelectedCFAs([
        ...selectedCFAs,
        {
          cfaCode: selectedCfa.fulfillmentLocationCode,
          cfaId: selectedCfa.id,
          minOrderQty: 1,
          supplierName: selectedCfa.supplierName,
        },
      ]);
    }
    console.log(selectedCFAs, selectedCfa, 'selectedCfa');
  };

  const handleMoqUpdate = (moqValue: number, cfaCode: string) => {
    if (moqValue > 0) {
      setSelectedCFAs(
        selectedCFAs.map((cfa) =>
          cfa.cfaCode === cfaCode ? { ...cfa, minOrderQty: moqValue } : cfa
        )
      );
    }
  };

  const handleDeleteCfa = (cfaCode: string) => {
    setSelectedCFAs(selectedCFAs.filter((cfa) => cfa.cfaCode !== cfaCode));
  };

  return (
    <div className="cfas-tab">
      <div className="cfas-header">
        {selectedCFAs.length > 0 && (
          <>
            <p>Below are CFAs assigned to this product.</p>
          </>
        )}
      </div>
      <div className="cfa-body">
        {isEditing && (
          <Autocomplete
            disablePortal
            id="cfa-select"
            options={
              cfaSearchAPIResponse?.isFetching
                ? [{ label: '', value: '' }]
                : cfaSearchAPIResponse?.data?.cfas?.map((cfa) => ({
                    label: cfa.supplierName,
                    value: cfa.fulfillmentLocationCode,
                  })) || []
            }
            onOpen={() => handleCfaSearch('')}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Select CFA"
                inputProps={{
                  ...params.inputProps,
                  style: { fontSize: 13 },
                }}
                InputLabelProps={{
                  ...params.InputLabelProps,
                  style: { fontSize: 13 },
                }}
                InputProps={{
                  ...params.InputProps,
                  sx: { borderRadius: '10px' },
                }}
                onChange={(event) => handleCfaSearch(event.target.value)}
              />
            )}
            renderOption={(props, option) => (
              <div
                key={props.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '5px 10px',
                }}
              >
                <AvatarNameStatus
                  companyName={option.label}
                  profilePic=""
                  textOverflowLimit={40}
                  status=""
                  onClick={() => {}}
                  isHyperLink={false}
                  textStyle={{ fontSize: 13 }}
                />
                <div>
                  {selectedCFAs.some((cfa) => cfa.cfaCode === option.value) ? (
                    <span className="cfa-added-status">
                      <img src={SVGS.Approval} style={{ marginRight: 6 }} />
                      Added
                      {/* <Icon
                      name="delete"
                      type="antdesign"
                      size={14}
                      style={{ marginLeft: 6 }}
                      color="#FF4D4F"
                      onPress={() => handleDeleteCfa(option.value)}
                    /> */}
                    </span>
                  ) : (
                    <span
                      onClick={() => handleCfaSelect(option.value)}
                      className="cfa-add-button"
                      style={{ cursor: 'pointer' }}
                    >
                      + Add
                    </span>
                  )}
                </div>
              </div>
            )}
          />
        )}

        <div className="cfa-list">
          {selectedCFAs.length > 0 ? (
            selectedCFAs.map((cfa) => (
              <div key={cfa.cfaCode} className="cfa-item">
                <AvatarNameStatus
                  companyName={cfa.supplierName}
                  profilePic=""
                  textOverflowLimit={40}
                  status=""
                  isHyperLink={false}
                  onClick={() => {}}
                  rootStyle={{
                    margin: '10px 0',
                    display: 'flex',
                  }}
                />
                {isEditing ? (
                  <div
                    className="cfa-actions"
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}
                  >
                    <TextField
                      label="MOQ"
                      size="small"
                      value={cfa.minOrderQty || 0}
                      onChange={(e) =>
                        handleMoqUpdate(Number(e.target.value), cfa.cfaCode)
                      }
                      type="number"
                      sx={{ marginRight: '8px', maxWidth: 120 }}
                    />
                    {/* <Icon
                    name="delete"
                    type="antdesign"
                    size={14}
                    color="#FF4D4F"
                    onPress={() => handleDeleteCfa(cfa.cfaCode)}
                  /> */}
                  </div>
                ) : (
                  <div className="moq">
                    <div className="value">{cfa.minOrderQty}</div>
                    <div className="label">MOQ</div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div
              className="empty-state"
              style={{
                textAlign: 'center',
                padding: '32px 16px',
                color: '#6B7280',
              }}
            >
              No CFAs have been assigned to this product yet.
              {!isEditing && (
                <div>Please select divisions before adding CFAs</div>
              )}
            </div>
          )}
        </div>
        <div className="cfa-list">
          {selectedCFAs.length > 0 ? (
            selectedCFAs.map((cfa) => (
              <div key={cfa.cfaCode} className="cfa-item">
                <AvatarNameStatus
                  companyName={cfa.supplierName}
                  profilePic=""
                  textOverflowLimit={40}
                  status=""
                  isHyperLink={false}
                  onClick={() => {}}
                  rootStyle={{
                    margin: '10px 0',
                    display: 'flex',
                  }}
                />
                {isEditing ? (
                  <div
                    className="cfa-actions"
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}
                  >
                    <TextField
                      label="MOQ"
                      size="small"
                      value={cfa.minOrderQty || 0}
                      onChange={(e) =>
                        handleMoqUpdate(Number(e.target.value), cfa.cfaCode)
                      }
                      type="number"
                      sx={{ marginRight: '8px', maxWidth: 120 }}
                    />
                    {/* <Icon
                    name="delete"
                    type="antdesign"
                    size={14}
                    color="#FF4D4F"
                    onPress={() => handleDeleteCfa(cfa.cfaCode)}
                  /> */}
                  </div>
                ) : (
                  <div className="moq">
                    <div className="value">{cfa.minOrderQty}</div>
                    <div className="label">MOQ</div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div
              className="empty-state"
              style={{
                textAlign: 'center',
                padding: '32px 16px',
                color: '#6B7280',
              }}
            >
              No CFAs have been assigned to this product yet.
              {!isEditing && (
                <div>Please select divisions before adding CFAs</div>
              )}
            </div>
          )}
        </div>
        <div className="cfa-list">
          {selectedCFAs.length > 0 ? (
            selectedCFAs.map((cfa) => (
              <div key={cfa.cfaCode} className="cfa-item">
                <AvatarNameStatus
                  companyName={cfa.supplierName}
                  profilePic=""
                  textOverflowLimit={40}
                  status=""
                  isHyperLink={false}
                  onClick={() => {}}
                  rootStyle={{
                    margin: '10px 0',
                    display: 'flex',
                  }}
                />
                {isEditing ? (
                  <div
                    className="cfa-actions"
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}
                  >
                    <TextField
                      label="MOQ"
                      size="small"
                      value={cfa.minOrderQty || 0}
                      onChange={(e) =>
                        handleMoqUpdate(Number(e.target.value), cfa.cfaCode)
                      }
                      type="number"
                      sx={{ marginRight: '8px', maxWidth: 120 }}
                    />
                    {/* <Icon
                    name="delete"
                    type="antdesign"
                    size={14}
                    color="#FF4D4F"
                    onPress={() => handleDeleteCfa(cfa.cfaCode)}
                  /> */}
                  </div>
                ) : (
                  <div className="moq">
                    <div className="value">{cfa.minOrderQty}</div>
                    <div className="label">MOQ</div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div
              className="empty-state"
              style={{
                textAlign: 'center',
                padding: '32px 16px',
                color: '#6B7280',
              }}
            >
              No CFAs have been assigned to this product yet.
              {!isEditing && (
                <div>Please select divisions before adding CFAs</div>
              )}
            </div>
          )}
        </div>
        <div className="cfa-list">
          {selectedCFAs.length > 0 ? (
            selectedCFAs.map((cfa) => (
              <div key={cfa.cfaCode} className="cfa-item">
                <AvatarNameStatus
                  companyName={cfa.supplierName}
                  profilePic=""
                  textOverflowLimit={40}
                  status=""
                  isHyperLink={false}
                  onClick={() => {}}
                  rootStyle={{
                    margin: '10px 0',
                    display: 'flex',
                  }}
                />
                {isEditing ? (
                  <div
                    className="cfa-actions"
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}
                  >
                    <TextField
                      label="MOQ"
                      size="small"
                      value={cfa.minOrderQty || 0}
                      onChange={(e) =>
                        handleMoqUpdate(Number(e.target.value), cfa.cfaCode)
                      }
                      type="number"
                      sx={{ marginRight: '8px', maxWidth: 120 }}
                    />
                    {/* <Icon
                    name="delete"
                    type="antdesign"
                    size={14}
                    color="#FF4D4F"
                    onPress={() => handleDeleteCfa(cfa.cfaCode)}
                  /> */}
                  </div>
                ) : (
                  <div className="moq">
                    <div className="value">{cfa.minOrderQty}</div>
                    <div className="label">MOQ</div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div
              className="empty-state"
              style={{
                textAlign: 'center',
                padding: '32px 16px',
                color: '#6B7280',
              }}
            >
              No CFAs have been assigned to this product yet.
              {!isEditing && (
                <div>Please select divisions before adding CFAs</div>
              )}
            </div>
          )}
        </div>
        <div className="cfa-list">
          {selectedCFAs.length > 0 ? (
            selectedCFAs.map((cfa) => (
              <div key={cfa.cfaCode} className="cfa-item">
                <AvatarNameStatus
                  companyName={cfa.supplierName}
                  profilePic=""
                  textOverflowLimit={40}
                  status=""
                  isHyperLink={false}
                  onClick={() => {}}
                  rootStyle={{
                    margin: '10px 0',
                    display: 'flex',
                  }}
                />
                {isEditing ? (
                  <div
                    className="cfa-actions"
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}
                  >
                    <TextField
                      label="MOQ"
                      size="small"
                      value={cfa.minOrderQty || 0}
                      onChange={(e) =>
                        handleMoqUpdate(Number(e.target.value), cfa.cfaCode)
                      }
                      type="number"
                      sx={{ marginRight: '8px', maxWidth: 120 }}
                    />
                    {/* <Icon
                    name="delete"
                    type="antdesign"
                    size={14}
                    color="#FF4D4F"
                    onPress={() => handleDeleteCfa(cfa.cfaCode)}
                  /> */}
                  </div>
                ) : (
                  <div className="moq">
                    <div className="value">{cfa.minOrderQty}</div>
                    <div className="label">MOQ</div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div
              className="empty-state"
              style={{
                textAlign: 'center',
                padding: '32px 16px',
                color: '#6B7280',
              }}
            >
              No CFAs have been assigned to this product yet.
              {!isEditing && (
                <div>Please select divisions before adding CFAs</div>
              )}
            </div>
          )}
        </div>
        <div className="cfa-list">
          {selectedCFAs.length > 0 ? (
            selectedCFAs.map((cfa) => (
              <div key={cfa.cfaCode} className="cfa-item">
                <AvatarNameStatus
                  companyName={cfa.supplierName}
                  profilePic=""
                  textOverflowLimit={40}
                  status=""
                  isHyperLink={false}
                  onClick={() => {}}
                  rootStyle={{
                    margin: '10px 0',
                    display: 'flex',
                  }}
                />
                {isEditing ? (
                  <div
                    className="cfa-actions"
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}
                  >
                    <TextField
                      label="MOQ"
                      size="small"
                      value={cfa.minOrderQty || 0}
                      onChange={(e) =>
                        handleMoqUpdate(Number(e.target.value), cfa.cfaCode)
                      }
                      type="number"
                      sx={{ marginRight: '8px', maxWidth: 120 }}
                    />
                    {/* <Icon
                    name="delete"
                    type="antdesign"
                    size={14}
                    color="#FF4D4F"
                    onPress={() => handleDeleteCfa(cfa.cfaCode)}
                  /> */}
                  </div>
                ) : (
                  <div className="moq">
                    <div className="value">{cfa.minOrderQty}</div>
                    <div className="label">MOQ</div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div
              className="empty-state"
              style={{
                textAlign: 'center',
                padding: '32px 16px',
                color: '#6B7280',
              }}
            >
              No CFAs have been assigned to this product yet.
              {!isEditing && (
                <div>Please select divisions before adding CFAs</div>
              )}
            </div>
          )}
        </div>
        <div className="cfa-list">
          {selectedCFAs.length > 0 ? (
            selectedCFAs.map((cfa) => (
              <div key={cfa.cfaCode} className="cfa-item">
                <AvatarNameStatus
                  companyName={cfa.supplierName}
                  profilePic=""
                  textOverflowLimit={40}
                  status=""
                  isHyperLink={false}
                  onClick={() => {}}
                  rootStyle={{
                    margin: '10px 0',
                    display: 'flex',
                  }}
                />
                {isEditing ? (
                  <div
                    className="cfa-actions"
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}
                  >
                    <TextField
                      label="MOQ"
                      size="small"
                      value={cfa.minOrderQty || 0}
                      onChange={(e) =>
                        handleMoqUpdate(Number(e.target.value), cfa.cfaCode)
                      }
                      type="number"
                      sx={{ marginRight: '8px', maxWidth: 120 }}
                    />
                    {/* <Icon
                    name="delete"
                    type="antdesign"
                    size={14}
                    color="#FF4D4F"
                    onPress={() => handleDeleteCfa(cfa.cfaCode)}
                  /> */}
                  </div>
                ) : (
                  <div className="moq">
                    <div className="value">{cfa.minOrderQty}</div>
                    <div className="label">MOQ</div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div
              className="empty-state"
              style={{
                textAlign: 'center',
                padding: '32px 16px',
                color: '#6B7280',
              }}
            >
              No CFAs have been assigned to this product yet.
              {!isEditing && (
                <div>Please select divisions before adding CFAs</div>
              )}
            </div>
          )}
        </div>
        <div className="cfa-list">
          {selectedCFAs.length > 0 ? (
            selectedCFAs.map((cfa) => (
              <div key={cfa.cfaCode} className="cfa-item">
                <AvatarNameStatus
                  companyName={cfa.supplierName}
                  profilePic=""
                  textOverflowLimit={40}
                  status=""
                  isHyperLink={false}
                  onClick={() => {}}
                  rootStyle={{
                    margin: '10px 0',
                    display: 'flex',
                  }}
                />
                {isEditing ? (
                  <div
                    className="cfa-actions"
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}
                  >
                    <TextField
                      label="MOQ"
                      size="small"
                      value={cfa.minOrderQty || 0}
                      onChange={(e) =>
                        handleMoqUpdate(Number(e.target.value), cfa.cfaCode)
                      }
                      type="number"
                      sx={{ marginRight: '8px', maxWidth: 120 }}
                    />
                    {/* <Icon
                    name="delete"
                    type="antdesign"
                    size={14}
                    color="#FF4D4F"
                    onPress={() => handleDeleteCfa(cfa.cfaCode)}
                  /> */}
                  </div>
                ) : (
                  <div className="moq">
                    <div className="value">{cfa.minOrderQty}</div>
                    <div className="label">MOQ</div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div
              className="empty-state"
              style={{
                textAlign: 'center',
                padding: '32px 16px',
                color: '#6B7280',
              }}
            >
              No CFAs have been assigned to this product yet.
              {!isEditing && (
                <div>Please select divisions before adding CFAs</div>
              )}
            </div>
          )}
        </div>
        <div className="cfa-list">
          {selectedCFAs.length > 0 ? (
            selectedCFAs.map((cfa) => (
              <div key={cfa.cfaCode} className="cfa-item">
                <AvatarNameStatus
                  companyName={cfa.supplierName}
                  profilePic=""
                  textOverflowLimit={40}
                  status=""
                  isHyperLink={false}
                  onClick={() => {}}
                  rootStyle={{
                    margin: '10px 0',
                    display: 'flex',
                  }}
                />
                {isEditing ? (
                  <div
                    className="cfa-actions"
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}
                  >
                    <TextField
                      label="MOQ"
                      size="small"
                      value={cfa.minOrderQty || 0}
                      onChange={(e) =>
                        handleMoqUpdate(Number(e.target.value), cfa.cfaCode)
                      }
                      type="number"
                      sx={{ marginRight: '8px', maxWidth: 120 }}
                    />
                    {/* <Icon
                    name="delete"
                    type="antdesign"
                    size={14}
                    color="#FF4D4F"
                    onPress={() => handleDeleteCfa(cfa.cfaCode)}
                  /> */}
                  </div>
                ) : (
                  <div className="moq">
                    <div className="value">{cfa.minOrderQty}</div>
                    <div className="label">MOQ</div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div
              className="empty-state"
              style={{
                textAlign: 'center',
                padding: '32px 16px',
                color: '#6B7280',
              }}
            >
              No CFAs have been assigned to this product yet.
              {!isEditing && (
                <div>Please select divisions before adding CFAs</div>
              )}
            </div>
          )}
        </div>
        <div className="cfa-list">
          {selectedCFAs.length > 0 ? (
            selectedCFAs.map((cfa) => (
              <div key={cfa.cfaCode} className="cfa-item">
                <AvatarNameStatus
                  companyName={cfa.supplierName}
                  profilePic=""
                  textOverflowLimit={40}
                  status=""
                  isHyperLink={false}
                  onClick={() => {}}
                  rootStyle={{
                    margin: '10px 0',
                    display: 'flex',
                  }}
                />
                {isEditing ? (
                  <div
                    className="cfa-actions"
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}
                  >
                    <TextField
                      label="MOQ"
                      size="small"
                      value={cfa.minOrderQty || 0}
                      onChange={(e) =>
                        handleMoqUpdate(Number(e.target.value), cfa.cfaCode)
                      }
                      type="number"
                      sx={{ marginRight: '8px', maxWidth: 120 }}
                    />
                    {/* <Icon
                    name="delete"
                    type="antdesign"
                    size={14}
                    color="#FF4D4F"
                    onPress={() => handleDeleteCfa(cfa.cfaCode)}
                  /> */}
                  </div>
                ) : (
                  <div className="moq">
                    <div className="value">{cfa.minOrderQty}</div>
                    <div className="label">MOQ</div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div
              className="empty-state"
              style={{
                textAlign: 'center',
                padding: '32px 16px',
                color: '#6B7280',
              }}
            >
              No CFAs have been assigned to this product yet.
              {!isEditing && (
                <div>Please select divisions before adding CFAs</div>
              )}
            </div>
          )}
        </div>
        <div className="cfa-list">
          {selectedCFAs.length > 0 ? (
            selectedCFAs.map((cfa) => (
              <div key={cfa.cfaCode} className="cfa-item">
                <AvatarNameStatus
                  companyName={cfa.supplierName}
                  profilePic=""
                  textOverflowLimit={40}
                  status=""
                  isHyperLink={false}
                  onClick={() => {}}
                  rootStyle={{
                    margin: '10px 0',
                    display: 'flex',
                  }}
                />
                {isEditing ? (
                  <div
                    className="cfa-actions"
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}
                  >
                    <TextField
                      label="MOQ"
                      size="small"
                      value={cfa.minOrderQty || 0}
                      onChange={(e) =>
                        handleMoqUpdate(Number(e.target.value), cfa.cfaCode)
                      }
                      type="number"
                      sx={{ marginRight: '8px', maxWidth: 120 }}
                    />
                    {/* <Icon
                    name="delete"
                    type="antdesign"
                    size={14}
                    color="#FF4D4F"
                    onPress={() => handleDeleteCfa(cfa.cfaCode)}
                  /> */}
                  </div>
                ) : (
                  <div className="moq">
                    <div className="value">{cfa.minOrderQty}</div>
                    <div className="label">MOQ</div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div
              className="empty-state"
              style={{
                textAlign: 'center',
                padding: '32px 16px',
                color: '#6B7280',
              }}
            >
              No CFAs have been assigned to this product yet.
              {!isEditing && (
                <div>Please select divisions before adding CFAs</div>
              )}
            </div>
          )}
        </div>
        <div className="cfa-list">
          {selectedCFAs.length > 0 ? (
            selectedCFAs.map((cfa) => (
              <div key={cfa.cfaCode} className="cfa-item">
                <AvatarNameStatus
                  companyName={cfa.supplierName}
                  profilePic=""
                  textOverflowLimit={40}
                  status=""
                  isHyperLink={false}
                  onClick={() => {}}
                  rootStyle={{
                    margin: '10px 0',
                    display: 'flex',
                  }}
                />
                {isEditing ? (
                  <div
                    className="cfa-actions"
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}
                  >
                    <TextField
                      label="MOQ"
                      size="small"
                      value={cfa.minOrderQty || 0}
                      onChange={(e) =>
                        handleMoqUpdate(Number(e.target.value), cfa.cfaCode)
                      }
                      type="number"
                      sx={{ marginRight: '8px', maxWidth: 120 }}
                    />
                    {/* <Icon
                    name="delete"
                    type="antdesign"
                    size={14}
                    color="#FF4D4F"
                    onPress={() => handleDeleteCfa(cfa.cfaCode)}
                  /> */}
                  </div>
                ) : (
                  <div className="moq">
                    <div className="value">{cfa.minOrderQty}</div>
                    <div className="label">MOQ</div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div
              className="empty-state"
              style={{
                textAlign: 'center',
                padding: '32px 16px',
                color: '#6B7280',
              }}
            >
              No CFAs have been assigned to this product yet.
              {!isEditing && (
                <div>Please select divisions before adding CFAs</div>
              )}
            </div>
          )}
        </div>
        <div className="cfa-list">
          {selectedCFAs.length > 0 ? (
            selectedCFAs.map((cfa) => (
              <div key={cfa.cfaCode} className="cfa-item">
                <AvatarNameStatus
                  companyName={cfa.supplierName}
                  profilePic=""
                  textOverflowLimit={40}
                  status=""
                  isHyperLink={false}
                  onClick={() => {}}
                  rootStyle={{
                    margin: '10px 0',
                    display: 'flex',
                  }}
                />
                {isEditing ? (
                  <div
                    className="cfa-actions"
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}
                  >
                    <TextField
                      label="MOQ"
                      size="small"
                      value={cfa.minOrderQty || 0}
                      onChange={(e) =>
                        handleMoqUpdate(Number(e.target.value), cfa.cfaCode)
                      }
                      type="number"
                      sx={{ marginRight: '8px', maxWidth: 120 }}
                    />
                    {/* <Icon
                    name="delete"
                    type="antdesign"
                    size={14}
                    color="#FF4D4F"
                    onPress={() => handleDeleteCfa(cfa.cfaCode)}
                  /> */}
                  </div>
                ) : (
                  <div className="moq">
                    <div className="value">{cfa.minOrderQty}</div>
                    <div className="label">MOQ</div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div
              className="empty-state"
              style={{
                textAlign: 'center',
                padding: '32px 16px',
                color: '#6B7280',
              }}
            >
              No CFAs have been assigned to this product yet.
              {!isEditing && (
                <div>Please select divisions before adding CFAs</div>
              )}
            </div>
          )}
        </div>
        <div className="cfa-list">
          {selectedCFAs.length > 0 ? (
            selectedCFAs.map((cfa) => (
              <div key={cfa.cfaCode} className="cfa-item">
                <AvatarNameStatus
                  companyName={cfa.supplierName}
                  profilePic=""
                  textOverflowLimit={40}
                  status=""
                  isHyperLink={false}
                  onClick={() => {}}
                  rootStyle={{
                    margin: '10px 0',
                    display: 'flex',
                  }}
                />
                {isEditing ? (
                  <div
                    className="cfa-actions"
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}
                  >
                    <TextField
                      label="MOQ"
                      size="small"
                      value={cfa.minOrderQty || 0}
                      onChange={(e) =>
                        handleMoqUpdate(Number(e.target.value), cfa.cfaCode)
                      }
                      type="number"
                      sx={{ marginRight: '8px', maxWidth: 120 }}
                    />
                    {/* <Icon
                    name="delete"
                    type="antdesign"
                    size={14}
                    color="#FF4D4F"
                    onPress={() => handleDeleteCfa(cfa.cfaCode)}
                  /> */}
                  </div>
                ) : (
                  <div className="moq">
                    <div className="value">{cfa.minOrderQty}</div>
                    <div className="label">MOQ</div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div
              className="empty-state"
              style={{
                textAlign: 'center',
                padding: '32px 16px',
                color: '#6B7280',
              }}
            >
              No CFAs have been assigned to this product yet.
              {!isEditing && (
                <div>Please select divisions before adding CFAs</div>
              )}
            </div>
          )}
        </div>
        {data?.divisionSummary?.length > 0 && (
          <button className="edit-button" onClick={handleButtonClick}>
            <span className="edit-icon">✎</span>
            {isEditing ? 'Save' : 'Add/ Update CFAs'}
          </button>
        )}
      </div>
    </div>
  );
};

export default CFAsTab;
