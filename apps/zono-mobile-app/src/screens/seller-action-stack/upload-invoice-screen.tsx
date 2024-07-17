import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  AnimatedTextInput,
  BottomSheetModalWrapper,
  InputKeyboardType,
  SVGS,
  Strings,
  Toast,
  TopHeader,
  colors,
  globalStyles,
  onlyDigits,
  titleTruncate,
  valueRequired,
} from '@zonofi/zono-app';
import React from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { DatePickerInput } from 'react-native-paper-dates';
import { SellerActionStackNavProps } from '../../navigation';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Divider } from 'react-native-paper';
import {
  PERMISSIONS,
  RESULTS,
  check,
  openSettings,
  request,
} from 'react-native-permissions';
import { Platform } from 'react-native';
import ImagePicker, {
  Image as CropRectImage,
} from 'react-native-image-crop-picker';
import DocumentPicker from 'react-native-document-picker';
import { Image } from 'react-native';
import { isEmpty } from 'lodash';
import {
  DocumentMimeTypes,
  ErrorVariants,
  dispatch,
  showToast,
} from '@zonofi/seller-rtk-store';

const pickerProps = {
  width: ACTUAL_WIDTH * 0.5,
  height: ACTUAL_WIDTH * 0.5,
  cropping: false,
  freeStyleCropEnabled: true,
};
interface File {
  type: string;
  path: string;
  size: number;
  name: string;
}

const getFileExtension = (fileType: string) => {
  switch (fileType) {
    case DocumentMimeTypes.CSV:
      return 'csv';
    case DocumentMimeTypes.JPEG:
      return 'jpeg';
    case DocumentMimeTypes.PDF:
      return 'pdf';
    case DocumentMimeTypes.PNG:
      return 'png';
    case DocumentMimeTypes.TXT:
      return 'txt';
    case DocumentMimeTypes.XLS:
      return 'xls';
    case DocumentMimeTypes.XLSX:
      return 'xlsx';
    default:
      return fileType;
  }
};

const getDocType = (type: string) => {
  switch (type) {
    case 'csv':
      <Icon
        name={'file-csv'}
        type={'font-awesome5'}
        size={40}
        color={colors['lightTheme'].limeGreen}
      />;
    case 'xlsx':
      return <SVGS.XlsFile />;
    case 'pdf':
      return <SVGS.PdfFile />;
    case 'txt':
      return <SVGS.TextFile />;
    default:
      return <SVGS.UnknownFile />;
  }
};

const DocumentView: React.FC<{ item: File }> = ({ item }) => {
  return (
    <TouchableOpacity
      style={[
        globalStyles.borderWidth1,
        globalStyles.borderRd12,
        {
          borderColor: colors['lightTheme'].textSecondaryGRey,
          // minWidth: 140,
        },
      ]}
    >
      {item?.type?.includes('image') && (
        <Image
          source={{ uri: item.path }}
          style={[
            globalStyles.borderRdTop12,
            {
              width: ACTUAL_WIDTH * 0.38,
              height: ACTUAL_HEIGHT * 0.14,
            },
          ]}
          resizeMode="stretch"
        />
      )}
      {!item?.type?.includes('image') && (
        <View
          style={[
            globalStyles.flex1,
            globalStyles.flexColAlCenterJcCenter,
            globalStyles.pH26,
            globalStyles.pV42,
          ]}
        >
          {getDocType(getFileExtension(item.type))}
        </View>
      )}
      <View
        style={[
          globalStyles.p8,
          globalStyles.borderRdBottom12,
          {
            backgroundColor: colors['lightTheme'].textSecondaryGRey,
          },
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium8,
            { color: colors['lightTheme'].black },
          ]}
        >
          {`${titleTruncate(item.name, 20)}.${getFileExtension(item.type)}`}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesMedium8,
            { color: colors['lightTheme'].brandiesBlue },
          ]}
        >
          {Strings.VIEW}
        </Text>
      </View>
    </TouchableOpacity>
  );
};
interface IInvoiceDetails {
  orderNumber: string;
  invoiceNumber: string;
  invoiceAmount: string;
  invoiceDate: Date;
  dueDate: Date;
  note: string;
}
const initialInvoiceDetails: IInvoiceDetails = {
  orderNumber: '',
  invoiceNumber: '',
  invoiceAmount: undefined,
  invoiceDate: new Date(),
  dueDate: new Date(),
  note: '',
};
export const UploadInvoiceScreen: React.FC<
  SellerActionStackNavProps<'UploadInvoiceScreen'>
