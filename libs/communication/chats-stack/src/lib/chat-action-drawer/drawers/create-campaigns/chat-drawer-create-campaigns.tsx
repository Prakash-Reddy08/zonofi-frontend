import React, {
  useContext,
  useState,
  useRef,
  ClipboardEvent,
  useMemo,
  useEffect,
} from 'react';
import {
  ThemeContext,
  SHARED_SVGS,
  globalStyles,
  Strings,
  getDocumentAsync,
  getFileSize,
  colors,
  Modal,
  TostMsg,
  ToastType,
} from '@zonofi/shared';
import {
  useAppSelector,
  getCurrentChannel,
  dispatch,
  closeChatActionDrawer,
  getChatActionDrawer,
  ActiveCampaignView,
  getWorkspaceId,
  useCreateCampaignMutation,
  getPrincipalWorkspaceDetails,
  useSendCampaignsMutation,
  getWorkspace,
  getSelectedPrincipal,
  useGetLoggedInUserType,
  useUpdateCampaignMutation,
  useSendChannelCampaignMutation,
  getUserData,
  store,
  SendChannelCampaignRequest,
  useLazyGetCampaignDetailsQuery,
  useLazyGetCampaignDetailsV2Query,
  usePublishCampaignMutation,
  useRemoveProductFromCampaignMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import uuid from 'react-native-uuid';
import { ChatDrawerForViewCampaign } from './chat-drawer-view-campaigns';
import { ProductDetails } from './product-details';
import { COMMS_SVGS } from '../../../assets';
import { ChatDetailsHeader } from './chat-details-header';
import { DrawerWrapper } from '../../drawer-wrapper';
import { checkIsValidFile } from '@zonofi/common';
import './create-campaigns.scss';
import _ from 'lodash';
import { FormControlLabel, Radio, RadioGroup, TextField } from '@mui/material';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { Toast } from '@zonofi/seller-design-system';
import { Avatar } from '@zonofi/chats-web';
import { CampaignMobilePreview } from './mobile-preview';
import { GetString } from '@zonofi/zo-components';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';

interface ChatDrawerForCreateCampaign {}

export interface fileData {
  uri: string;
  type: string;
  data: any;
}

export interface SelectedProduct {
  id: number;
  moq: number;
}

export const ChatDrawerForCreateCampaign: React.FC<
  ChatDrawerForCreateCampaign
> = () => {
  const { theme } = useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const [uploadedFileDetails, setUploadedFileDetails] = useState<File>();
  const [fileUploaded, setFileUploaded] = useState(false);
  const [fileSize, setFileSize] = useState({ size: 0, unit: 'bytes' });
  const [error, setError] = useState('');
  const [openUploadModal, setOpenUploadModal] = useState(false);
  const [campaignName, setCampaignName] = useState('');
  const [campaignDescription, setCampaignDescription] = useState('');
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [activeScreen, setActiveScreen] = useState<ActiveCampaignView>(
    ActiveCampaignView.Campaign_List_View
  );
  const [removeProductFromCampaign] = useRemoveProductFromCampaignMutation();
  const [selectedProductIds, setSelectedProductIds] = useState<number[]>([]);
  const user = getUserData(store.getState());
  const userId = user?.id;

  const [fetchCampaignById, campaignByIdResponse] =
    useLazyGetCampaignDetailsQuery();
  const [fetchCampaignProductsByIdAPI, fetchCampaignProductsByIdAPIResponse] =
    useLazyGetCampaignDetailsV2Query();
  const [fetchAllCampaignProductsAPI, fetchAllCampaignProductsAPIResponse] =
    useLazyGetCampaignDetailsV2Query();
  const workspace = useAppSelector(getWorkspace);
  const selectedSeller = useAppSelector(getSelectedPrincipal);
  const loggedInUserType = useGetLoggedInUserType();
  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();
  const [sendCampaign] = useSendCampaignsMutation();
  const [publishCampaignAPI, publishCampaignAPIResponse] =
    usePublishCampaignMutation();
  const [sendChannelCampaign] = useSendChannelCampaignMutation();
  const [campaignEdit, setCampaignEdit] = useState(false);

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [selectedCampaignType, setSelectedCampaignType] =
    useState<string>('ORDER');
  const [selectedProductView, setSelectedProductView] =
    useState<string>('LIST');
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>();
  const [sendNow, setSendNow] = useState<boolean>(false);
  const [base64Uri, setBase64Uri] = useState<string>('');

  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });

  const [fileData, setFileData] = useState<fileData>({
    uri: '',
    type: '',
    data: '',
  });

  const imageRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const cropperRef = useRef<HTMLDivElement>(null);

  const [translateY, setTranslateY] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const [scale, setScale] = useState(1);
  const dragging = useRef(false);
  const startX = useRef(0);
  const startY = useRef(0);
  const translateYRef = useRef(0);
  const translateXRef = useRef(0);

  const handleMouseDown = (
    e: React.MouseEvent<HTMLImageElement, MouseEvent>
  ) => {
    dragging.current = true;
    startX.current = e.clientX;
    startY.current = e.clientY;
  };

  const handleMouseMove = (
    e: React.MouseEvent<HTMLImageElement, MouseEvent>
  ) => {
    if (dragging.current) {
      const diffX = e.clientX - startX.current;
      const diffY = e.clientY - startY.current;
      setTranslateX(translateXRef.current + diffX);
      setTranslateY(translateYRef.current + diffY);
    }
  };

  const handleMouseUp = () => {
    dragging.current = false;
    translateXRef.current = translateX;
    translateYRef.current = translateY;
  };

  const handleWheel = (e: React.WheelEvent<HTMLImageElement>) => {
    e.preventDefault();
    const newScale = Math.min(Math.max(scale + e.deltaY * -0.01, 0.5), 3);
    setScale(newScale);
  };

  const cancelUpload = () => {
    setUploadedFileDetails(undefined);
    setFileUploaded(false);
  };

  const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
  useEffect(() => {
    if (uploadedFileDetails) {
      const fileSize = getFileSize(uploadedFileDetails.size);
      if (fileSize.size > 5 && fileSize.unit === 'mb') {
        setFileUploaded(true);
        setError(Strings.FILE_SIZE_EXCEEDED_ERROR);
      } else if (!checkIsValidFile(uploadedFileDetails, ALLOWED_MIME_TYPES)) {
        setFileUploaded(true);
        setError(Strings.INVALID_FILE_FORMAT_ERROR);
      } else {
        setFileSize(fileSize);
        setOpenUploadModal(true);
        setError('');
      }
    }
  }, [uploadedFileDetails]);

  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
  };

  const removeProduct = (productVariantIds: number[]) => {
    removeProductFromCampaign({
      campaignId: selectedCampaignId ?? '',
      sellerWorkspaceId: workspace.id,
      productVariantIds,
    });
  };

  const clearData = (action: string) => {
    setCampaignDescription('');
    setCampaignName('');
    setFileData({
      uri: '',
      type: '',
      data: '',
    });
    setSelectedCampaignType('ORDER');
    setSelectedProductView('LIST');
    setSelectedIds([]);
    setSelectedProductIds([]);
    action === 'create' && setCampaignEdit(true);
    action === 'create' && setSelectedCampaignId(undefined);
    setFileUploaded(false);
  };

  useEffect(() => {
    clearData('');
    return () => {
      setActiveScreen(ActiveCampaignView.Campaign_List_View);
    };
  }, [actionDrawer]);

  const resetValues = () => {
    setCampaignName(campaignByIdResponse?.data?.data?.campaignName ?? '');
    setCampaignDescription(campaignByIdResponse?.data?.data?.description ?? '');

    setFileData({
      ...fileData,
      uri: campaignByIdResponse?.data?.data?.source ?? '',
    });

    if (campaignByIdResponse?.data?.data?.source) {
      setFileUploaded(true);
    } else {
      setFileUploaded(false);
    }
    campaignByIdResponse?.data?.data?.type &&
      setSelectedCampaignType(campaignByIdResponse?.data?.data?.type);

    campaignByIdResponse?.data?.data?.imagePreview &&
      setSelectedProductView(campaignByIdResponse?.data?.data?.imagePreview);
  };

  const isSaveDisabled =
    _.isEmpty(campaignName) ||
    _.isEmpty(campaignDescription) ||
    (selectedProductView === 'LIST' && _.isEmpty(fileData?.uri));

  useEffect(() => {
    if (campaignByIdResponse?.data?.data && campaignByIdResponse?.isSuccess) {
      resetValues();
      setSelectedIds(
        campaignByIdResponse?.data?.data?.productVariants?.map(
          (x) => x?.productVariants?.[0]?.id
        ) ?? []
      );
      setSelectedProductIds(
        campaignByIdResponse?.data?.data?.productVariants?.map(
          (x) => x?.productVariants?.[0]?.id
        ) ?? []
      );

      selectedCampaignId &&
        fetchCampaignProductsByIdAPI({
          workspaceId,
          params: {
            campaignId: selectedCampaignId,
            includeProducts: true,
            sellerWorkspaceId: workspaceId,
            ...(currentChannel?.customerId
              ? { customerId: currentChannel?.customerId }
              : {}),
          },
        });
    }
  }, [campaignByIdResponse]);

  useEffect(() => {
    if (publishCampaignAPIResponse?.isSuccess) {
      setActiveScreen(ActiveCampaignView.Campaign_List_View);
      setToastMsg({
        toast: true,
        toastType: ToastType.SUCCESS,
        msg: `${campaignName} Sent Successfully to ${currentChannel?.customerName}`,
        title: ToastType.SUCCESS,
      });
    }
    //
  }, [publishCampaignAPIResponse]);

  useEffect(() => {
    if (imgRef.current && cropperRef.current && fileUploaded) {
      const img = imgRef.current;
      const cropper = cropperRef.current;

      if (img && cropper) {
        const cropperRect = cropper?.getBoundingClientRect();
        const imgRect = img?.getBoundingClientRect();

        const scaleX = img?.naturalWidth / imgRect.width;
        const scaleY = img?.naturalHeight / imgRect.height;

        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        canvas.width = cropperRect.width * scaleX;
        canvas.height = cropperRect.height * scaleY;

        const x = (cropperRect.left - imgRect.left) * scaleX;
        const y = (cropperRect.top - imgRect.top) * scaleY;

        ctx &&
          ctx.drawImage(
            img,
            x,
            y,
            canvas.width,
            canvas.height,
            0,
            0,
            canvas.width,
            canvas.height
          );

        const base64Image = canvas.toDataURL('image/png');
        setFileData({
          ...fileData,
          uri: base64Image,
        });
      }
    }
  }, [fileUploaded]);

  const base64ToFile = (dataURI: string, fileName: string) => {
    const base64String = dataURI.split(',')[1];
    const binaryString = window.atob(base64String);
    const len = binaryString.length;
    const byteArray = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      byteArray[i] = binaryString.charCodeAt(i);
    }
    const blob = new Blob([byteArray], { type: 'image/png' });
    const filename = fileName.replace(/\.[^/.]+$/, '') + '.png';
    return new File([blob], filename, { type: 'image/png' });
  };
  const cropperWidth = 369;
  const cropperHeight = (9 / 16) * cropperWidth;

  const fetchCreateCampaign = async (
    sendNow: boolean,
    type: string,
    varient: string
  ) => {
    const formData = new FormData();

    formData.append('name', campaignName);
    formData.append('description', campaignDescription);
    if (varient === 'product' || type === 'create') {
      const productIds = selectedProductIds?.filter(
        (id) => !selectedIds?.includes(id)
      );
      const includedIds =
        selectedProductIds?.filter((id) => selectedIds?.includes(id)) ?? [];

      const deletedIds = selectedIds?.filter(
        (id) => !includedIds?.includes(id)
      );

      if (deletedIds?.length > 0) {
        removeProduct(deletedIds);
      }

      productIds?.forEach((id) => {
        //@ts-ignore
        formData.append('productVariants[]', id);
      });
    }
    if (varient === 'details' || type === 'create') {
      formData.append('type', selectedCampaignType);
      formData.append('imagePreview', selectedProductView);
      //@ts-ignore
      formData.append('sendNow', sendNow);
    }

    if (sendNow) {
      const channelCustomers = currentChannel?.customers?.map(
        (x) => x?.inviteId
      );
      if (currentChannel?.channelType === 'T') {
        channelCustomers?.map((customerId) => {
          formData.append('customerIds[]', customerId);
        });
      } else {
        formData.append('customerIds[]', currentChannel?.customerId || '');
      }
    }

    if (type === 'update') {
      formData.append('id', selectedCampaignId || '');
    }

    if (fileData?.uri?.startsWith('https') || selectedCampaignId) {
      createCampaign({
        workspaceId,
        sellerWorkspaceId: selectedPrincipal?.sellerId || workspaceId,
        body: formData,
      });
      setSelectedIds([]);
    } else {
      if (!_.isEmpty(fileData?.uri)) {
        const file = base64ToFile(
          fileData?.uri,
          uploadedFileDetails?.name?.slice(0, 25) ?? 'image.png'
        );
        formData.append('files', file);
      }

      setSelectedIds([]);
      createCampaign({
        workspaceId,
        sellerWorkspaceId: selectedPrincipal?.sellerId || workspaceId,
        body: formData,
      });
    }
  };

  const fetchSendCampaign = (campaignItem: {
    id: string;
    name: string;
    description: string;
    productVariants: {
      name: string;
      price: number;
      minOrderQty: number;
    }[];
    source: string;
  }) => {
    const formData = new FormData();
    // const products = campaignItem?.productVariants?.map((x) => ({
    //   name: x?.name,
    //   price: x?.price,
    //   qty: x?.minOrderQty ?? 0,
    // }));

    const products =
      fetchAllCampaignProductsAPIResponse?.data?.data?.productVariants?.map(
        (i) => {
          return {
            name: i?.productVariants?.[0]?.name,
            minOrderQty: i?.productVariants?.[0]?.minOrderQty,
            price: i?.productVariants?.[0]?.price,
            sku: i?.productVariants?.[0]?.sku,
            assetUrl: i?.productVariants?.[0]?.assets?.[0]?.redirectUrl,
            // description: i?.productAsset?.
          };
        }
      );

    const prefilledVariables = {
      campaign: {
        id: campaignItem?.id,
        name: campaignItem?.name,
        description: campaignItem?.description,
        type: selectedCampaignType,
        sellerName:
          loggedInUserType === 'distributor'
            ? selectedSeller?.spaceName
            : workspace?.spaceName,
        assetUrl: campaignItem?.source,
        products: products,
      },
    };
    const conversation = { id: uuid.v4() };
    const activity = {
      prefilledVariables,
      intent: 'campaign',
      type: 'campaign Request',
      text: 'campaign Request',
      workspaceId: workspaceId,

      conversation,
      inviteId: currentChannel?.customerId ?? '',
      channelId: currentChannel?.id ?? '',
    };
    const messageId = uuid.v4() as string;
    const sendChannelCampaignPayload: SendChannelCampaignRequest = {
      sellerWorkspaceId: selectedPrincipal?.sellerId || workspaceId,
      message: {
        _id: messageId,
        type: 'campaign',
        sId: userId,
        cId: currentChannel?.id ?? '',
        cAt: moment().valueOf(),
        user: {
          firstName: user?.firstName,
          lastName: user?.lastName,
          mobile: user?.mobile,
          email: user?.email ?? '',
          id: userId,
        },
        data: {
          id: campaignItem?.id,
          name: campaignItem?.name,
          description: campaignItem?.description,
          type: selectedCampaignType,
          sellerName:
            loggedInUserType === 'distributor'
              ? selectedSeller?.spaceName ?? ''
              : workspace?.spaceName,
          assetUrl: campaignItem?.source,
          products: products,
        },
        intent: 'campaign',
        workspaceId,
        conversation: { id: uuid.v4() },
        chnType: 'T',
        _v: 2,
        source: 'system',
      },
      channelId: currentChannel?.id ?? '',
    };
    formData.append('activity', JSON.stringify(activity));

    const channelCustomers = currentChannel?.customers?.map((x) => x?.inviteId);

    publishCampaignAPI({
      workspaceId,
      sellerWorkspaceId: selectedPrincipal?.sellerId || workspaceId,
      body: {
        campaignId: campaignItem?.id,
        customerIds:
          currentChannel?.channelType === 'T'
            ? channelCustomers
            : [currentChannel?.customerId ?? ''],
      },
    });
  };

  useEffect(() => {
    if (createCampaignResponse?.isSuccess && createCampaignResponse?.data) {
      setToastMsg({
        toast: true,
        toastType: ToastType.SUCCESS,
        msg: selectedCampaignId
          ? sendNow
            ? `${campaignName} Sent Successfully to ${currentChannel?.customerName}`
            : 'Campaign Updated Successfully'
          : 'Campaign Created Successfully',
        title: ToastType.SUCCESS,
      });
      if (selectedCampaignId === undefined) {
        setActiveScreen(ActiveCampaignView.Campaign_List_View);
      }

      if (selectedCampaignId) {
        fetchCampaignById({
          workspaceId,
          sellerWorkspaceId: selectedPrincipal?.sellerId || workspaceId,
          campaignId: selectedCampaignId,
          includeProducts: true,
        });
      }
    } else if (createCampaignResponse?.isError) {
      setToastMsg({
        toast: true,
        toastType: ToastType.ERROR,
        msg:
          //@ts-ignore
          createCampaignResponse?.data?.message?.message ??
          'Somthing Went Wrong',
        title: ToastType.ERROR,
      });
      // setActiveScreen(ActiveCampaignView.CREATE_CAMPAIGN_VIEW);
    }
    if (toastMsg) {
      setTimeout(() => {
        setToastMsg({ ...toastMsg, title: '', msg: '', toast: false });
      }, 5000);
    }
  }, [createCampaignResponse]);

  const sendCampaigns = () => {
    if (fetchCampaignProductsByIdAPIResponse?.data?.data) {
      fetchSendCampaign({
        id: fetchCampaignProductsByIdAPIResponse?.data?.data?.id,
        source: campaignByIdResponse?.data?.data?.source || '',
        name: campaignByIdResponse?.data?.data?.campaignName || '',
        description: campaignByIdResponse?.data?.data?.description || '',
        productVariants:
          fetchCampaignProductsByIdAPIResponse?.data?.data?.productVariants?.map(
            (i) => {
              return {
                name: i?.productVariants?.[0]?.name,
                minOrderQty: i?.productVariants?.[0]?.minOrderQty,
                price: i?.productVariants?.[0]?.price,
              };
            }
          ),
      });
    }
  };

  const fetchCampaignDetails = (id: string) => {
    setSelectedCampaignId(id);
    fetchCampaignById({
      workspaceId,
      sellerWorkspaceId: selectedPrincipal?.sellerId || workspaceId,
      campaignId: id,
      includeProducts: true,
      // customerId: currentChannel?.customerId ?? '',
    });
    fetchAllCampaignProductsAPI({
      workspaceId,
      params: {
        campaignId: id,
        includeProducts: true,
        sellerWorkspaceId: workspaceId,
      },
    });
  };

  const isContinueEnable = useMemo(() => {
    return (
      (((fileData?.uri &&
        !_.isEmpty(fileData?.uri) &&
        selectedProductView === 'LIST') ||
        selectedProductView === 'GALLERY') &&
        !_.isEmpty(campaignName) &&
        !_.isEmpty(campaignDescription) &&
        activeScreen === ActiveCampaignView.CREATE_CAMPAIGN_VIEW) ||
      (activeScreen === ActiveCampaignView.PRODUCT_SELECT_VIEW &&
        selectedProductIds?.length > 0)
    );
  }, [
    fileData,
    campaignName,
    campaignDescription,
    activeScreen,
    selectedProductIds,
    selectedProductView,
  ]);

  const openFileSelector = () => {
    getDocumentAsync({})
      .then((result: any) => {
        const file = result?.output[0].file;

        // setFileData({
        //   uri: result?.output[0].uri as string,
        //   type: result?.output[0].file.type,
        //   data: result?.output[0].data,
        // });
        setBase64Uri(result?.output[0].uri as string);

        setUploadedFileDetails(file);
      })
      .catch((err) => {
        console.log('err: ', err);
      });
  };

  const CustomTextFieldProps = {
    '& .MuiOutlinedInput-root': {
      '& fieldset': {
        borderColor: '#29346280',
      },
      '&:hover fieldset': {
        borderColor: '#29346280',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#29346280',
      },
    },
    '& .MuiInputLabel-root': {
      color: '#1D1D22',
      fontSize: 14,
      fontFamily: theme.fontConfig.regular.fontFamily,
      transform: 'translate(14px, 12px) scale(1)',
      '&.Mui-focused': {
        fontFamily: theme.fontConfig.semiBold.fontFamily,
        color: '#1D1D22',
        fontSize: 12,
        transform: 'translate(14px, -6px) scale(0.75)',
      },
      '&.MuiInputLabel-shrink': {
        transform: 'translate(14px, -6px) scale(0.75)',
      },
    },
  };
  const isUserPermittedToEditCampaign = useGetIsUserPermitted([
    'campaign_write',
  ]);

  const isUserPermittedToPublishCampaign = useGetIsUserPermitted([
    'campaign_publish',
  ]);

  const renderUploadModal = () => {
    return (
      <div className="uploaded-container">
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexColumn,
            width: '100%',
          }}
        >
          <div
            style={{
              ...theme.fontConfig.semiBold,
              color: 'rgb(71, 85, 105)',
              ...globalStyles.font18,
              alignSelf: 'center',
              zIndex: 10,
              cursor: 'default',
            }}
          >
            Drag the image to adjust
          </div>
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
              alignSelf: 'flex-end',
              marginTop: -20,
              cursor: 'pointer',
            }}
            onClick={() => openFileSelector()}
          >
            <img src={SHARED_SVGS.ReturnIcon} alt="" />
            <div
              className="comms-font-size-regular"
              style={{
                ...theme.fontConfig.semiBold,
                color: colors.vividSkyBlue.color,
                ...globalStyles.mL2,
              }}
            >
              Retake
            </div>
          </div>
        </div>

        <div
          ref={imageRef}
          style={{
            position: 'relative',
            marginTop: 30,
            overflow: 'hidden',
            height: '40vh',
            borderRadius: 12,
          }}
        >
          <TransformWrapper
            initialScale={1}
            minScale={0.5}
            maxScale={3}
            limitToBounds={false}
            doubleClick={{ disabled: true }}
          >
            {({ zoomIn, zoomOut, resetTransform, ...rest }) => (
              <>
                <TransformComponent>
                  <img
                    src={base64Uri}
                    alt="Draggable Zoomable"
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                    onMouseDown={handleMouseDown}
                    onWheel={handleWheel}
                    ref={imgRef}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      cursor: 'grab',
                      transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`,
                    }}
                    draggable={true}
                  />
                </TransformComponent>
                <div
                  data-testid="cropper"
                  className="cropper"
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                  onMouseDown={handleMouseDown}
                  onWheel={handleWheel}
                  ref={cropperRef}
                  style={{ height: cropperHeight, width: cropperWidth }}
                />
                <div className="campaign-zoom-container">
                  <div
                    className="campaign-zoom-button"
                    onClick={() => zoomOut()}
                  >
                    <img src={SHARED_SVGS.MinusIcon} alt="" />
                  </div>

                  <div
                    className="campaign-zoom-button"
                    onClick={() => zoomIn()}
                  >
                    <img src={SHARED_SVGS.IconPlus} alt="" />
                  </div>
                </div>
              </>
            )}
          </TransformWrapper>
        </div>
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenterJcCenter,
            ...globalStyles.mT20,
          }}
        >
          <div
            style={{
              width: '48%',
              border: `1px dashed ${theme.secondary}`,
              ...globalStyles.pT12,
              ...globalStyles.pB12,
              ...globalStyles.borderRd6,
              ...globalStyles.mR10,
              cursor: 'pointer',
            }}
            onClick={() => {
              cancelUpload();
              setOpenUploadModal(false);
            }}
          >
            <div
              style={{
                ...theme.fontConfig.bold,
                fontSize: 16,
                color: theme.secondary,
              }}
            >
              Cancel
            </div>
          </div>
          <div
            style={{
              width: '48%',
              ...globalStyles.pT12,
              ...globalStyles.pB12,
              ...globalStyles.borderRd6,
              cursor: 'pointer',
              background: `linear-gradient(90deg, ${Object.values(
                theme.gradientButton
              )})`,
            }}
            onClick={() => {
              setFileUploaded(true);
              setOpenUploadModal(false);
            }}
          >
            <div
              style={{
                ...theme.fontConfig.bold,
                fontSize: 16,
                color: theme.primary,
              }}
            >
              Save
            </div>
          </div>
        </div>
      </div>
    );
  };

  const handlePaste = (e: ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();

    const pastedText = e?.clipboardData.getData('text');

    const filteredText = pastedText
      .split('\n')
      .filter((line) => line.trim() !== '')
      .join('\n');

    setCampaignDescription((prev) => prev + filteredText);
  };

  const setCustomerLockedMsg = () => {
    setToastMsg({
      toast: true,
      toastType: ToastType.ERROR,
      msg: `${currentChannel?.channelName ?? 'customer'} is Locked`,
      title: `Error`,
    });
  };

  const onGoBack = () => {
    if (activeScreen === ActiveCampaignView.CREATE_CAMPAIGN_VIEW) {
      clearData('');
      setActiveScreen(ActiveCampaignView.Campaign_List_View);
    } else if (activeScreen === ActiveCampaignView.PRODUCT_SELECT_VIEW) {
      setActiveScreen(ActiveCampaignView.CREATE_CAMPAIGN_VIEW);
    }
  };

  const renderCreateCampaignView = () => (
    <main className="chat-drawer-main create-campaign-container">
      {_.isUndefined(selectedCampaignId) ? (
        <ChatDetailsHeader onClose={onCloseActionDrawer} onGoBack={onGoBack} />
      ) : activeScreen === ActiveCampaignView.PRODUCT_SELECT_VIEW ? (
        <ChatDetailsHeader
          onClose={onCloseActionDrawer}
          title={'Edit Products'}
          subTitle={campaignByIdResponse?.data?.data?.campaignName ?? ''}
          onGoBack={() => {
            setSelectedProductIds(
              campaignByIdResponse?.data?.data?.productVariants?.map(
                (x) => x?.productVariants?.[0]?.id
              ) ?? []
            );
            setSelectedProductIds(selectedIds);
            setActiveScreen(ActiveCampaignView.CREATE_CAMPAIGN_VIEW);
          }}
        />
      ) : campaignEdit ? (
        <ChatDetailsHeader
          onClose={onCloseActionDrawer}
          title={'Edit Template'}
          subTitle={campaignByIdResponse?.data?.data?.campaignName ?? ''}
          onGoBack={() => {
            resetValues();
            setCampaignEdit(false);
          }}
        />
      ) : (
        <ChatDetailsHeader onClose={onCloseActionDrawer} onGoBack={onGoBack} />
      )}

      <div
        className="create-campaign-container"
        style={{
          ...(activeScreen === ActiveCampaignView.PRODUCT_SELECT_VIEW
            ? { backgroundColor: '#fff' }
            : {}),
        }}
      >
        {activeScreen === ActiveCampaignView.CREATE_CAMPAIGN_VIEW ? (
          <div className="content-section">
            {/* <div
              className="comms-font-size-regular"
              style={{ ...theme.fontConfig.semiBold, lineHeight: '17px' }}
            >
              Campaign Details
            </div> */}
            <div className="content-container">
              <div className="content-left-container">
                {campaignEdit && (
                  <>
                    <div
                      style={{
                        ...theme.fontConfig.semiBold,
                        lineHeight: '16px',
                        ...globalStyles.mB6,
                        ...globalStyles.font12,
                      }}
                    >
                      Template View
                    </div>
                    <RadioGroup
                      row
                      name="campaign-type-radio"
                      value={selectedProductView}
                      defaultValue={selectedProductView}
                      onChange={(e) => setSelectedProductView(e?.target?.value)}
                    >
                      <div style={{ display: 'flex' }}>
                        <FormControlLabel
                          value="LIST"
                          style={{ alignItems: 'flex-start' }}
                          control={
                            <Radio
                              style={{
                                zIndex: 20,
                                fontSize: 20,
                                color: '#32A7E8',
                              }}
                              checked={selectedProductView === 'LIST'}
                            />
                          }
                          label={
                            <div
                              style={{
                                ...globalStyles.flexColumn,
                                marginTop: 8,
                              }}
                            >
                              <div
                                style={{
                                  ...theme.fontConfig.semiBold,
                                  ...globalStyles.font14,

                                  lineHeight: '19px',
                                }}
                              >
                                One Frame
                              </div>
                              <img src={SHARED_SVGS.ListView} />
                              <div
                                style={{
                                  ...theme.fontConfig.regular,
                                  ...globalStyles.font12,
                                }}
                              >
                                For the single image template
                              </div>
                            </div>
                          }
                        />
                        <FormControlLabel
                          value="GALLERY"
                          style={{ alignItems: 'flex-start' }}
                          control={
                            <Radio
                              style={{
                                zIndex: 20,
                                fontSize: 20,
                                color: '#32A7E8',
                              }}
                              checked={selectedProductView === 'GALLERY'}
                            />
                          }
                          label={
                            <div
                              style={{
                                ...globalStyles.flexColumn,
                                marginTop: 8,
                              }}
                            >
                              <div
                                style={{
                                  ...theme.fontConfig.semiBold,
                                  ...globalStyles.font14,

                                  lineHeight: '19px',
                                }}
                              >
                                Carousel
                              </div>
                              <img src={SHARED_SVGS.GalleryView} />
                              <div
                                style={{
                                  ...theme.fontConfig.regular,
                                  ...globalStyles.font12,
                                }}
                              >
                                For the multi-image swipeable template.
                              </div>
                            </div>
                          }
                        />
                      </div>
                    </RadioGroup>
                  </>
                )}

                {((campaignEdit && selectedProductView === 'LIST') ||
                  (!campaignEdit &&
                    campaignByIdResponse?.data?.data?.imagePreview ===
                      'LIST')) && (
                  <>
                    <div
                      style={{
                        ...theme.fontConfig.semiBold,
                        ...globalStyles.font12,
                        ...globalStyles.mB8,
                        ...globalStyles.mT20,
                        lineHeight: '17px',
                      }}
                    >
                      Campaign Image
                    </div>
                    <div
                      style={{
                        ...theme.fontConfig.regular,
                        ...globalStyles.font12,
                        color: '#676769',
                      }}
                    >
                      {Strings.CAMPAIGN_FILE_FORMAT_TEXT}
                    </div>
                    {renderUploadButton()}
                  </>
                )}
                {campaignEdit ? (
                  <>
                    <TextField
                      variant="outlined"
                      inputProps={{
                        style: { fontSize: 14 },
                        maxLength: 100,
                      }}
                      InputLabelProps={{
                        style: { fontSize: 14, lineHeight: '17px' },
                      }}
                      label={'Campaign Name'}
                      name={'Campaign Name*'}
                      id={'name'}
                      key={'name'}
                      placeholder={'Enter campaign title'}
                      required={true}
                      onChange={(e) => setCampaignName(e?.target?.value)}
                      value={campaignName}
                      disabled={false}
                      className="text-input"
                      style={{
                        fontFamily: theme.fontConfig.regular.fontFamily,
                        height: 44,
                        width: '100%',
                      }}
                      sx={CustomTextFieldProps}
                      InputProps={{
                        sx: {
                          borderRadius: '6px',
                          height: '42px',
                          borderColor: '#29346280',
                          ...theme.fontConfig.regular,
                          fontSize: 14,
                        },
                        className: 'comms-font-size-regular',
                        startAdornment: null,
                        endAdornment: null,
                      }}
                      error={false}
                      helperText={null}
                    />
                    <TextField
                      variant="outlined"
                      inputProps={{
                        style: {
                          fontSize: 14,
                          ...theme.fontConfig.regular,
                        },
                        maxLength: 1000,
                      }}
                      InputLabelProps={{
                        style: { ...theme.fontConfig.regular, fontSize: 14 },
                      }}
                      InputProps={{
                        sx: {
                          borderRadius: '6px',
                          borderColor: '#29346280',
                          ...theme.fontConfig.regular,
                          fontSize: 14,
                        },
                        className: 'comms-font-size-regular',
                      }}
                      multiline
                      rows={4}
                      label={'Description'}
                      name={'Description'}
                      id={'description*'}
                      key={'description'}
                      onPaste={handlePaste}
                      placeholder={'Enter Message'}
                      required={true}
                      onChange={(e) => {
                        if (e?.target?.value?.endsWith('   ')) {
                          e?.preventDefault();
                        } else {
                          setCampaignDescription(e?.target?.value);
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                        }
                      }}
                      value={campaignDescription}
                      disabled={false}
                      className="text-input"
                      style={{
                        fontFamily: theme.fontConfig.regular.fontFamily,
                      }}
                      fullWidth
                      error={false}
                      sx={CustomTextFieldProps}
                      helperText={null}
                    />
                  </>
                ) : (
                  <>
                    <GetString
                      text={'Campaign Name'}
                      fontStyle="regular"
                      fontSize="12px"
                      fontColor={'#8C8C8C'}
                      style={{ marginTop: 16 }}
                    />
                    <GetString
                      text={
                        campaignByIdResponse?.data?.data?.campaignName ??
                        'Campaign name appears here'
                      }
                      fontStyle="regular"
                      fontSize="12px"
                    />

                    <GetString
                      text={'Description'}
                      fontStyle="regular"
                      fontSize="12px"
                      fontColor={'#8C8C8C'}
                      style={{ marginTop: 16 }}
                    />
                    <GetString
                      text={
                        campaignByIdResponse?.data?.data?.description ??
                        'your description goes here'
                      }
                      fontStyle="regular"
                      fontSize="14px"
                    />
                  </>
                )}

                {campaignEdit ? (
                  <>
                    <div
                      style={{
                        ...theme.fontConfig.semiBold,
                        lineHeight: '16px',
                        ...globalStyles.mB6,
                        ...globalStyles.mT20,
                        ...globalStyles.font12,
                      }}
                    >
                      Campaign Type
                    </div>
                    <RadioGroup
                      row
                      name="campaign-type-radio"
                      value={selectedCampaignType}
                      defaultValue={selectedCampaignType}
                      onChange={(e) =>
                        setSelectedCampaignType(e?.target?.value)
                      }
                    >
                      <FormControlLabel
                        value="ORDER"
                        style={{ alignItems: 'flex-start' }}
                        control={
                          <Radio
                            style={{
                              zIndex: 20,
                              fontSize: 20,
                              color: '#32A7E8',
                            }}
                            checked={selectedCampaignType === 'ORDER'}
                          />
                        }
                        label={
                          <div
                            style={{ ...globalStyles.flexColumn, marginTop: 8 }}
                          >
                            <div
                              style={{
                                ...theme.fontConfig.semiBold,
                                ...globalStyles.font14,

                                lineHeight: '19px',
                              }}
                            >
                              Book Order
                            </div>
                            <div
                              style={{
                                ...theme.fontConfig.regular,
                                ...globalStyles.font12,
                              }}
                            >
                              Display products with prices for your buyers to
                              place orders
                            </div>
                          </div>
                        }
                      />
                      <FormControlLabel
                        value="ENQUIRY"
                        style={{ alignItems: 'flex-start' }}
                        control={
                          <Radio
                            style={{
                              zIndex: 20,
                              fontSize: 20,
                              color: '#32A7E8',
                            }}
                            checked={selectedCampaignType === 'ENQUIRY'}
                          />
                        }
                        label={
                          <div
                            style={{ ...globalStyles.flexColumn, marginTop: 8 }}
                          >
                            <div
                              style={{
                                ...theme.fontConfig.semiBold,
                                ...globalStyles.font14,

                                lineHeight: '19px',
                              }}
                            >
                              Book Enquires
                            </div>
                            <div
                              style={{
                                ...theme.fontConfig.regular,
                                ...globalStyles.font12,
                              }}
                            >
                              Display products without prices for your buyers to
                              enquire about prices
                            </div>
                          </div>
                        }
                      />
                    </RadioGroup>
                  </>
                ) : (
                  <>
                    <GetString
                      text={'Campaign Type'}
                      fontStyle="regular"
                      fontSize="12px"
                      fontColor={'#8C8C8C'}
                      style={{ marginTop: 16 }}
                    />
                    <GetString
                      text={
                        campaignByIdResponse?.data?.data?.type === 'ENQUIRY'
                          ? `Book Enquires (Display products without prices for your buyers to
                      enquire about prices)`
                          : `Book Order (Display products with prices for your buyers to
                      place orders)`
                      }
                      fontStyle="regular"
                      fontSize="14px"
                    />

                    <GetString
                      text={'Template View'}
                      fontStyle="regular"
                      fontSize="12px"
                      fontColor={'#8C8C8C'}
                      style={{ marginTop: 16 }}
                    />
                    <GetString
                      text={
                        campaignByIdResponse?.data?.data?.imagePreview ===
                        'LIST'
                          ? `One Frame (For the single image template)`
                          : `Carousel (For the multi-image swipeable template.)`
                      }
                      fontStyle="regular"
                      fontSize="14px"
                    />
                  </>
                )}
              </div>
              <div className="content-right-container">
                <CampaignMobilePreview
                  fileData={fileData}
                  campaignName={
                    campaignEdit
                      ? campaignName
                      : campaignByIdResponse?.data?.data?.campaignName ??
                        'Campaign name appears here'
                  }
                  campaignDescription={
                    campaignEdit
                      ? campaignDescription
                      : campaignByIdResponse?.data?.data?.description ??
                        'your description goes here'
                  }
                  selectedProductView={
                    campaignEdit
                      ? selectedProductView
                      : campaignByIdResponse?.data?.data?.imagePreview ?? ''
                  }
                  error={error}
                  fileUploaded={fileUploaded}
                  openUploadModal={openUploadModal}
                />
                {/* <ChatMobileLayout>
                  <TemplatePreviewBubble />
                </ChatMobileLayout> */}
              </div>
            </div>
          </div>
        ) : (
          <ProductDetails
            setSelectedIds={setSelectedProductIds}
            selectedIds={selectedProductIds}
          />
        )}
      </div>
      <div
        className="footer-container"
        style={{
          justifyContent: 'space-between',
        }}
      >
        {!campaignEdit ? (
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
            }}
          >
            <div
              className="footer-left-content"
              style={theme.fontConfig.semiBold}
            >
              {activeScreen === ActiveCampaignView.CREATE_CAMPAIGN_VIEW &&
              selectedCampaignId
                ? `${selectedProductIds?.length} Products Selected`
                : activeScreen === ActiveCampaignView.PRODUCT_SELECT_VIEW
                ? `${selectedProductIds?.length} Products Selected`
                : 'Select Products'}
            </div>
          </div>
        ) : (
          <div />
        )}

        {fileData?.uri?.startsWith('https') || selectedCampaignId ? (
          <>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              {activeScreen !== ActiveCampaignView.PRODUCT_SELECT_VIEW &&
                (campaignEdit ? (
                  <>
                    <div
                      className="edit-campaign-button"
                      style={theme.fontConfig.semiBold}
                      onClick={() => {
                        resetValues();
                        setCampaignEdit(false);
                      }}
                    >
                      Cancel
                    </div>
                    <div
                      className="save-campaign-button"
                      style={{
                        ...theme.fontConfig.semiBold,
                        cursor: isSaveDisabled ? 'default' : 'pointer',
                        backgroundColor: isSaveDisabled ? '#999' : '#32A7E8',
                      }}
                      onClick={() => {
                        if (!isSaveDisabled) {
                          setSendNow(false);
                          fetchCreateCampaign(false, 'update', 'details');
                          setCampaignEdit(false);
                        }
                      }}
                    >
                      Save
                    </div>
                  </>
                ) : (
                  isUserPermittedToEditCampaign && (
                    <div
                      className="edit-campaign-button"
                      style={theme.fontConfig.semiBold}
                      onClick={() => setCampaignEdit(true)}
                    >
                      Edit Template
                    </div>
                  )
                ))}

              {!campaignEdit &&
                (activeScreen === ActiveCampaignView.PRODUCT_SELECT_VIEW ? (
                  <>
                    <div
                      className="edit-campaign-button"
                      style={theme.fontConfig.semiBold}
                      onClick={() => {
                        setSelectedProductIds(
                          campaignByIdResponse?.data?.data?.productVariants?.map(
                            (x) => x?.productVariants?.[0]?.id
                          ) ?? []
                        );
                        setActiveScreen(
                          ActiveCampaignView.CREATE_CAMPAIGN_VIEW
                        );
                      }}
                    >
                      Cancel
                    </div>
                    <div
                      className="save-campaign-button"
                      style={theme.fontConfig.semiBold}
                      onClick={() => {
                        setSendNow(false);
                        fetchCreateCampaign(false, 'update', 'product');
                      }}
                    >
                      Save
                    </div>
                  </>
                ) : (
                  isUserPermittedToEditCampaign && (
                    <div
                      className="edit-campaign-button"
                      style={theme.fontConfig.semiBold}
                      onClick={() =>
                        setActiveScreen(ActiveCampaignView.PRODUCT_SELECT_VIEW)
                      }
                    >
                      Edit Products
                    </div>
                  )
                ))}

              {activeScreen !== ActiveCampaignView.PRODUCT_SELECT_VIEW &&
                !campaignEdit &&
                isUserPermittedToPublishCampaign && (
                  <div
                    className="save-campaign-button"
                    onClick={() => {
                      setSendNow(true);
                      fetchCreateCampaign(true, 'update', '');
                      sendCampaigns();
                    }}
                    style={{
                      ...theme.fontConfig.semiBold,
                      backgroundColor: isContinueEnable ? '#32A7E8' : '#999',
                      cursor: isContinueEnable ? 'pointer' : 'default',
                      ...globalStyles.mR10,
                    }}
                  >
                    Send
                  </div>
                )}
            </div>
          </>
        ) : (
          <div
            className="save-campaign-button"
            style={{
              ...theme.fontConfig.semiBold,
              backgroundColor: isContinueEnable ? '#32A7E8' : '#999',
              cursor: isContinueEnable ? 'pointer' : 'default',
              width: 'auto',
              ...(activeScreen === ActiveCampaignView.PRODUCT_SELECT_VIEW
                ? { paddingLeft: 8, paddingRight: 8 }
                : {}),
            }}
            onClick={() => {
              if (!currentChannel?.isLockedCustomer) {
                if (isContinueEnable) {
                  if (
                    activeScreen === ActiveCampaignView.CREATE_CAMPAIGN_VIEW
                  ) {
                    setActiveScreen(ActiveCampaignView.PRODUCT_SELECT_VIEW);
                  } else {
                    fetchCreateCampaign(true, 'create', '');
                  }
                }
              } else {
                setCustomerLockedMsg();
              }
            }}
          >
            {activeScreen === ActiveCampaignView.PRODUCT_SELECT_VIEW
              ? 'Create & Send Campaign'
              : ' Continue'}
          </div>
        )}
      </div>
    </main>
  );

  const renderEmptyView = () => {
    return (
      <main className="empty-container">
        <ChatDetailsHeader onClose={onCloseActionDrawer} />
        <div className="empty-campaigns-container">
          <div className="heading" style={theme.fontConfig.semiBold}>
            No campaign yet!
          </div>
          <div className="description" style={theme.fontConfig.regular}>
            No campaign has been created yet. Please create a campaign and send
            it to the customer.
          </div>
          <div
            className="create-button comms-font-size-regular"
            style={theme.fontConfig.semiBold}
            onClick={() => {
              setSelectedIds([]);
              setActiveScreen(ActiveCampaignView.CREATE_CAMPAIGN_VIEW);
            }}
          >
            {fileData?.uri?.startsWith('https') || selectedCampaignId
              ? 'Modify Campaign'
              : ' Create Campaign'}
          </div>
        </div>
      </main>
    );
  };
  const renderUploadButton = () => {
    return fileUploaded && !openUploadModal ? (
      <div className="uploaded-container">
        {!_.isEmpty(error) ? (
          <>
            <div
              style={{
                ...theme.fontConfig.semiBold,
                ...globalStyles.mB6,
              }}
              className="comms-font-size-regular"
            >
              {uploadedFileDetails?.name}
            </div>

            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenterJcCenter,
              }}
            >
              <div
                style={{ ...{ color: '#9295A5' }, ...theme.fontConfig.italic }}
              >
                {`${fileSize.size} ${fileSize.unit} - `}
              </div>
              <div
                style={{
                  ...{ color: '#9295A5' },

                  ...{
                    ...theme.fontConfig.italic,
                    color: !_.isEmpty(error)
                      ? theme.status.danger
                      : theme.status.success,
                  },
                }}
              >
                {error}
              </div>
            </div>
            <div
              style={{
                backgroundColor: !_.isEmpty(error)
                  ? theme.status.danger
                  : theme.status.success,
                height: 3,
                borderRadius: 5,
                width: 150,
                alignSelf: 'center',
                marginTop: 10,
                marginBottom: 10,
              }}
            />
            <div
              style={{
                ...theme.fontConfig.bold,
                color: colors.vividSkyBlue.color,
                fontSize: 14,
              }}
              onClick={() => openFileSelector()}
            >
              Reupload File
            </div>
          </>
        ) : (
          <>
            <img
              src={fileData?.uri}
              alt=""
              style={{ width: '100%', height: '100%', borderRadius: 12 }}
            />
            {!fileData?.uri?.startsWith('https') ||
              (selectedCampaignId && campaignEdit && (
                <div className="close-icon">
                  <COMMS_SVGS.CloseCross
                    height={12}
                    color={colors.gray.primary}
                    onClick={cancelUpload}
                    style={{ cursor: 'pointer' }}
                  />
                </div>
              ))}
          </>
        )}
      </div>
    ) : // cancelUpload();

    campaignEdit ? (
      <div
        className="upload-container"
        onClick={() => {
          openFileSelector();
        }}
      >
        <img
          src={SHARED_SVGS.UploadFileIcon}
          alt=""
          style={{ ...globalStyles.mR8 }}
        />
        <div
          style={{
            ...theme.fontConfig.regular,
          }}
          className="comms-font-size-regular"
        >
          Upload image
        </div>
      </div>
    ) : (
      <div className="upload-container">
        <img
          src={SHARED_SVGS.Image}
          alt="Uploaded"
          style={{
            width: '100%',
            height: '100%',
            // borderRadius: 16,
          }}
        />
      </div>
    );
  };

  const renderView = (selectedView: ActiveCampaignView) => {
    switch (selectedView) {
      case ActiveCampaignView.CREATE_CAMPAIGN_VIEW:
      case ActiveCampaignView.PRODUCT_SELECT_VIEW:
        return renderCreateCampaignView();
      case ActiveCampaignView.EMPTY_VIEW:
        return renderEmptyView();
      case ActiveCampaignView.Campaign_List_View:
        return (
          <ChatDrawerForViewCampaign
            onCloseActionDrawer={onCloseActionDrawer}
            setActiveScreen={setActiveScreen}
            fetchCampaignDetails={fetchCampaignDetails}
            clearData={(text) => clearData(text)}
          />
        );
      default:
        return null;
    }
  };

  useEffect(() => {
    if (
      fetchCampaignProductsByIdAPIResponse?.isSuccess &&
      !fetchCampaignProductsByIdAPIResponse?.isFetching &&
      !fetchCampaignProductsByIdAPIResponse?.isLoading
    ) {
      setSelectedIds(
        fetchCampaignProductsByIdAPIResponse?.data?.data?.productVariants?.map(
          (x) => x?.productVariants?.[0]?.productVariantId
        ) ?? []
      );
      setSelectedProductIds(
        fetchCampaignProductsByIdAPIResponse?.data?.data?.productVariants?.map(
          (x) => x?.productVariants?.[0]?.productVariantId
        ) ?? []
      );
      setActiveScreen(ActiveCampaignView.CREATE_CAMPAIGN_VIEW);
    }
  }, [fetchCampaignProductsByIdAPIResponse]);

  return (
    <DrawerWrapper
      open={actionDrawer.open}
      onClose={onCloseActionDrawer}
      width={'62%'}
    >
      {renderView(activeScreen)}
      <Modal
        open={openUploadModal}
        onClickClose={() => setOpenUploadModal(false)}
        modalContent={renderUploadModal()}
        customModalStyle={{
          width: '48%',
          height: '65%',
          borderRadius: 16,
          minWidth: 480,
          minHeight: 440,
          padding: 50,
          paddingRight: 70,
          paddingLeft: 70,
        }}
        customModalCloseButtonStyle={{
          color: '#9295A5',
        }}
      />
      <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
      />
    </DrawerWrapper>
  );
};
