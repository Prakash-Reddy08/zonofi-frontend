import React, { Dispatch, ReactNode, SetStateAction } from 'react';
import { UploadFile } from '../../types';
import { useNavigation } from '@react-navigation/native';
import {
  dispatch,
  Division,
  ProductVariants,
  updateSelectedCfaWithDivisions,
} from '@zonofi/seller-rtk-store';

interface AddProductCategory {
  categoryHeirarchy: string;
  id: string;
}
interface IAddProduct {
  title: string;
  description: string;
  price: string;
  category: AddProductCategory[];
  sku: string;
  packSize: string;
  minOrderQty: string;
  maxOrderQty: string;
  qtyMultiplier: string;
  expiryDate: string;
  currentStock: string;
  id: string;
}

interface CFAWithMOQ {
  name: string;
  cfaId: string;
  cfaCode: string;
  moq: string;
  isDefault?: boolean;
  // divisionId: string;
  // divisionName: string;
  // divisionCode: string;
  // divionsCount: number;
}

enum AddProductScreenEnum {
  UPLOAD_MEDIA = 'Upload Media',
  PRODUCT_INFO = 'Product info',
  PREVIEW_SCREEN = 'Product Details Preview',
  OTHER_DETAILS = 'Other details (optional)',
}
interface FormContextType {
  product: IAddProduct;
  images: UploadFile[];
  banners: string[];
  currentScreen: AddProductScreenEnum;
  divisionList: Division[];
  selectedDivision: Division;
  cfaWithMOQ: CFAWithMOQ[];
  selectedCfaWithMOQ: CFAWithMOQ[];
  isLoading: boolean;
  navigationStack: AddProductScreenEnum[];
  setImages: Dispatch<SetStateAction<UploadFile[]>>;
  setBanners: Dispatch<SetStateAction<string[]>>;
  setProduct: Dispatch<SetStateAction<IAddProduct>>;
  setCurrentScreen: Dispatch<SetStateAction<AddProductScreenEnum>>;
  setIsLoading: Dispatch<SetStateAction<boolean>>;
  setNavigationStack: Dispatch<SetStateAction<AddProductScreenEnum[]>>;
  setDivisionList: Dispatch<SetStateAction<Division[]>>;
  setSelectedDivision: Dispatch<SetStateAction<Division>>;
  setCfaWithMOQ: Dispatch<SetStateAction<CFAWithMOQ[]>>;
  setSelectedCfaWithMOQ: Dispatch<SetStateAction<CFAWithMOQ[]>>;
  resetFormData: () => void;
  onPushScreen: (screen: AddProductScreenEnum, isUpdateStack?: boolean) => void;
  onPopScreen: () => void;

  /* product detail */
  productDetail?: ProductVariants;
  isProductDetailLoading: boolean;
  isRefetchProductDetail: boolean;
  setProductDetail: Dispatch<SetStateAction<ProductVariants>>;
  setIsProductDetailLoading: Dispatch<SetStateAction<boolean>>;
  setIsRefetchProductDetail: Dispatch<SetStateAction<boolean>>;
}

const initialFormData = {
  product: {
    title: '',
    description: '',
    price: '',
    category: [],
    sku: '',
    packSize: '',
    minOrderQty: '',
    maxOrderQty: '',
    qtyMultiplier: '',
    expiryDate: '',
    currentStock: '',
    id: '',
  },
  images: [],
  banners: [],
  divisionList: [],
  cfaWithMOQ: [],
  selectedCfaWithMOQ: [],
  customerDivisionList: [],
  selectedDivision: {
    id: '',
    name: '',
    code: '',
  },
  currentScreen: AddProductScreenEnum.UPLOAD_MEDIA,
  navigationStack: [],
  isLoading: false,
  setImages: () => {}, // Placeholder functions
  setBanners: () => {},
  setProduct: () => {},
  setDivisionList: () => {},
  setSelectedDivision: () => {},
  setCfaWithMOQ: () => {},
  setSelectedCfaWithMOQ: () => {},
  setCurrentScreen: () => {},
  setNavigationStack: () => {},
  setIsLoading: () => {},
  resetFormData: () => {},
  onPopScreen: () => {},
  onPushScreen: (screen: AddProductScreenEnum, isUpdateStack?: boolean) => {},

  /* product detail */
  isProductDetailLoading: true,
  isRefetchProductDetail: false,
  setProductDetail: () => {},
  setIsProductDetailLoading: () => {},
  setIsRefetchProductDetail: () => {},
};

