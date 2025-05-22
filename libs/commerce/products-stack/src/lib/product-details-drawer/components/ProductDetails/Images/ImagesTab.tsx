import React, { useState, useRef, useEffect } from 'react';
import {
  GripVertical,
  MoreVertical,
  Play,
  Eye,
  RotateCw,
  Trash2,
  Upload,
  Link2,
} from 'lucide-react';
import './ImagesTab.scss';
import noProductImage from './no-product-image.png';
import {
  getWorkspaceId,
  useUploadWorkspaceDocumentsMutation,
  useAppSelector,
  Products,
  usePostProductDetailsMutation,
  getPrincipalWorkspaceDetails,
  getActiveTourTooltipIndex,
  getIsTourActive,
} from '@zonofi/seller-rtk-store';
import { UploadToS3, FileUploadOutput } from '@zonofi/common';
import {
  CustomSvg,
  getDocumentAsync,
  getFileInfo,
  getFileType,
  SHARED_SVGS,
  useOuterClick,
} from '@zonofi/shared';
import { Button, Menu, MenuItem, Dialog, DialogContent } from '@mui/material';
import { SVGS } from '@zonofi/commerce-design-system';
import { ZoButton } from '@zonofi/zo-components';

interface ProductImagesProps {
  images: any[];
  data: Products;
  fetchProductDetails: () => void;
  productId?: number;
}

interface MediaItem {
  id: string;
  name: string;
  type: 'image' | 'video';
  size: string;
  url?: string;
  isMain?: boolean;
  source?: string;
}

