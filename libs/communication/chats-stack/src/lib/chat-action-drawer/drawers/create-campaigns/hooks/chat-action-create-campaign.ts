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
  useSendChannelCampaignMutation,
  getUserData,
  store,
  SendChannelCampaignRequest,
  useLazyGetCampaignDetailsQuery,
  useLazyGetCampaignDetailsV2Query,
  usePublishCampaignMutation,
  useRemoveProductFromCampaignMutation,
  CampaignTemplate,
  CampaignMessage,
  WhatsappTemplateData,
  useUploadOrgsWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import uuid from 'react-native-uuid';
import { checkIsValidFile, uploadVideoToS3 } from '@zonofi/common';
import _ from 'lodash';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';
import dayjs from 'dayjs';

export interface fileData {
  uri: string;
  type: string;
  data: any;
  fileName?: string;
}

interface DropdownOptions {
  [key: number]: HTMLElement | null;
}

export const useChatActionCreateCampaign = () => {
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
  const [getPresignedUrl] = useUploadOrgsWorkspaceDocumentsMutation();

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
  const [createDraftCampaign, createDraftCampaignResponse] =
    useCreateCampaignMutation();
  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();
  const [sendCampaign] = useSendCampaignsMutation();
  const [publishCampaignAPI, publishCampaignAPIResponse] =
    usePublishCampaignMutation();
  const [sendChannelCampaign] = useSendChannelCampaignMutation();
  const [campaignEdit, setCampaignEdit] = useState(true);

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [selectedCampaignType, setSelectedCampaignType] =
    useState<string>('ORDER');
  const [selectedProductView, setSelectedProductView] =
    useState<string>('LIST');
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>();
  const [sendNow, setSendNow] = useState<boolean>(false);
  const [base64Uri, setBase64Uri] = useState<string>('');
  const [whatsAddEnabled, setWhatsAddEnabled] = useState(false);
  const [addId, setAddId] = useState('');
  const [postId, setPostId] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<CampaignTemplate>();
  const [dateError, setDateError] = useState<string>('');
  const textFieldWrapperRef = useRef<HTMLDivElement | null>(null);
  const [scheduleEnable, setScheduleEnable] = useState(false);
  const [timings, setTimings] = useState<{
    startDate: any;
    startTime: any;
    endDate: any;
    endTime: any;
  }>({
    startDate: '',
    startTime: '',
    endDate: '',
    endTime: '',
  });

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
    fileName: '',
  });

  const [anchorEls, setAnchorEls] = useState<DropdownOptions>({});

  const handleDropdownClick = (index: number, event: any) => {
    setAnchorEls((prev) => ({ ...prev, [index]: event.currentTarget }));
  };

  const handleDropdownClose = (index: number) => {
    setAnchorEls((prev) => ({ ...prev, [index]: null }));
  };
  const [openStates, setOpenStates] = useState<boolean[]>(
    selectedTemplate?.messages?.map(() => false) || []
  );

  const handleOpen = (index: number) => {
    const updatedStates = [...openStates];
    updatedStates[index] = true;
    setOpenStates(updatedStates);
  };

  const handleClose = (index: number) => {
    const updatedStates = [...openStates];
    updatedStates[index] = false;
    setOpenStates(updatedStates);
  };

  const setData = (
    newData: { id: string; value: string; msgId: string; isActive: boolean }[]
  ) => {
    const updatedArray =
      newData
        ?.map((x: any) => x?.value)
        ?.map((y) =>
          Object.values(CampaignMessage)?.includes(y) ? `{{${y}}}` : y
        ) ?? [];

    const components = selectedTemplate?.template?.components?.map((x) => {
      if (x?.type === 'BODY') {
        const example = {
          ...x?.example,
          body_text: [updatedArray],
        };
        return {
          ...x,
          example,
        };
      } else {
        return x;
      }
    });
    if (selectedTemplate && components) {
      const updatedTemplate = {
        ...selectedTemplate,
        messages: newData,
        components,
        template: { ...selectedTemplate.template, components },
      };

      setSelectedTemplate(updatedTemplate);
    }
  };

  const handleMenuItemClick = (
    index: number,
    value: CampaignMessage,
    item: {
      id: string;
      value: string;
      msgId: string;
      isActive: boolean;
    },
    isActive: boolean
  ) => {
    const updatedData = selectedTemplate?.messages?.map((x) => {
      if (x?.msgId === item?.msgId) {
        return {
          ...x,
          id: value,
          value: value,
          isActive: true,
        };
      }
      return { ...x, isActive };
    });
    setData(updatedData ?? []);
    handleDropdownClose(index);
  };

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

  const getAllowedMemeTypes = () => {
    if (selectedTemplate?.productView === 'CUSTOM') {
      switch (selectedTemplate?.headerDetails?.campaignHeaderFormat) {
        case 'IMAGE':
          return ['image/jpeg', 'image/png', 'image/webp'];
        case 'VIDEO':
          return ['video/mp4', 'video/quicktime', 'video/webm', 'video/3gpp'];
        case 'DOCUMENT':
          return [
            'application/vnd.ms-excel',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'text/csv',
            'application/pdf',
            'text/plain',
          ];
        default:
          return [];
      }
    } else {
      return ['image/jpeg', 'image/png', 'image/webp'];
    }
  };

  const UploadFileToS3 = (campaignId: string) => {
    let presignedUrl: string = '';
    getPresignedUrl({
      sellerWorkspaceId: workspace.id,
      body: {
        documentType: 'campaigns',
        entityId: `${campaignId}/${fileData?.fileName}`,
        mimeType: fileData?.type,
      },
    })
      .unwrap()
      .then(async (response) => {
        presignedUrl = response?.presignedUrl?.presignedUrl;
        try {
          console.log('Uploading ', uploadedFileDetails);
          await uploadVideoToS3(presignedUrl, {
            type: fileData?.type,
            uri: fileData?.uri,
          });
          console.log('Uploaded To S3');
          const urlObject = new URL(presignedUrl);
          const url = urlObject.origin + urlObject?.pathname;

          fetchCreateCampaign(true, 'update', '', url, campaignId);
          // onClickPublish(false, url, campaignId);
        } catch (e) {
          console.error(e);
        }
      })
      .catch((e) => {
        console.log('Error getting presigned URL : ', e);
      });
  };

  const getFileUploadOptions = () => {
    if (
      (selectedTemplate?.productView === 'CUSTOM' &&
        selectedTemplate?.headerDetails?.campaignHeaderFormat === 'IMAGE') ||
      selectedTemplate?.productView === 'LIST'
    ) {
      setOpenUploadModal(true);
    } else {
      setFileUploaded(true);
    }
  };

  useEffect(() => {
    if (uploadedFileDetails) {
      const fileSize = getFileSize(uploadedFileDetails.size);
      const videoValidation =
        selectedTemplate?.headerDetails?.campaignHeaderFormat === 'VIDEO' &&
        fileSize.size > 16;
      const imageValidation =
        selectedTemplate?.headerDetails?.campaignHeaderFormat === 'IMAGE' &&
        fileSize.size > 5;
      const docformatValidation =
        selectedTemplate?.headerDetails?.campaignHeaderFormat === 'DOCUMENT' &&
        fileSize.size > 5;
      const errorMsg =
        selectedTemplate?.headerDetails?.campaignHeaderFormat === 'VIDEO'
          ? Strings.VIDEO_SIZE_EXCEEDED_ERROR
          : selectedTemplate?.headerDetails?.campaignHeaderFormat === 'IMAGE'
          ? Strings.IMAGE_SIZE_EXCEEDED_ERROR
          : Strings.DOC_SIZE_EXCEEDED_ERROR;
      if (
        (videoValidation || imageValidation || docformatValidation) &&
        fileSize.unit === 'mb'
      ) {
        setFileUploaded(true);
        setError(Strings.FILE_SIZE_EXCEEDED_ERROR);
      } else if (
        !checkIsValidFile(uploadedFileDetails, getAllowedMemeTypes())
      ) {
        setFileUploaded(true);
        setError(errorMsg);
      } else {
        setFileSize(fileSize);
        getFileUploadOptions();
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
    setCampaignName('');
    setFileData({
      uri: '',
      type: '',
      data: '',
      fileName: '',
    });
    setTimings({
      startDate: '',
      startTime: '',
      endDate: '',
      endTime: '',
    });
    setWhatsAddEnabled(false);
    setScheduleEnable(false);
    setPostId('');
    setAddId('');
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
    const data = campaignByIdResponse?.data?.data;
    setCampaignName(data?.campaignName ?? '');
    setPostId(data?.postId ?? '');
    setAddId(data?.adId ?? '');
    if (data?.template) {
      const campaign = JSON.parse(data?.template) as WhatsappTemplateData;
      const headerBody = campaign?.components?.find(
        (x) => x?.type === 'HEADER'
      );
      const campaignBody = campaign?.components?.find(
        (x) => x?.type === 'BODY'
      );

      const carouselBody = campaign?.components?.find(
        (x) => x?.type === 'CAROUSEL'
      );

      const footerText =
        campaign?.components?.find((x) => x?.type === 'FOOTER')?.text ?? '';

      const isfooterIncludes =
        !_.isUndefined(footerText) && !_.isEmpty(footerText);

      const buttons =
        campaign?.components
          ?.find((x) => x?.type === 'BUTTONS')
          ?.buttons?.map((x) => x?.text) ?? [];

      const headerDetails = {
        campaignHeaderFormat: headerBody?.format ?? '',
        headerText: headerBody?.text ?? '',
        dataUrl: headerBody?.example?.header_handle?.[0] ?? '',
      };

      const bodyTextValues = campaignBody?.example?.body_text?.[0] ?? [];
      const campaignDescription =
        campaignBody?.text.replace(
          /\*?\{\{(\d)\}\}\*?/g,
          (_, index) => bodyTextValues[index - 1]
        ) ?? '';

      const productList =
        carouselBody?.cards?.map((x) => {
          const imgUrl =
            x?.components?.find((y) => y?.type === 'HEADER')?.example
              ?.header_handle?.[0] ?? '';
          const carouselBody_ = x?.components?.find((y) => y?.type === 'BODY');
          const bodyTextValues = carouselBody_?.example?.body_text?.[0] ?? [];
          const productDescription =
            x?.components?.find((y) => y?.type === 'BODY')?.text ?? '';
          const carouselButtons =
            x?.components
              ?.find((y) => y?.type === 'BUTTONS')
              ?.buttons?.map((x) => x?.text) ?? [];

          return {
            imgUrl,
            productDescription: productDescription,
            carouselButtons,
            messages: bodyTextValues?.map((x, index) => ({
              id: `message${index}`,
              value: x,
            })),
          };
        }) ?? [];

      const messages = campaignBody?.example?.body_text?.[0]
        ? campaignBody?.example?.body_text?.[0]?.map((value, index) => ({
            id: Object.values(CampaignMessage)?.includes(
              value?.replace('{{', '')?.replace('}}', '') as CampaignMessage
            )
              ? value?.replace('{{', '')?.replace('}}', '')
              : CampaignMessage.CUSTOM_MESSAGE,
            value: Object.values(CampaignMessage)?.includes(
              value?.replace('{{', '')?.replace('}}', '') as CampaignMessage
            )
              ? value?.replace('{{', '')?.replace('}}', '')
              : '',
            msgId: Object.values(CampaignMessage)?.includes(
              value?.replace('{{', '')?.replace('}}', '') as CampaignMessage
            )
              ? value?.replace('{{', '')?.replace('}}', '')
              : `customTemplate${index}`,
            isActive: false,
          }))
        : [];
      const messages_ = campaignBody?.example?.body_text?.[0] ?? [];
      const template = {
        campaignTitle: campaign?.name,
        environment: campaign?.name?.includes('prod') ? 'prod' : 'qa',
        campaignName: data?.campaignName,
        campaignDescription,
        templateDescription: campaignBody?.text ?? '',
        productView: data?.imagePreview,
        productList,
        messages,
        footerText,
        template: campaign,
        isfooterIncludes,
        headerDetails,
        buttons,
      };

      setSelectedTemplate(template);
    }
    if (
      (data?.postId && !_.isEmpty(data?.postId)) ||
      (data?.adId && !_.isEmpty(data?.adId))
    ) {
      setWhatsAddEnabled(true);
    }

    if (!_.isEmpty(data?.startDate) && !_.isEmpty(data?.endDate)) {
      setScheduleEnable(true);
    }

    setFileData({
      ...fileData,
      uri: data?.source ?? '',
    });

    if (data?.source) {
      setFileUploaded(true);
    } else {
      setFileUploaded(false);
    }
    data?.type && setSelectedCampaignType(data?.type);
    data?.imagePreview && setSelectedProductView(data?.imagePreview);

    let dateError = '';
    const start = !_.isEmpty(data?.startDate)
      ? dayjs(data?.startDate, 'DD-MM-YYYY HH:mm:ss')
      : '';
    const end = !_.isEmpty(data?.endDate)
      ? dayjs(data?.endDate, 'DD-MM-YYYY HH:mm:ss')
      : '';
    const now = dayjs(); // Current date and time
    if (
      (typeof start !== 'string' && start.isBefore(now)) ||
      (typeof end !== 'string' && end.isBefore(now))
    ) {
      dateError =
        'Both Start Date and End Date must be earlier than the current date and time';
    } else if (
      typeof start !== 'string' &&
      typeof end !== 'string' &&
      start.isAfter(end)
    ) {
      dateError = 'Start Date cannot be later than End Date';
    }
    setDateError(dateError);

    const timings = {
      ...(!_.isEmpty(data?.startDate)
        ? { startDate: dayjs(data?.startDate, 'DD-MM-YYYY HH:mm:ss') }
        : { startDate: '' }),
      ...(!_.isEmpty(data?.startDate)
        ? { startTime: dayjs(data?.startDate, 'DD-MM-YYYY HH:mm:ss') }
        : { startTime: '' }),
      ...(!_.isEmpty(data?.endDate)
        ? { endDate: dayjs(data?.endDate, 'DD-MM-YYYY HH:mm:ss') }
        : { endDate: '' }),
      ...(!_.isEmpty(data?.endDate)
        ? { endTime: dayjs(data?.endDate, 'DD-MM-YYYY HH:mm:ss') }
        : { endTime: '' }),
    };
    setTimings(timings);
  };

  const isSaveDisabled =
    _.isEmpty(campaignName) ||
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
    let dateError = '';
    const start = !_.isEmpty(timings?.startDate)
      ? dayjs(
          `${timings?.startDate?.format('YYYY-MM-DD')} ${
            !_.isEmpty(timings?.startTime)
              ? timings?.startTime?.format('HH:mm:ss')
              : '00:00:00'
          }`,
          'YYYY-MM-DD HH:mm:ss'
        )
      : '';
    const end = !_.isEmpty(timings?.endDate)
      ? dayjs(
          `${timings?.endDate?.format('YYYY-MM-DD')} ${
            !_.isEmpty(timings?.endTime)
              ? timings?.endTime?.format('HH:mm:ss')
              : '00:00:00'
          }`,
          'YYYY-MM-DD HH:mm:ss'
        )
      : '';

    const now = dayjs(); // Current date and time
    if (
      (typeof start !== 'string' && start.isBefore(now)) ||
      (typeof end !== 'string' && end.isBefore(now))
    ) {
      dateError =
        'Note: Both Start Date and End Date must be earlier than the current date and time';
    } else if (
      typeof start !== 'string' &&
      typeof end !== 'string' &&
      start.isAfter(end)
    ) {
      dateError = 'Note: Start Date cannot be later than End Date';
    }

    setDateError(dateError);
  }, [timings]);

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
    if (selectedTemplate) {
      setSelectedProductView(selectedTemplate?.productView ?? '');
    }
  }, [selectedTemplate]);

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

  const cropperWidth = 369;
  const cropperHeight = (9 / 16) * cropperWidth;

  useEffect(() => {
    if (
      createDraftCampaignResponse?.isSuccess &&
      createDraftCampaignResponse?.data
    ) {
      UploadFileToS3(createDraftCampaignResponse?.data?.id);
      // setSelectedCampaignId(createDraftCampaignResponse?.data?.id);
    }
  }, [createDraftCampaignResponse]);

  const fetchCreateCampaign = async (
    sendNow: boolean,
    type: string,
    varient: string,
    s3Url?: string,
    campId?: string
  ) => {
    const formData = new FormData();

    const campaignBody = selectedTemplate?.template?.components?.find(
      (x) => x?.type === 'BODY'
    );
    const bodyTextValues = campaignBody?.example?.body_text?.[0] ?? [];
    const campaignDescription =
      bodyTextValues?.find(
        (x) => !Object.values(CampaignMessage)?.includes(x as CampaignMessage)
      ) ?? '--';

    const messages = selectedTemplate?.messages?.map((x) => x?.value) ?? [];
    formData.append('name', campaignName);
    formData.append('template', JSON.stringify(selectedTemplate?.template));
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
    }
    if (_.isEmpty(fileData?.uri) || !_.isUndefined(s3Url)) {
      //@ts-ignore
      formData.append('sendNow', sendNow);
    }

    if (whatsAddEnabled) {
      formData.append('adId', addId || '');
      formData.append('postId', postId || '');
    }

    if (scheduleEnable) {
      if (!_.isEmpty(timings?.startDate)) {
        formData.append(
          'startDate',
          `${timings?.startDate?.format('YYYY-MM-DD')} ${
            !_.isEmpty(timings?.startTime)
              ? timings?.startTime?.format('HH:mm:ss')
              : '00:00:00'
          }` || ''
        );
      }

      if (!_.isEmpty(timings?.endDate)) {
        formData.append(
          'endDate',
          `${timings?.endDate?.format('YYYY-MM-DD')} ${
            !_.isEmpty(timings?.endTime)
              ? timings?.endTime?.format('HH:mm:ss')
              : '00:00:00'
          }` || ''
        );
      }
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

    if (s3Url && !_.isEmpty(s3Url)) {
      formData.append('urls[]', s3Url);
    }

    if (campId && !_.isEmpty(campId) && type !== 'create') {
      formData.append('id', campId);
    }

    if (type === 'update' && _.isUndefined(campId)) {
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
      if (!_.isEmpty(fileData?.uri) && _.isUndefined(s3Url)) {
        //@ts-ignore
        formData.append('sendNow', false);
        if (fileData?.uri?.startsWith('https') || selectedCampaignId) {
          UploadFileToS3(selectedCampaignId || '');
          return;
        } else {
          if (_.isUndefined(s3Url)) {
            createDraftCampaign({
              workspaceId: workspace.id,
              sellerWorkspaceId: workspace.id,
              body: formData,
            });
            return;
          }
        }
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

    const products =
      fetchAllCampaignProductsAPIResponse?.data?.data?.productVariants?.map(
        (i) => {
          return {
            name: i?.productVariants?.[0]?.name,
            minOrderQty: i?.productVariants?.[0]?.minOrderQty,
            price: i?.productVariants?.[0]?.price,
            sku: i?.productVariants?.[0]?.sku,
            assetUrl: i?.productVariants?.[0]?.assets?.[0]?.redirectUrl,
          };
        }
      ) ?? [];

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
    setCampaignEdit(false);
    fetchAllCampaignProductsAPI({
      workspaceId,
      params: {
        campaignId: id,
        includeProducts: true,
        sellerWorkspaceId: workspaceId,
      },
    });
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

  const isContinueEnable = useMemo(() => {
    return (
      (((fileData?.uri &&
        !_.isEmpty(fileData?.uri) &&
        selectedProductView === 'LIST') ||
        selectedProductView === 'GALLERY' ||
        (fileData?.uri &&
          !_.isEmpty(fileData?.uri) &&
          selectedTemplate?.headerDetails?.campaignHeaderFormat === 'VIDEO') ||
        (fileData?.uri &&
          !_.isEmpty(fileData?.uri) &&
          selectedTemplate?.headerDetails?.campaignHeaderFormat ===
            'DOCUMENT') ||
        (fileData?.uri &&
          !_.isEmpty(fileData?.uri) &&
          selectedTemplate?.headerDetails?.campaignHeaderFormat === 'IMAGE') ||
        selectedTemplate?.headerDetails?.campaignHeaderFormat === 'TEXT' ||
        selectedTemplate?.headerDetails?.campaignHeaderFormat === 'LOCATION') &&
        !_.isEmpty(campaignName) &&
        selectedTemplate?.messages?.every((x) => !_.isEmpty(x?.value)) &&
        ((whatsAddEnabled && !_.isEmpty(addId) && !_.isEmpty(postId)) ||
          whatsAddEnabled === false) &&
        activeScreen === ActiveCampaignView.CREATE_CAMPAIGN_VIEW) ||
      (activeScreen === ActiveCampaignView.PRODUCT_SELECT_VIEW &&
        selectedProductIds?.length > 0) ||
      (activeScreen === ActiveCampaignView.PREVIEW_VIEW &&
        ((!_.isEmpty(timings.startDate) &&
          !_.isEmpty(timings.startTime) &&
          _.isEmpty(dateError)) ||
          !scheduleEnable))
    );
  }, [
    fileData,
    campaignName,
    activeScreen,
    selectedProductIds,
    selectedProductView,
    timings,
    dateError,
    whatsAddEnabled,
    addId,
    postId,
    selectedTemplate,
  ]);

  const isSendEnable =
    ((fileData?.uri &&
      !_.isEmpty(fileData?.uri) &&
      selectedProductView === 'LIST') ||
      selectedProductView === 'GALLERY' ||
      (fileData?.uri &&
        !_.isEmpty(fileData?.uri) &&
        selectedTemplate?.headerDetails?.campaignHeaderFormat === 'IMAGE') ||
      (fileData?.uri &&
        !_.isEmpty(fileData?.uri) &&
        selectedTemplate?.headerDetails?.campaignHeaderFormat === 'VIDEO') ||
      (fileData?.uri &&
        !_.isEmpty(fileData?.uri) &&
        selectedTemplate?.headerDetails?.campaignHeaderFormat === 'DOCUMENT') ||
      selectedTemplate?.headerDetails?.campaignHeaderFormat === 'TEXT' ||
      selectedTemplate?.headerDetails?.campaignHeaderFormat === 'LOCATION') &&
    // selectedTemplate?.messages?.some((x) => !_.isEmpty(x?.value)) &&
    _.isEmpty(dateError) &&
    ((whatsAddEnabled && !_.isEmpty(addId) && !_.isEmpty(postId)) ||
      whatsAddEnabled == false) &&
    !_.isEmpty(campaignName) &&
    ((!_.isEmpty(timings.startDate) && !_.isEmpty(timings.startTime)) ||
      !scheduleEnable);
  const openFileSelector = () => {
    getDocumentAsync({})
      .then((result: any) => {
        const file = result?.output[0].file;
        if (
          selectedTemplate?.productView !== 'LIST' &&
          selectedTemplate?.headerDetails?.campaignHeaderFormat !== 'IMAGE'
        ) {
          const uri = result?.output[0].uri;
          const rawName =
            file?.name ||
            uri.substring(uri.lastIndexOf('/') + 1) ||
            'unknown_file';

          const fileName = rawName.includes('.')
            ? rawName.substring(0, rawName.lastIndexOf('.'))
            : rawName;

          const sanitizedFileName =
            fileName?.replace(/[^a-zA-Z0-9]/g, '') || 'file';

          setFileData({
            uri: result?.output[0].uri as string,
            type: result?.output[0].file.type,
            data: result?.output[0].data,
            fileName: sanitizedFileName,
          });
        }

        setBase64Uri(result?.output[0].uri as string);

        setUploadedFileDetails(file);
      })
      .catch((err) => {
        console.log('err: ', err);
      });
  };
  const isUserPermittedToEditCampaign = useGetIsUserPermitted([
    'campaign_write',
  ]);

  const isUserPermittedToPublishCampaign = useGetIsUserPermitted([
    'campaign_publish',
  ]);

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
    if (activeScreen === ActiveCampaignView.TEMPLATE_VIEW) {
      clearData('');
      setActiveScreen(ActiveCampaignView.Campaign_List_View);
      setCampaignEdit(true);
    }
    if (activeScreen === ActiveCampaignView.CREATE_CAMPAIGN_VIEW) {
      setActiveScreen(ActiveCampaignView.TEMPLATE_VIEW);
    } else if (activeScreen === ActiveCampaignView.PRODUCT_SELECT_VIEW) {
      setActiveScreen(ActiveCampaignView.CREATE_CAMPAIGN_VIEW);
      setCampaignEdit(true);
    } else if (activeScreen === ActiveCampaignView.PREVIEW_VIEW) {
      setActiveScreen(ActiveCampaignView.PRODUCT_SELECT_VIEW);
    }
  };
  const goBack = () => {
    setSelectedProductIds(
      campaignByIdResponse?.data?.data?.productVariants?.map(
        (x) => x?.productVariants?.[0]?.id
      ) ?? []
    );
    setSelectedProductIds(selectedIds);
    setActiveScreen(ActiveCampaignView.CREATE_CAMPAIGN_VIEW);
  };

  return {
    theme,
    actionDrawer,
    isUserPermittedToEditCampaign,
    isUserPermittedToPublishCampaign,
    handleMouseDown,
    fetchCreateCampaign,
    sendCampaigns,
    fetchCampaignDetails,
    openFileSelector,
    isSaveDisabled,
    setSendNow,
    campaignEdit,
    setCampaignEdit,
    openUploadModal,
    error,
    onCloseActionDrawer,
    handlePaste,
    setCustomerLockedMsg,
    onGoBack,
    fileData,
    campaignName,
    setCampaignName,
    campaignDescription,
    selectedProductIds,
    setSelectedProductIds,
    activeScreen,
    setActiveScreen,
    selectedCampaignId,
    campaignByIdResponse,
    goBack,
    resetValues,
    selectedProductView,
    setSelectedProductView,
    setCampaignDescription,
    selectedCampaignType,
    setSelectedCampaignType,
    imageRef,
    base64Uri,
    handleMouseMove,
    handleMouseUp,
    handleWheel,
    imgRef,
    setFileUploaded,
    fileUploaded,
    translateY,
    translateX,
    scale,
    cropperRef,
    cropperWidth,
    cropperHeight,
    cancelUpload,
    setOpenUploadModal,
    clearData,
    setSelectedIds,
    isContinueEnable,
    isSendEnable,
    currentChannel,
    fileSize,
    uploadedFileDetails,
    setToastMsg,
    toastMsg,
    whatsAddEnabled,
    setWhatsAddEnabled,
    addId,
    setAddId,
    postId,
    setPostId,
    setSelectedTemplate,
    selectedTemplate,
    setData,
    handleMenuItemClick,
    handleDropdownClick,
    handleDropdownClose,
    anchorEls,
    handleOpen,
    handleClose,
    openStates,
    setTimings,
    timings,
    workspace,
    dateError,
    textFieldWrapperRef,
    scheduleEnable,
    setScheduleEnable,
  };
};
