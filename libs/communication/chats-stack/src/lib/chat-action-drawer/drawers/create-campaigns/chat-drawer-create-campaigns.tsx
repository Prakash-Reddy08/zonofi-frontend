import React, { useContext, useState, useRef, ClipboardEvent } from 'react';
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
  useLazyGetCampaignByIdQuery,
  useSendCampaignsMutation,
  getWorkspace,
  getSelectedPrincipal,
  useGetLoggedInUserType,
  useUpdateCampaignMutation,
  useSendChannelCampaignMutation,
  CampaignItem,
  getUserData,
  store,
  SendChannelCampaignRequest,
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
import { ChatMobileLayout } from '../../../chat-mobile-layout/chat-mobile-layout';
import { TemplatePreviewBubble } from './template-preview-bubble';
import { Avatar } from '@zonofi/chats-web';
import Helmet from 'react-helmet';

// declare global {
//   interface Window {
//     FB: any;
//     fbAsyncInit: () => void;
//   }
// }

interface ChatDrawerForCreateCampaign {}

interface fileData {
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
  const user = getUserData(store.getState());
  const userId = user?.id;

  const [fetchCampaignById, campaignByIdResponse] =
    useLazyGetCampaignByIdQuery();
  const workspace = useAppSelector(getWorkspace);
  const selectedSeller = useAppSelector(getSelectedPrincipal);
  const loggedInUserType = useGetLoggedInUserType();
  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();
  const [sendCampaign] = useSendCampaignsMutation();
  const [sendChannelCampaign] = useSendChannelCampaignMutation();
  const [updateCampaign, updateCampaignResponse] = useUpdateCampaignMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [selectedCampaignType, setSelectedCampaignType] =
    useState<string>('order');
  const [selectedCampaignId, setSelctedCampaignId] = useState('');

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

  console.log('currentChannel', currentChannel);