const ImagesTab: React.FC<ProductImagesProps> = ({
  images,
  data,
  fetchProductDetails,
  productId,
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const isTourActive = useAppSelector(getIsTourActive);
  const currentTourStepIndex = useAppSelector(getActiveTourTooltipIndex);

  const showEmptyState =
    data?.products?.[0]?.productVariants?.[0]?.assets?.length === 0;

  const [isFileError, setIsFileError] = useState<boolean>(false);

  const [mediaItems] = useState<MediaItem[]>([
    {
      id: '1',
      name: 'Product image 1.jpg',
      type: 'image',
      size: '1.3 MB',
      url: 'https://via.placeholder.com/40',
      isMain: true,
    },
    {
      id: '2',
      name: 'Product image 2.jpg',
      type: 'image',
      size: '1.3 MB',
      url: 'https://via.placeholder.com/40',
    },
    {
      id: '3',
      name: 'Product image 3.jpg',
      type: 'image',
      size: '1.3 MB',
      url: 'https://via.placeholder.com/40',
    },
    {
      id: '4',
      name: 'Product image 4.jpg',
      type: 'image',
      size: '1.3 MB',
      url: 'https://via.placeholder.com/40',
    },
    {
      id: '5',
      name: 'Product image 5.jpg',
      type: 'image',
      size: '1.3 MB',
      url: 'https://via.placeholder.com/40',
    },
    {
      id: '6',
      name: 'Product image 6.jpg',
      type: 'image',
      size: '1.3 MB',
      url: 'https://via.placeholder.com/40',
    },
    {
      id: '7',
      name: 'Product video.mp4',
      type: 'video',
      size: '1.3 MB',
      source:
        'https://www.amazon.in/xyz/1985a93866354ab59d0d1fbdf493967/products',
    },
  ]);

  const [activeMenu, setActiveMenu] = React.useState<string | null>(null);
  const [showAddMediaMenu, setShowAddMediaMenu] = React.useState(false);
  const [file, setFile] = useState<FileUploadOutput>();
  const [isUploading, setIsUploading] = useState(false);
  const [reuploading, setReuploading] = useState(false);
  const [reuploadSequenceNo, setReuploadSequenceNo] = useState<number>(0);
  const [updateProduct, updateProductResponse] =
    usePostProductDetailsMutation();

  const workspaceId = useAppSelector(getWorkspaceId);

  const [getPresignedUrl, getPresignedUrlResponse] =
    useUploadWorkspaceDocumentsMutation();

  const handleFileSelect = async () => {
    const result = await getDocumentAsync({
      type: 'image/jpeg,image/jpg,image/png',
      multiple: true,
    });

    if (result && result.type === 'success' && result.output) {
      console.log('File received : ', result);
      setIsUploading(true);
      const imageFile = result.output[0]; // Handle first file for now
      setFile(imageFile);

      // Remove file extension from the name
      const fileNameWithoutExtension = imageFile.file.name.replace(
        /\.[^/.]+$/,
        ''
      );

      const fileExtensionFromFileName = imageFile.file.name.split('.').pop();

      getPresignedUrl({
        documentType: 'products',
        mimeType:
          fileExtensionFromFileName === 'jpg'
            ? 'image/jpg'
            : imageFile?.file.type,
        entityId: fileNameWithoutExtension,
        workspaceId: workspaceId,
      });
    }
  };

  const handleUploadClick = () => {
    handleFileSelect();
  };

  const onUploadFile = async ({
    presignedUrl,
    uploadType,
    sequenceNo,
  }: {
    presignedUrl: string;
    uploadType: 'new_upload' | 'delete_upload' | 'reupload';
    sequenceNo?: number;
  }) => {
    // if (!file) return;

    console.log('uploadType', uploadType, ' File : ', file);
    const uploadFile = {
      type: file?.file?.type,
      uri: file?.uri,
    };

    if (uploadType !== 'delete_upload') {
      //@ts-ignore
      await UploadToS3(presignedUrl, uploadFile);
    }

    try {
      //@ts-ignore

      // Get existing product details from response
      const existingProduct = data?.products?.[0];
      const productVariant = existingProduct?.productVariants?.[0];

      if (!productVariant) {
        throw new Error('Product variant not found');
      }
      const fileExtensionFromFileName = file?.file?.name.split('.').pop();
      let assets: any[] = [];
      if (uploadType === 'new_upload') {
        assets = [
          {
            fileName: file?.file?.name,
            mimeType:
              fileExtensionFromFileName === 'jpg'
                ? 'image/jpg'
                : file?.file?.type,
            sequence: productVariant.assets.length + 1,
            type: 'IMAGE',
            subType:
              data?.products?.[0]?.productVariants?.[0]?.assets?.length === 0
                ? 'featured'
                : 'gallery',
            isArchive: 0,
            isNewAsset: 1,
          },
        ];
      } else if (uploadType === 'delete_upload') {
        const toBeDeletedAsset = productVariant.assets.find(
          (asset) => asset.sequenceNo === sequenceNo
        );
        assets = [
          {
            fileName: toBeDeletedAsset?.filename,
            // mimeType: toBeDeletedAsset?.,
            sequence: toBeDeletedAsset?.sequenceNo,
            type: 'IMAGE',
            subType: toBeDeletedAsset?.subType,
            isArchive: 1,
            isNewAsset: 0,
          },
        ];
      } else if (uploadType === 'reupload') {
        const toBeReuploadedAsset = productVariant.assets.find(
          (asset) => asset.sequenceNo === reuploadSequenceNo
        );
        const highestSequence = Math.max(
          0,
          ...productVariant.assets.map((asset) => asset.sequenceNo || 0)
        );
        assets = [
          {
            fileName: toBeReuploadedAsset?.filename,
            mimeType:
              fileExtensionFromFileName === 'jpg'
                ? 'image/jpg'
                : file?.file.type,
            sequence: highestSequence + 1,
            type: 'IMAGE',
            subType:
              data?.products?.[0]?.productVariants?.[0]?.assets?.length === 1
                ? 'featured'
                : 'gallery',
            isArchive: 0,
            isNewAsset: 0,
          },
        ];
      }

      const updatedVariant = {
        name: productVariant.name,
        sku: productVariant.sku,
        sortOrder: productVariant.sortOrder || 0,
        shortName: productVariant.name,
        shortDescription: productVariant.shortDescription,
        taxCategoryCode: productVariant.taxCategory?.name,
        hsnCode: productVariant.hsnCode,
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
        assets: assets,
        expiryDate: productVariant.expiryDate || '',
        manufacturingDate: productVariant.manufacturingDate || '',
        bestBeforeOrAfter: productVariant.bestBeforeOrAfter,
        bestAfter: productVariant.bestAfter,
        quantity: Number(productVariant.quantity),
        id: productVariant.id,
        // Add the new image to existing images
      };

      // Create minimal update payload with just the images
      const updateBody = {
        parentSku: productVariant.sku,
        name: productVariant.name,
        id: existingProduct?.id,
        productVariants: [updatedVariant],
        productAttributes: [
          {
            baseUom: productVariant.baseUom,
            packSize: productVariant.packSize,
          },
        ],
        divisionCFACodes: [],
        customFields: {},
      };

      // Update product
      await updateProduct({
        workspaceId: selectedPrincipal?.sellerId,
        body: updateBody,
      })
        .unwrap()
        .then(() => {
          // setShowEmptyState(false);
          fetchProductDetails();
          setReuploading(false);
          setReuploadSequenceNo(0);
        });

      // dispatch(
      //   showToast({
      //     message: 'Product image updated successfully!',
      //     type: ErrorVariants.SUCCESS,
      //     canDisplay: true,
      //     responseStatus: 'Success',
      //   })
      // );

      // if (onSuccess) {
      //   onSuccess();
      // }
    } catch (error: any) {
      console.error('Upload failed:', error);
    } finally {
      setIsUploading(false);
    }
  };

  React.useEffect(() => {
    if (getPresignedUrlResponse?.isSuccess && getPresignedUrlResponse?.data) {
      const { presignedUrl } = getPresignedUrlResponse.data;
      console.log('success in file uploade : ', getPresignedUrlResponse.data);
      onUploadFile({
        presignedUrl,
        uploadType: reuploading ? 'reupload' : 'new_upload',
        sequenceNo: reuploadSequenceNo,
      });
    }
    if (getPresignedUrlResponse?.isError) {
      console.error(
        'error getting presigned url : ',
        getPresignedUrlResponse?.error
      );
      setIsFileError(true);
    }
  }, [getPresignedUrlResponse]);

  const emptyStateRender = () => {
    return (
      <div className="empty-state-container">
        <img
          src={SVGS.NoProductSVG}
          alt="No images"
          className="empty-state-illustration"
          width={140}
          height={140}
        />
        <h2 className="empty-state-title">No Product Images Yet</h2>
        <p className="empty-state-description">
          Add images to showcase your product and help customers get a better
          look.
        </p>

        <div className="dropdown-wrapper">
          {!isFileError && (
            <p
              className="primary-font-regular"
              style={{
                fontSize: '12px',
                color: '#000000',
                marginTop: '0px',
              }}
            >
              Accepted file formats <b>JPEG, PNG</b>
            </p>
          )}
          <button
            className="add-image-btn"
            onClick={(e) => {
              // setShowEmptyState(false);
              e.preventDefault();
              ![2, 3].includes(currentTourStepIndex) &&
                (() => {
                  //   setIsDropdownOpen(!isDropdownOpen);
                  handleUploadClick();
                })();
            }}
          >
            <img src={SVGS.AddImage} alt="Add" />
            Add Images
          </button>

          {/* {isDropdownOpen && (
            <div className="dropdown-menu">
              <button className="menu-item" onClick={handleUploadClick}>
                <img src={SVGS.AddImage} alt="Add" />
                Upload Image
              </button>
              <button className="menu-item">
                <Link2 size={18} />
                Add Video Link
              </button>
            </div>
          )} */}
          {isFileError && (
            <p
              className="primary-font-regular"
              style={{
                color: 'red',
                fontSize: '12px',
              }}
            >
              <b>Invalid file format </b>Please upload JPEG/PNG format images
            </p>
          )}
        </div>
      </div>
    );
  };
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const handlePreviewImage = (imageUrl: string) => {
    setPreviewImage(imageUrl);
  };

  const handleClosePreview = () => {
    setPreviewImage(null);
  };

  const getImagesTabListActions = (item: any) => {
    return [
      {
        icon: SHARED_SVGS.EyeSvg,
        text: 'View Image',
        onClick: () => handlePreviewImage(item.redirectUrl),
        fontColor: 'black',
      },
      {
        icon: SHARED_SVGS.DeleteIconRed,
        text: 'Delete',
        onClick: () => {
          onUploadFile({
            presignedUrl: item?.redirectUrl,
            uploadType: 'delete_upload',
            sequenceNo: item?.sequenceNo,
          });
        },
        fontColor: 'black',
      },
    ];
  };

  const RenderImages: React.FC<{ getImagesTabListActions: any }> = ({
    getImagesTabListActions,
  }) => {
    const images = data?.products?.[0]?.productVariants?.[0]?.assets;

    const [kebabMenuOpen, setKebabMenuOpen] = useState<boolean>(false);
    const [kebabMenuHovered, setKebabMenuHovered] = useState<string | null>(
      null
    );
    const [hoveredItemIndex, setHoveredItemIndex] = useState<number | null>(
      null
    );

    const [menuPos, setMenuPos] = useState<{ x: number; y: number } | null>(
      null
    );

    const menuRef = useRef<HTMLDivElement>(null);
    const menuListRef = useOuterClick((event) => {
      if ((event.target as Element).closest('.kebab-menu-list-ref')) return;
      setKebabMenuOpen(false);
    });

    const handleKebabClick = (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setMenuPos({ x: e.clientX, y: e.clientY });
      setKebabMenuOpen(true);
    };

    useEffect(() => {
      console.log(
        'menuPos',
        menuPos,
        ' kebabMenuOpen : ',
        kebabMenuOpen,
        ' right : ',
        window.innerWidth -
          (menuRef?.current?.getBoundingClientRect()?.left || 0)
      );
    }, [menuPos, kebabMenuOpen]);

    return (
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ height: '80%' }} className="image-list">
          <div className="image-list-header">
            <h3>Add, delete, and set main image easily from below</h3>
          </div>

          <div className="media-items">
            {images.map((item, idx) => {
              console.log(
                'item : ',
                item,
                ' extension : ',
                item?.filename.split('.').pop()?.toUpperCase()
              );
              return (
                <div key={item.filename} className="media-item">
                  <div className="media-item-drag">
                    {/* <GripVertical size={16} /> */}
                    <img src={SVGS.DragMoveGrab} alt="Grip" />
                  </div>

                  <div className="media-item-preview">
                    {false ? (
                      <div className="video-preview">
                        <Play size={20} />
                      </div>
                    ) : (
                      <img src={item.redirectUrl} alt={item.filename} />
                    )}
                  </div>

                  <div className="media-item-info">
                    <div className="media-item-name">
                      {item?.filename}
                      {item?.subType === 'featured' && (
                        <span className="main-image-badge">Main Image</span>
                      )}
                    </div>
                    <div className="media-item-meta">
                      {false
                        ? 'MP4'
                        : item?.filename?.split('.')?.pop()?.toUpperCase()}
                      {/* • */}
                      {/* {item.size} */}
                      {/* {item.source && (
                    <div className="media-item-source">
                      Source: {item.source}
                    </div>
                  )} */}
                    </div>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      position: 'relative',
                    }}
                  >
                    <div
                      ref={menuRef}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '4px',
                        borderRadius: '2px',
                        backgroundColor:
                          kebabMenuHovered === `images${idx}`
                            ? '#ceeaf9'
                            : 'transparent',
                        cursor: 'pointer',
                      }}
                      onClick={(e) => {
                        ![2, 3].includes(currentTourStepIndex) &&
                          handleKebabClick(e);
                      }}
                      onMouseEnter={() => {
                        ![2, 3].includes(currentTourStepIndex) &&
                          (() => {
                            setKebabMenuHovered(`images${idx}`);
                            setHoveredItemIndex(idx);
                          })();
                      }}
                      onMouseLeave={() => {
                        ![2, 3].includes(currentTourStepIndex) &&
                          (() => {
                            setKebabMenuHovered(null);
                            setHoveredItemIndex(null);
                          })();
                      }}
                    >
                      <CustomSvg
                        svg={SHARED_SVGS.KebabMenuComp}
                        colors={{
                          fill:
                            kebabMenuHovered === `images${idx}`
                              ? '#32A7E8'
                              : '#000000',
                        }}
                        width={20}
                        height={20}
                      />
                    </div>
                    {menuPos && kebabMenuOpen && (
                      <div
                        ref={menuListRef}
                        className="kebab-menu-list-ref"
                        style={{
                          display: 'flex',
                          position: 'fixed',
                          top: menuPos.y + 18,
                          right:
                            window.innerWidth -
                            (menuRef?.current?.getBoundingClientRect()?.right ||
                              0),
                          flexDirection: 'column',
                          alignItems: 'flex-start',
                          background: '#FFFFFF',
                          borderRadius: '6px',
                          paddingBlock: '8px',
                          zIndex: '9999999',
                          gap: '4px',
                          boxShadow: '0px 0px 12px 0px rgba(0, 0, 0, 0.25)',
                        }}
                      >
                        {getImagesTabListActions(item)?.map((action, index) => (
                          <React.Fragment key={index}>
                            {index > 0 &&
                              index < getImagesTabListActions(item)?.length && (
                                <div
                                  style={{
                                    display: 'flex',
                                    width: '100%',
                                    height: '1px',
                                    background: '#F0F0F0',
                                  }}
                                />
                              )}
                            <div
                              onMouseEnter={() => setHoveredItemIndex(index)}
                              onMouseLeave={() => setHoveredItemIndex(null)}
                              style={{
                                display: 'flex',
                                flexDirection: 'row',
                                padding: '8px 16px',
                                boxSizing: 'border-box',
                                gap: '12px',
                                width: '100%',
                                cursor: 'pointer',
                                background:
                                  hoveredItemIndex === index
                                    ? '#EBF6FD'
                                    : 'transparent',
                              }}
                              onClick={(e) => {
                                e.stopPropagation();
                                action.onClick();
                                setKebabMenuOpen(false);
                              }}
                            >
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                <img
                                  src={action.icon}
                                  width={20}
                                  height={20}
                                  alt="edit-icon"
                                />
                              </div>
                              <span
                                className="primary-font-regular"
                                style={{
                                  fontSize: '14px',
                                  lineHeight: '20px',
                                  color: action.fontColor,
                                }}
                              >
                                {action.text}
                              </span>
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            <div className="custom-hr">
              <span className="diamond"></span>
              <hr />
              <span className="diamond"></span>
            </div>
            <div className="media-items-footer">
              <div className="media-items-footer-left-text primary-font-regular">
                {images.length}/{images.length} image(s) uploaded
              </div>
              <div className="media-items-footer-right">
                <ZoButton
                  label="Add Image"
                  variant="secondary"
                  size="small"
                  className="media-items-footer-right-button"
                  onClick={handleUploadClick}
                  startIcon={<img src={SVGS.AddImageBlue} alt="" />}
                />
              </div>
            </div>
          </div>
        </div>
        {/* <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
            flexDirection: 'column',
            width: '100%',
            position: 'relative',
            marginTop: '10px',
            color: 'red',
          }}
        >
          {!isFileError && (
            <p
              className="primary-font-regular"
              style={{
                fontSize: '12px',
                color: '#000000',
                marginTop: '0px',
              }}
            >
              Accepted file formats <b>JPEG, PNG</b>
            </p>
          )}
          <button
            className="add-image-btn"
            onClick={(e) => {
              e.preventDefault();
              ![2, 3].includes(currentTourStepIndex) && handleUploadClick();
              // setIsDropdownOpen(!isDropdownOpen);
            }}
          >
            <Upload size={18} />
            Add Image
          </button>

          {isDropdownOpen && (
            <div
              className="dropdown-menu"
              style={{
                position: 'absolute',

                right: 0,
                zIndex: 1000,
                marginTop: '4px',
              }}
            >
              <button className="menu-item" onClick={handleUploadClick}>
                <Upload size={18} />
                Upload Image
              </button>
            </div>
          )}
          {isFileError && (
            <p
              className="primary-font-regular"
              style={{
                color: 'red',
                fontSize: '12px',
              }}
            >
              <b>Invalid file format </b>Please upload JPEG/PNG format images
            </p>
          )}
        </div> */}
      </div>
    );
  };

  return (
    <div className="product-images">
      {showEmptyState ? (
        emptyStateRender()
      ) : (
        <RenderImages getImagesTabListActions={getImagesTabListActions} />
      )}

      <Dialog
        open={!!previewImage}
        onClose={handleClosePreview}
        maxWidth="lg"
        fullWidth
        disablePortal={false}
        container={document.body}
        style={{ position: 'fixed', zIndex: 9999 }}
      >
        <DialogContent style={{ padding: 0 }}>
          <div style={{ position: 'relative', width: '100%', height: '80vh' }}>
            {previewImage && (
              <img
                src={previewImage}
                alt="Preview"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                }}
              />
            )}
            <Button
              onClick={handleClosePreview}
              style={{
                position: 'absolute',
                top: 8,
                right: 8,
                backgroundColor: 'rgba(0,0,0,0.5)',
                color: 'white',
              }}
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ImagesTab;