const AddProductContext = React.createContext<FormContextType>(initialFormData);

interface AddProductProviderProps {
  children?: ReactNode;
}

const AddProductProvider = ({ children }: AddProductProviderProps) => {
  // state
  const [product, setProduct] = React.useState(
    initialFormData.product as IAddProduct
  );
  const [isProductDetailLoading, setIsProductDetailLoading] =
    React.useState<boolean>(true);
  const [productDetail, setProductDetail] = React.useState<ProductVariants>(
    {} as ProductVariants
  );
  const [images, setImages] = React.useState<UploadFile[]>([]);
  const [banners, setBanners] = React.useState<string[]>([]);
  const [divisionList, setDivisionList] = React.useState<Division[]>([]);
  const [cfaWithMOQ, setCfaWithMOQ] = React.useState<CFAWithMOQ[]>([]);
  const [selectedCfaWithMOQ, setSelectedCfaWithMOQ] = React.useState<
    CFAWithMOQ[]
  >([]);
  const [selectedDivision, setSelectedDivision] =
    React.useState<Division>({
      id: '',
      name: '',
      code: '',
    });
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [currentScreen, setCurrentScreen] =
    React.useState<AddProductScreenEnum>(AddProductScreenEnum.UPLOAD_MEDIA);
  const [navigationStack, setNavigationStack] = React.useState<
    AddProductScreenEnum[]
  >([]);
  const [isRefetchProductDetail, setIsRefetchProductDetail] =
    React.useState<boolean>(false);
  // hook
  const navigation = useNavigation();

  // handler
  const onPushScreen = React.useCallback(
    (screen: AddProductScreenEnum, isUpdateStack: boolean = true) => {
      if (currentScreen !== screen) {
        if (isUpdateStack) {
          setNavigationStack((prev) => [...prev, currentScreen]);
        }
        setCurrentScreen(screen);
      }
    },
    [currentScreen]
  );

  const onPopScreen = React.useCallback(() => {
    if (navigationStack.length) {
      setCurrentScreen(navigationStack.at(-1)!);
      setNavigationStack((prev) => prev.slice(0, -1));
    } else {
      resetFormData();
      navigation.goBack();
    }
  }, [navigationStack, navigation]);

  const resetFormData = React.useCallback(() => {
    setProduct(initialFormData.product as IAddProduct);
    setImages([]);
    setBanners([]);
    dispatch(updateSelectedCfaWithDivisions({ type: 'empty' }));
    setCurrentScreen(AddProductScreenEnum.UPLOAD_MEDIA);
    setIsLoading(false);
  }, []);

  return (
    <AddProductContext.Provider
      value={{
        product,
        images,
        banners,
        divisionList,
        selectedDivision,
        cfaWithMOQ,
        selectedCfaWithMOQ,
        currentScreen,
        navigationStack,
        isLoading,
        setProduct,
        setImages,
        setBanners,
        setDivisionList,
        setCfaWithMOQ,
        setCurrentScreen,
        setSelectedDivision,
        setSelectedCfaWithMOQ,
        setNavigationStack,
        setIsLoading,
        resetFormData,
        onPushScreen,
        onPopScreen,

        /* product details */
        isProductDetailLoading,
        isRefetchProductDetail,
        setIsProductDetailLoading,
        setIsRefetchProductDetail,
        productDetail,
        setProductDetail,
      }}
    >
      {children}
    </AddProductContext.Provider>
  );
};

const useAddProductContext = () => {
  return React.useContext(AddProductContext);
};

// Define the type for the HOC
const withAddProductProvider = <P extends object>(
  Component: React.ComponentType<P>
) => {
  const WrappedComponent: React.FC<P> = (props) => (
    <AddProductProvider>
      <Component {...props} />
    </AddProductProvider>
  );

  return WrappedComponent;
};

export {
  AddProductCategory,
  IAddProduct,
  AddProductScreenEnum,
  CFAWithMOQ,
  useAddProductContext,
  withAddProductProvider,
  AddProductProvider,
};