  const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
  React.useEffect(() => {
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

  const clearData = () => {
    setCampaignDescription('');
    setCampaignName('');
    setFileData({
      uri: '',
      type: '',
      data: '',
    });
    setSelectedIds([]);
    setFileUploaded(false);
  };

  React.useEffect(() => {
    clearData();
    return () => {
      setActiveScreen(ActiveCampaignView.Campaign_List_View);
    };
  }, [actionDrawer]);

  React.useEffect(() => {
    if (campaignByIdResponse?.data?.data && campaignByIdResponse?.isSuccess) {
      setCampaignName(campaignByIdResponse?.data?.data?.name ?? '');
      setCampaignDescription(
        campaignByIdResponse?.data?.data?.description ?? ''
      );

      setFileData({
        ...fileData,
        uri: campaignByIdResponse?.data?.data?.assets?.[0]?.source ?? '',
      });
      setSelectedIds(
        campaignByIdResponse?.data?.data?.productVariants?.map((x) => x?.id) ??
          []
      );
      if (campaignByIdResponse?.data?.data?.assets?.[0]?.source) {
        setFileUploaded(true);
      } else {
        setFileUploaded(false);
      }

      setActiveScreen(ActiveCampaignView.CREATE_CAMPAIGN_VIEW);
    }
  }, [campaignByIdResponse]);

  React.useEffect(() => {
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

  const fetchCreateCampaign = async () => {
    const formData = new FormData();

    formData.append('name', campaignName);
    formData.append('description', campaignDescription);
    selectedIds?.forEach((id) => {
      //@ts-ignore
      formData.append('productVariants[]', id);
    });
    formData.append('type', selectedCampaignType);
    formData.append('customerIds[]', currentChannel?.customerId || '')

    if (fileData?.uri?.startsWith('https')) {
      updateCampaign({
        workspaceId,
        sellerWorkspaceId: selectedPrincipal?.sellerId || workspaceId,
        campaignId: selectedCampaignId,
        body: {
          name: campaignName,
          description: campaignDescription,
          type: selectedCampaignType,
          productVariants: selectedIds,
        },
      });
      setSelectedIds([]);
    } else {
      const file = base64ToFile(
        fileData?.uri,
        uploadedFileDetails?.name?.slice(0, 25) ?? 'image.png'
      );
      formData.append('files', file);
      setSelectedIds([]);
      createCampaign({
        workspaceId,
        sellerWorkspaceId: selectedPrincipal?.sellerId || workspaceId,
        body: formData,
      });
    }
  };

  const fetchSendCampaign = (campaignItem: CampaignItem) => {
    const formData = new FormData();
    const products = campaignItem?.productVariants?.map((x) => ({
      name: x?.translations?.[0]?.name,
      price: x?.productVariantPrices?.[0]?.price,
      qty: x?.productVariantAttribute?.minOrderQty ?? 0,
    }));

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
        assetUrl: campaignItem?.assets?.[0]?.source,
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
          assetUrl: campaignItem?.assets?.[0]?.source,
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
    if (currentChannel?.channelType === 'T') {
      sendChannelCampaign(sendChannelCampaignPayload);
    } else {
      sendCampaign({
        body: formData,
        sellerWorkspaceId: selectedPrincipal?.sellerId || workspaceId,
      });
    }

    setActiveScreen(ActiveCampaignView.Campaign_List_View);
  };

  React.useEffect(() => {
    if (createCampaignResponse?.isSuccess && createCampaignResponse?.data) {
      setToastMsg({
        toast: true,
        toastType: ToastType.SUCCESS,
        msg: 'Campaign Created Successfully',
        title: ToastType.SUCCESS,
      });
      fetchSendCampaign(createCampaignResponse?.data?.data);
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
      setActiveScreen(ActiveCampaignView.CREATE_CAMPAIGN_VIEW);
    }
    if (toastMsg) {
      setTimeout(() => {
        setToastMsg({ ...toastMsg, title: '', msg: '', toast: false });
      }, 5000);
    }
  }, [createCampaignResponse]);

  React.useEffect(() => {
    if (updateCampaignResponse?.isSuccess && updateCampaignResponse?.data) {
      setToastMsg({
        toast: true,
        toastType: ToastType.SUCCESS,
        msg: 'Campaign Updated Successfully',
        title: ToastType.SUCCESS,
      });
    } else if (updateCampaignResponse?.isError) {
      setToastMsg({
        toast: true,
        toastType: ToastType.ERROR,
        msg:
          //@ts-ignore
          createCampaignResponse?.data?.message?.message ??
          'Somthing Went Wrong',
        title: ToastType.ERROR,
      });
    }
    if (toastMsg) {
      setTimeout(() => {
        setToastMsg({ ...toastMsg, title: '', msg: '', toast: false });
      }, 5000);
    }
  }, [updateCampaignResponse]);

  const sendCampaigns = () => {
    if (campaignByIdResponse?.data?.data) {
      fetchSendCampaign(campaignByIdResponse?.data?.data);
    }
  };

  const fetchCampaignDetails = (id: string) => {
    setSelctedCampaignId(id);
    fetchCampaignById({
      workspaceId,
      sellerWorkspaceId: selectedPrincipal?.sellerId || workspaceId,
      campaignId: id,
      customerId: currentChannel?.customerId ?? '',
    });
  };

  const isContinueEnable =
    (fileData?.uri &&
      !_.isEmpty(fileData?.uri) &&
      !_.isEmpty(campaignName) &&
      !_.isEmpty(campaignDescription) &&
      activeScreen === ActiveCampaignView.CREATE_CAMPAIGN_VIEW) ||
    (activeScreen === ActiveCampaignView.PRODUCT_SELECT_VIEW &&
      selectedIds?.length > 0);

  const openFileSelector = () => {
    getDocumentAsync({})
      .then((result: any) => {
        const file = result?.output[0].file;

        setFileData({
          uri: result?.output[0].uri as string,
          type: result?.output[0].file.type,
          data: result?.output[0].data,
        });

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
                    src={fileData?.uri}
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

  const shareUrll = () => {

    if (navigator.share) {
      console.log("return the navigatore")
      navigator
        .share({
          url: "https://app-qa.zono.digital/admin/thread'",
          title: 'Sharing Cool things',
          text: 'Check out my really cool website.',
        })
        .then(() => console.log('Shared successfully!'))
        .catch((error) => console.error('Sharing failed:', error));

      return;
    } else {
      const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${
        shareUrl
      }`;
      window.open(facebookShareUrl, '_blank', 'noopener,noreferrer');
    }
  };
  // console.log(fileData, 'return the fileDAta');
  // React.useEffect(() => {
  //   if (!window.FB) {
  //     ((d: Document, s: string, id: string) => {
  //       const fjs = d.getElementsByTagName(s)[0] as HTMLScriptElement | null;
  //       if (d.getElementById(id)) return;
  //       console.log('sdk useCase');
  //       const js = d.createElement(s) as HTMLScriptElement;
  //       js.id = id;
  //       js.src = 'https://connect.facebook.net/en_US/sdk.js';

  //       // Ensure fjs and its parentNode are non-null before inserting the new script
  //       if (fjs && fjs.parentNode) {
  //         fjs.parentNode.insertBefore(js, fjs);
  //       }
  //     })(document, 'script', 'facebook-jssdk');
  //   }
  //   window.fbAsyncInit = function () {
  //     window.FB.init({
  //       appId: '344418548727963', // Replace with your Facebook App ID
  //       autoLogAppEvents: true,
  //       xfbml: true,
  //       version: 'v10.0',
  //     });
  //   };
  // }, []);

  const title = 'Zotok Campaign';
  const description = 'Description about Campaign';
  const imageUrl = '	https://www.zotok.ai/HomePageSlider/Slide_01.png';

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  // const shareOnFacebook = () => {
  //   const urlll = 'https://google.com';
  //   const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
  //     urlll
  //   )}&quote=${encodeURIComponent(description)}`;
  //   window.open(shareUrl, '_blank', 'width=600,height=400');
  //   // window.FB.ui(
  //   //   {
  //   //      display: 'popup',
  //   //     method: 'share',
  //   //     href: 'https://app-qa.zono.digital/admin/thread',
  //   //     quote: `${title} - ${description}`,
  //   //   },
  //   //   function (response: any) {
  //   //     if (response && !response.error_message) {
  //   //       console.log('Post was shared');
  //   //     } else {
  //   //       console.log('Error while sharing');
  //   //     }
  //   //   }
  //   // );
  // };

  const shareOnFacebook = () => {
    //@ts-ignore
    window.FB.ui(
      {
        display: 'popup',
        method: 'share',
        href: 'https://app-qa.zono.digital/admin/thread',
      },
      function (response: any) {
        if (response && !response.error_message) {
          console.log('Post was shared');
        } else {
          console.log(response, 'return the response');
          console.log('Error while sharing');
        }
      }
    );
  };
  const shareUrl = encodeURIComponent(
    'https://app-qa.zono.digital/admin/thread'
  );

  // Event handler to open the Facebook share dialog
  const handleFacebookShare = () => {
    const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`;
    window.open(facebookShareUrl, '_blank', 'noopener,noreferrer');
  };

  const shareOnFeed = () => {
    //@ts-ignore

    window.FB.ui(
      {
        display: 'popup',
        method: 'feed',
        name: 'ZoTok Campaign', // Title of the post
        description: 'A description of the ZoTok Campaign',
        link: 'https://app-qa.zono.digital/admin/thread',
        picture:imageUrl,
      },
      function (response: any) {
        if (response && !response.error_message) {
          console.log('Post was shared');
        } else {
          console.log('Error while sharing');
        }
      }
    );
  };

  // const shareOnFacebook = () => {
  //   const title = 'facebook title';
  //   const description = 'facebook description';
  //   const link = 'facebook link';
  //   const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
  //     link
  //   )}&quote=${encodeURIComponent(title + ' - ' + description)}`;
  //   window.open(url, '_blank', 'noopener,noreferrer');
  // };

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

  const renderCreateCampaignView = () => (
    <main className="chat-drawer-main create-campaign-container">
      <ChatDetailsHeader onClose={onCloseActionDrawer} />
      <div className="create-campaign-container">
        <div className="header-section">
          <div className="header-content">
            <div
              className="back-icon"
              onClick={() => {
                if (activeScreen === ActiveCampaignView.CREATE_CAMPAIGN_VIEW) {
                  clearData();
                  setActiveScreen(ActiveCampaignView.Campaign_List_View);
                } else if (
                  activeScreen === ActiveCampaignView.PRODUCT_SELECT_VIEW
                ) {
                  setActiveScreen(ActiveCampaignView.CREATE_CAMPAIGN_VIEW);
                }
              }}
            >
              <img src={SHARED_SVGS.LeftArrow} alt="" />
            </div>
            <div className="title" style={theme.fontConfig.semiBold}>
              Create Campaign
            </div>
          </div>
        </div>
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
                <div
                  style={{
                    ...theme.fontConfig.semiBold,
                    ...globalStyles.font12,
                    ...globalStyles.mB8,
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
                <div
                  style={{
                    ...theme.fontConfig.semiBold,
                    lineHeight: '16px',
                    ...globalStyles.mB12,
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
                  onChange={(e) => setSelectedCampaignType(e?.target?.value)}
                >
                  <FormControlLabel
                    value="order"
                    style={{ alignItems: 'flex-start' }}
                    control={
                      <Radio
                        style={{ zIndex: 20, fontSize: 20, color: '#32A7E8' }}
                        checked={selectedCampaignType === 'order'}
                      />
                    }
                    label={
                      <div style={{ ...globalStyles.flexColumn, marginTop: 8 }}>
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
                          Display products with prices for your buyers to place
                          orders
                        </div>
                      </div>
                    }
                  />
                  <FormControlLabel
                    value="enquiry"
                    style={{ alignItems: 'flex-start' }}
                    control={
                      <Radio
                        style={{ zIndex: 20, fontSize: 20, color: '#32A7E8' }}
                        checked={selectedCampaignType === 'enquiry'}
                      />
                    }
                    label={
                      <div style={{ ...globalStyles.flexColumn, marginTop: 8 }}>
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
              </div>
              <div className="content-right-container">
                <div className="preview-container">
                  <div className="preview-header">
                    <img
                      src={SHARED_SVGS.ZotokIcon}
                      alt=""
                      style={{ ...globalStyles.mR8 }}
                    />
                    <div
                      style={{
                        ...theme.fontConfig.semiBold,
                        ...globalStyles.font13,
                      }}
                    >
                      Zotok powered by Zono
                    </div>
                  </div>
                  <div
                    className="preview-content"
                    style={{
                      backgroundImage: `url(${SHARED_SVGS.WhatsAppBackground})`,
                      maxHeight: 500,
                      overflowY: 'scroll',
                      borderRadius: 18,
                    }}
                  >
                    <div className="bubble-container">
                      <div className="avatar">
                        <Avatar
                          size="mini"
                          title={currentChannel?.channelName}
                          id={currentChannel?.id}
                          variant={'user'}
                        />
                      </div>
                      <div className="preview-card">
                        <div
                          className="text"
                          style={{
                            ...theme.fontConfig.semiBold,
                          }}
                        >
                          You
                        </div>
                        {fileData?.uri &&
                        !_.isEmpty(fileData?.uri) &&
                        fileUploaded ? (
                          <div
                            className="image-container"
                            style={{
                              backgroundImage: `url(${fileData?.uri})`,
                            }}
                          />
                        ) : (
                          <div className="empty-image-container">
                            <img src={SHARED_SVGS.PhotoIcon} alt="" />
                            <div
                              style={{
                                ...theme.fontConfig.regular,
                                ...globalStyles.font12,
                              }}
                            >
                              No Image
                            </div>
                          </div>
                        )}
                        <div
                          style={{
                            ...globalStyles.mL16,
                            ...globalStyles.mR16,
                          }}
                        >
                          <div
                            style={{
                              ...theme.fontConfig.semiBold,
                              ...globalStyles.font14,
                              lineHeight: '20px',
                              ...globalStyles.mT12,
                            }}
                          >
                            {`🏠 ${
                              loggedInUserType === 'distributor'
                                ? selectedSeller?.spaceName
                                : workspace?.spaceName
                            }`}
                          </div>
                          <div
                            style={{
                              ...theme.fontConfig.semiBold,
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'clip',
                            }}
                          >
                            -------------------------------------
                          </div>
                          {!_.isEmpty(campaignName) ? (
                            <div
                              style={{
                                ...theme.fontConfig.semiBold,
                                ...globalStyles.font14,
                                ...globalStyles.mT12,
                                wordWrap: 'break-word',
                              }}
                            >
                              {campaignName}
                            </div>
                          ) : (
                            <div
                              style={{
                                ...theme.fontConfig.regular,
                                ...globalStyles.mT12,
                                lineHeight: '19px',
                              }}
                              className="content-grey"
                            >
                              Enter campaign title
                            </div>
                          )}
                          {!_.isEmpty(campaignDescription) ? (
                            <div
                              style={{
                                ...theme.fontConfig.regular,
                                ...globalStyles.font14,
                                ...globalStyles.mT12,
                                wordWrap: 'break-word',
                              }}
                            >
                              {`Amazing Offer on ${campaignDescription}`}
                            </div>
                          ) : (
                            <div
                              style={{
                                ...theme.fontConfig.regular,
                                ...globalStyles.mT12,
                                lineHeight: '19px',
                              }}
                              className="content-grey"
                            >
                              <span
                                style={{
                                  ...theme.fontConfig.regular,
                                  color: theme.text.primary,
                                }}
                              >
                                Amazing Offer on{' '}
                              </span>
                              <br />
                              Enter campaign description here…
                            </div>
                          )}
                          <div
                            style={{
                              ...theme.fontConfig.semiBold,
                              ...globalStyles.mT12,
                              ...globalStyles.font14,
                            }}
                          >
                            {`🔥Hurry up !!! Get your exclusive quote today.`}
                          </div>
                        </div>

                        <div className="hr-line" style={globalStyles.mT12} />
                        <div
                          className="bottom-button"
                          style={{
                            ...theme.fontConfig.semiBold,
                            ...globalStyles.font14,
                          }}
                        >
                          Know More
                        </div>
                        <div className="hr-line" />
                        <div
                          className="bottom-button"
                          style={{
                            ...theme.fontConfig.semiBold,
                            ...globalStyles.font14,
                          }}
                        >
                          May Be Later
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* <ChatMobileLayout>
                  <TemplatePreviewBubble />
                </ChatMobileLayout> */}
              </div>
            </div>
          </div>
        ) : (
          <ProductDetails
            setSelectedIds={setSelectedIds}
            selectedIds={selectedIds}
          />
        )}
      </div>
      <div
        className="footer-container"
        style={{
          justifyContent:
            activeScreen === ActiveCampaignView.PRODUCT_SELECT_VIEW ||
            fileData?.uri?.startsWith('https')
              ? 'space-between'
              : 'flex-end',
        }}
      >
        {(activeScreen === ActiveCampaignView.PRODUCT_SELECT_VIEW ||
          fileData?.uri?.startsWith('https')) && (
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
              {selectedIds?.length > 0 ||
              (activeScreen === ActiveCampaignView.CREATE_CAMPAIGN_VIEW &&
                fileData?.uri?.startsWith('https'))
                ? `${selectedIds?.length} Products Selected`
                : 'Select Products'}
            </div>
            {activeScreen === ActiveCampaignView.CREATE_CAMPAIGN_VIEW &&
              fileData?.uri?.startsWith('https') && (
                <div
                  className="continue-button"
                  style={{
                    ...theme.fontConfig.semiBold,
                    backgroundColor: '#32A7E8',
                    cursor: 'pointer',
                    ...globalStyles.mL14,
                  }}
                  onClick={() => {
                    setActiveScreen(ActiveCampaignView.PRODUCT_SELECT_VIEW);
                  }}
                >
                  Edit Products
                </div>
              )}
          </div>
        )}

        {fileData?.uri?.startsWith('https') ? (
          activeScreen === ActiveCampaignView.PRODUCT_SELECT_VIEW ? (
            <div
              className="continue-button"
              style={{
                ...theme.fontConfig.semiBold,
                backgroundColor: isContinueEnable ? '#32A7E8' : '#999',
                cursor: isContinueEnable ? 'pointer' : 'default',
                ...globalStyles.mR10,
              }}
              onClick={() => {
                setActiveScreen(ActiveCampaignView.CREATE_CAMPAIGN_VIEW);
              }}
            >
              Save
            </div>
          ) : (
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <div
                className="continue-button"
                style={{
                  ...theme.fontConfig.semiBold,
                  backgroundColor: isContinueEnable ? '#32A7E8' : '#999',
                  cursor: isContinueEnable ? 'pointer' : 'default',
                  ...globalStyles.mR10,
                }}
                onClick={() => {
                  if (!currentChannel?.isLockedCustomer) {
                    fetchCreateCampaign();
                  } else {
                    setCustomerLockedMsg();
                  }
                }}
              >
                Update
              </div>
              <div
                className="continue-button"
                style={{
                  ...theme.fontConfig.semiBold,
                  backgroundColor: isContinueEnable ? '#32A7E8' : '#999',
                  cursor: isContinueEnable ? 'pointer' : 'default',
                }}
                onClick={() => {
                  if (
                    !currentChannel?.isLockedCustomer &&
                    currentChannel?.type !== 'T'
                  ) {
                    sendCampaigns();
                  } else if (
                    !currentChannel?.isLockedCustomer &&
                    currentChannel?.type === 'T'
                  ) {
                    // Handle T type case
                  } else {
                    setCustomerLockedMsg();
                  }
                }}
              >
                Send
              </div>
              <div>
                <Helmet>
                  <title>{title || 'Default Title'}</title>
                  <meta
                    name="description"
                    content={description || 'Default description'}
                  />
                  <meta
                    property="og:url"
                    content="https://app-qa.zono.digital/admin/thread"
                  />
                  <meta property="og:type" content="website" />
                  <meta
                    property="og:title"
                    content={title || 'Default Title'}
                  />
                  <meta
                    property="og:description"
                    content={description || 'Default description'}
                  />
                  <meta property="og:image" content={imageUrl} />
                  <meta property="og:image:type" content="image/*" />
                  <meta property="og:quote" content={'quote description'} />
                  <meta property="og:hashtag" content={'#defaultHashtag'} />
                </Helmet>
                <button onClick={shareOnFacebook}>Share FB</button>
                <button onClick={shareUrll}>share</button>
                <button onClick={shareOnFeed}>Feed</button>
                <a href="https://www.facebook.com/sharer/sharer.php?u=https://app-qa.zono.digital/admin/thread">
                  Share anchor
                </a>
              </div>
            </div>
          )
        ) : (
          <div
            className="continue-button"
            style={{
              ...theme.fontConfig.semiBold,
              backgroundColor: isContinueEnable ? '#32A7E8' : '#999',
              cursor: isContinueEnable ? 'pointer' : 'default',
            }}
            onClick={() => {
              if (!currentChannel?.isLockedCustomer) {
                if (isContinueEnable) {
                  if (
                    activeScreen === ActiveCampaignView.CREATE_CAMPAIGN_VIEW
                  ) {
                    setActiveScreen(ActiveCampaignView.PRODUCT_SELECT_VIEW);
                  } else {
                    fetchCreateCampaign();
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
            {fileData?.uri?.startsWith('https')
              ? 'Modify Campaign'
              : ' Create Campaign'}
          </div>
        </div>
      </main>
    );
  };
  const renderUploadButton = () => {
    return fileUploaded && !openUploadModal ? (
      <div
        className="uploaded-container"
        style={{
          backgroundImage: _.isEmpty(error)
            ? `url(${fileData?.uri})`
            : undefined,
          backgroundSize: 'cover',
          backgroundRepeat: 'repeat',
        }}
      >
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
          !fileData?.uri?.startsWith('https') && (
            <div className="close-icon">
              <COMMS_SVGS.CloseCross
                height={12}
                color={colors.gray.primary}
                onClick={cancelUpload}
                style={{ cursor: 'pointer' }}
              />
            </div>
          )
        )}
      </div>
    ) : (
      // cancelUpload();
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
            clearData={clearData}
          />
        );
      default:
        return null;
    }
  };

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