> = ({ navigation }) => {
  const uploadInvoiceModalRef = React.useRef<BottomSheetModal>(null);
  const [uploadedFiles, setUploadedFiles] = React.useState<File[]>([]);
  const [invoiceDetails, setInvoiceDetails] = React.useState<IInvoiceDetails>(
    initialInvoiceDetails
  );
  const onUpdateInvoiceDetails = React.useCallback((key, value) => {
    setInvoiceDetails((prev) => ({ ...prev, [key]: value }));
  }, []);
  const isDisableSubmit = React.useMemo(
    () =>
      isEmpty(invoiceDetails.orderNumber) ||
      isEmpty(invoiceDetails.invoiceNumber) ||
      isEmpty(invoiceDetails.invoiceAmount) ||
      !Boolean(invoiceDetails.invoiceDate) ||
      isEmpty(uploadedFiles),
    [uploadedFiles, invoiceDetails]
  );
  console.log('uploadedFiles => ', uploadedFiles);
  console.log(
    'isEmpty(invoiceDetails.invoiceDate) => ',
    isEmpty(invoiceDetails.orderNumber),
    invoiceDetails.orderNumber,
    isEmpty(uploadedFiles),
    isDisableSubmit
  );
  const onOpenUploadInvoiceModal = () => {
    uploadInvoiceModalRef.current?.present();
  };
  const onCloseUploadInvoiceModal = () => {
    uploadInvoiceModalRef.current?.close();
    uploadInvoiceModalRef.current?.dismiss();
  };

  const snapPoints = React.useMemo(() => ['31%'], []);
  const showAlert = (type: 'Gallery' | 'Camera' | 'Document') => {
    Alert.alert(
      Strings.X_PERMISSION.replace('X', type),
      Strings.X_OPEN_SETTINGS.replace('X', type),
      [
        {
          text: Strings.OPEN_SETTINGS,
          style: 'cancel',
          onPress: () => {
            openSettings().catch(() => {});
          },
        },

        {
          text: Strings.OK,
          onPress: () => {
            uploadInvoiceModalRef.current?.dismiss();
          },
        },
      ],
      { cancelable: false }
    );
  };
  const onUploadPic = async (media: CropRectImage) => {
    onCloseUploadInvoiceModal();
    if (media.size)
      setUploadedFiles((prev) => [
        ...prev,
        {
          type: media?.mime,
          path: media?.path,
          name: media?.filename,
          size: media?.size,
        },
      ]);
  };
  const requestCameraPermission = () => {
    request(PERMISSIONS[Platform.OS.toUpperCase()].CAMERA).then((result) => {
      switch (result) {
        case RESULTS.GRANTED:
          ImagePicker.openCamera(pickerProps).then(
            onUploadPic,
            onCloseUploadInvoiceModal
          );
          break;
        case RESULTS.LIMITED:
          ImagePicker.openCamera(pickerProps).then(
            onUploadPic,
            onCloseUploadInvoiceModal
          );
          break;
        case RESULTS.BLOCKED:
          showAlert('Camera');
          break;
        default:
          uploadInvoiceModalRef.current?.dismiss();
          break;
      }
    });
  };

  const requestGalleryPermission = () => {
    request(
      Platform.OS === 'android'
        ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
        : PERMISSIONS.IOS.PHOTO_LIBRARY
    ).then((result) => {
      console.log('result => ', result);
      switch (result) {
        case RESULTS.GRANTED:
          ImagePicker.openPicker(pickerProps).then(
            onUploadPic,
            onCloseUploadInvoiceModal
          );
          break;
        case RESULTS.LIMITED:
          ImagePicker.openPicker(pickerProps).then(
            onUploadPic,
            onCloseUploadInvoiceModal
          );
          break;
        case RESULTS.BLOCKED:
          // showAlert('Gallery');
          ImagePicker.openPicker(pickerProps).then(
            onUploadPic,
            onCloseUploadInvoiceModal
          );
          break;
        default:
          uploadInvoiceModalRef.current?.dismiss();
          break;
      }
    });
  };

  const requestDocumentPermission = () => {
    request(
      Platform.OS === 'android'
        ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
        : PERMISSIONS.IOS.PHOTO_LIBRARY
    ).then((result) => {
      switch (result) {
        case RESULTS.GRANTED:
          handleDocumentSelection();
          break;
        case RESULTS.LIMITED:
          handleDocumentSelection();
          break;
        case RESULTS.BLOCKED:
          //  showAlert('Document');
          handleDocumentSelection();
          break;
        default:
          uploadInvoiceModalRef.current?.dismiss();
          break;
      }
    });
  };
  const onCameraOpen = () => {
    check(PERMISSIONS[Platform.OS.toUpperCase()].CAMERA)
      .then((result) => {
        console.log('result => ', result);
        switch (result) {
          case RESULTS.UNAVAILABLE:
            Alert.alert('Feature is unavailable');
            uploadInvoiceModalRef.current?.dismiss();
            break;
          case RESULTS.DENIED:
            requestCameraPermission();
            break;
          case RESULTS.LIMITED:
            ImagePicker.openCamera(pickerProps).then(
              onUploadPic,
              onCloseUploadInvoiceModal
            );
            break;
          case RESULTS.GRANTED:
            ImagePicker.openCamera(pickerProps).then(
              onUploadPic,
              onCloseUploadInvoiceModal
            );
            break;
          case RESULTS.BLOCKED:
            showAlert('Camera');
            break;
        }
      })
      .catch((error) => {});
  };
  const onGalleryOpen = () => {
    check(
      Platform.OS === 'android'
        ? PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE
        : PERMISSIONS.IOS.PHOTO_LIBRARY
    )
      .then((result) => {
        switch (result) {
          case RESULTS.UNAVAILABLE:
            Alert.alert('Feature is unavailable');
            uploadInvoiceModalRef.current?.dismiss();
            break;
          case RESULTS.DENIED:
            requestGalleryPermission();
            break;
          case RESULTS.LIMITED:
            ImagePicker.openPicker(pickerProps).then(
              onUploadPic,
              onCloseUploadInvoiceModal
            );
            break;
          case RESULTS.GRANTED:
            ImagePicker.openPicker(pickerProps).then(
              onUploadPic,
              onCloseUploadInvoiceModal
            );
            break;
          case RESULTS.BLOCKED:
            showAlert('Gallery');
            break;
        }
      })
      .catch((error) => {});
  };
  const handleDocumentSelection = React.useCallback(async () => {
    uploadInvoiceModalRef.current?.close();
    try {
      const response = await DocumentPicker.pick({
        presentationStyle: 'fullScreen',
      });
      setUploadedFiles((prev) => [
        ...prev,
        {
          type: response?.[0]?.type,
          path: response?.[0]?.uri,
          size: response?.[0]?.size,
          name: response?.[0]?.name,
        },
      ]);
    } catch (err) {
      dispatch(
        showToast({
          type: ErrorVariants.DANGER,
          message: 'Something went wrong!',
          canDisplay: true,
          responseStatus: '',
        })
      );

      console.warn(err);
    }
  }, []);
  const onDocumentOpen = () => {
    check(
      Platform.OS === 'android'
        ? PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE
        : PERMISSIONS.IOS.PHOTO_LIBRARY
    )
      .then((result) => {
        switch (result) {
          case RESULTS.UNAVAILABLE:
            Alert.alert('Feature is unavailable');
            uploadInvoiceModalRef.current?.dismiss();
            break;
          case RESULTS.DENIED:
            requestDocumentPermission();
            break;
          case RESULTS.LIMITED:
            handleDocumentSelection();
            break;
          case RESULTS.GRANTED:
            handleDocumentSelection();
            break;
          case RESULTS.BLOCKED:
            showAlert('Document');
            break;
        }
      })
      .catch((error) => {});
  };
  const UploadInvoiceFileBtn = () => (
    <View
      style={[
        globalStyles.flexRow,
        globalStyles.flexWrap,
        globalStyles.gap12,
        globalStyles.p16,
        globalStyles.borderRd12,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={onOpenUploadInvoiceModal}
        style={[
          globalStyles.alCentJcCenter,
          globalStyles.pH26,
          globalStyles.pV42,
          globalStyles.borderRd12,
          globalStyles.gap12,
          {
            backgroundColor: colors['lightTheme'].cerulean,
          },
        ]}
      >
        <Icon
          name="cloud-upload-outline"
          type="ionicon"
          size={32}
          color={colors['lightTheme'].brandiesBlue}
        />
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            { color: colors['lightTheme'].brandiesBlue },
          ]}
        >
          {Strings.UPLOAD_INVOICE}
        </Text>
      </TouchableOpacity>
      {uploadedFiles.map((item, index) => (
        <DocumentView item={item} key={index} />
      ))}
    </View>
  );

  const sections = React.useMemo(
    () => [
      {
        name: Strings.INVOICE_DOCUMENT.toUpperCase(),
        element: <UploadInvoiceFileBtn />,
      },
      {
        name: Strings.INVOICE_DETAILS.toUpperCase(),
        element: (
          <InvoiceDetails
            invoiceDetails={invoiceDetails}
            onUpdateInvoiceDetails={onUpdateInvoiceDetails}
          />
        ),
      },
    ],
    [invoiceDetails, uploadedFiles]
  );

  const uploadActions = [
    {
      icon: <SVGS.UploadBlack />,
      text: Strings.UPLOAD_FILE,
      onPress: onDocumentOpen,
    },
    {
      icon: <SVGS.CameraBlack />,
      text: Strings.TAKE_PHOTO,
      onPress: onCameraOpen,
    },
    {
      icon: <SVGS.PhotoBlack />,
      text: Strings.CHOOSE_FROM_PHOTOS,
      onPress: onGalleryOpen,
    },
  ];

  return (
    <View
      style={[
        globalStyles.flex1,
        {
          backgroundColor: colors['lightTheme'].background,
        },
      ]}
    >
      <TopHeader
        onGoBack={navigation.canGoBack && navigation.goBack}
        headerText={Strings.UPLOAD_INVOICE}
      />
      <ScrollView
        style={globalStyles.mH16}
        showsVerticalScrollIndicator={false}
      >
        {sections.map((item, index) => (
          <React.Fragment key={index}>
            <Text
              style={[
                globalStyles.mT24,
                globalStyles.mB12,
                globalStyles.ttHovesDemiBold10,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {item.name}
            </Text>
            {item.element}
          </React.Fragment>
        ))}
      </ScrollView>
      <UploadInvoiceButton isDisable={isDisableSubmit} onPress={() => {}} />
      <BottomSheetModalWrapper
        ref={uploadInvoiceModalRef}
        snapPoints={snapPoints}
        backgroundStyle={{
          backgroundColor: colors['lightTheme'].background,
        }}
        handleIndicatorStyle={{
          display: 'none',
        }}
        onDismiss={onCloseUploadInvoiceModal}
      >
        <View
          style={[
            globalStyles.flex1,
            globalStyles.pH16,
            { backgroundColor: colors['lightTheme'].background },
          ]}
        >
          <View style={globalStyles.mB16}>
            <TouchableOpacity onPress={onCloseUploadInvoiceModal}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  globalStyles.alignSelfFlexStart,
                  {
                    color: colors['lightTheme'].brandiesBlue,
                  },
                ]}
              >
                {Strings.CLOSE}
              </Text>
            </TouchableOpacity>
            <Text
              style={[
                globalStyles.posAbsolute,
                globalStyles.posLeft0,
                globalStyles.posRight0,
                globalStyles.ttHovesDemiBold18,
                globalStyles.textAlignCenter,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {Strings.UPLOAD_INVOICE}
            </Text>
          </View>
          <View
            style={[
              globalStyles.flex1,
              globalStyles.borderRd12,
              {
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
          >
            {uploadActions.map((item, index) => (
              <View>
                <TouchableOpacity
                  onPress={item.onPress}
                  key={index}
                  style={[
                    globalStyles.p16,
                    globalStyles.flexRow,
                    globalStyles.gap12,
                    globalStyles.alignItemsCenter,
                  ]}
                >
                  {item.icon}
                  <Text
                    style={[
                      globalStyles.ttHovesMedium16,
                      { color: colors['lightTheme'].primaryTextBlack },
                    ]}
                  >
                    {item.text}
                  </Text>
                </TouchableOpacity>
                {index !== 2 && <Divider style={[globalStyles.divider]} />}
              </View>
            ))}
          </View>
        </View>
      </BottomSheetModalWrapper>
    </View>
  );
};

interface UploadInvoiceButtonProps {
  isDisable: boolean;
  onPress: () => void;
}
const UploadInvoiceButton: React.FC<UploadInvoiceButtonProps> = ({
  isDisable,
  onPress,
}) => {
  return (
    <TouchableOpacity
      disabled={isDisable}
      onPress={onPress}
      style={[
        globalStyles.pV16,
        globalStyles.mH16,
        globalStyles.borderRd12,
        {
          backgroundColor: colors['lightTheme'][isDisable ? 'grey' : 'black'],
        },
      ]}
    >
      <Text
        style={[
          globalStyles.textAlignCenter,
          globalStyles.ttHovesDemiBold16,
          { color: colors['lightTheme'].white },
        ]}
      >
        {Strings.UPLOAD_INVOICE}
      </Text>
    </TouchableOpacity>
  );
};

interface InvoiceDetailsProps {
  invoiceDetails: IInvoiceDetails;
  onUpdateInvoiceDetails: (key: string, value: any) => void;
}
const InvoiceDetails: React.FC<InvoiceDetailsProps> = ({
  invoiceDetails,
  onUpdateInvoiceDetails,
}) => {
  return (
    <ScrollView
      contentContainerStyle={{
        gap: 24,
      }}
      style={[
        // globalStyles.flexRow,
        globalStyles.p16,
        globalStyles.borderRd12,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <AnimatedTextInput
        label="Order Number*"
        value={invoiceDetails.orderNumber}
        onChangeText={(orderNumber) =>
          onUpdateInvoiceDetails('orderNumber', orderNumber)
        }
        validationRules={[valueRequired]}
      />
      <AnimatedTextInput
        label="Invoice Number*"
        value={invoiceDetails.invoiceNumber}
        onChangeText={(invoiceNumber) => {
          onUpdateInvoiceDetails('invoiceNumber', invoiceNumber);
        }}
        validationRules={[valueRequired]}
      />
      <AnimatedTextInput
        label="Invoice Amount*"
        prefix="₹"
        value={invoiceDetails.invoiceAmount}
        onChangeText={(invoiceAmount) => {
          onUpdateInvoiceDetails('invoiceAmount', invoiceAmount);
        }}
        validationRules={[valueRequired, onlyDigits]}
        keyboardType={InputKeyboardType.NUMBER}
      />
      <DatePickerInput
        locale="en"
        label="Invoice Date*"
        value={invoiceDetails?.invoiceDate}
        onChange={(invoiceDate) => {
          onUpdateInvoiceDetails('invoiceDate', invoiceDate);
        }}
        inputMode="start"
        style={[
          globalStyles.borderWidth1,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
        withDateFormatInLabel={false}
      />
      <DatePickerInput
        locale="en"
        label="Due date"
        value={invoiceDetails?.dueDate}
        onChange={(dueDate) => {
          onUpdateInvoiceDetails('dueDate', dueDate);
        }}
        inputMode="start"
        style={[
          globalStyles.borderWidth1,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
        withDateFormatInLabel={false}
      />
      <AnimatedTextInput
        label="Note(if any)"
        multiline={true}
        onChangeText={(note) => {
          onUpdateInvoiceDetails('note', note);
        }}
      />
    </ScrollView>
  );
};
