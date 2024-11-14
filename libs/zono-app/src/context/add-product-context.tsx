import React, { Dispatch, ReactNode, SetStateAction } from 'react';
import { UploadFile } from '../types';
import { useNavigation } from '@react-navigation/native';
import {
  dispatch,
  updateSelectedCfaWithDivisions,
} from '@zonofi/seller-rtk-store';

interface AddProductCategory {
  categoryHeirarchy: string;
  id: string;
}
interface AddProduct {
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
}
interface AddProductError {
  title: string;
  description: string;
  price: string;
  category: string;
  sku: string;
}

enum AddProductScreenEnum {
  UPLOAD_MEDIA = 'Upload Media',
  PRODUCT_INFO = 'Product info',
  PREVIEW_SCREEN = 'Product Details Preview',
  OTHER_DETAILS = 'Other details (optional)',
}
interface FormContextType {
  product: AddProduct;
  images: UploadFile[];
  banners: string[];
  currentScreen: AddProductScreenEnum;
  isLoading: boolean;
  navigationStack: AddProductScreenEnum[];
  setImages: Dispatch<SetStateAction<UploadFile[]>>;
  setBanners: Dispatch<SetStateAction<string[]>>;
  setProduct: Dispatch<SetStateAction<AddProduct>>;
  setCurrentScreen: Dispatch<SetStateAction<AddProductScreenEnum>>;
  setIsLoading: Dispatch<SetStateAction<boolean>>;
  setNavigationStack: Dispatch<SetStateAction<AddProductScreenEnum[]>>;
  resetFormData: () => void;
  onPushScreen: (screen: AddProductScreenEnum) => void;
  onPopScreen: () => void;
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
  },
  error: {
    title: '',
    description: '',
    price: '',
    sku: '',
    category: '',
  },
  images: [],
  banners: [],
  currentScreen: AddProductScreenEnum.UPLOAD_MEDIA,
  navigationStack: [],
  isLoading: false,
  setImages: () => {}, // Placeholder function
  setBanners: () => {},
  setProduct: () => {},
  setProductError: () => {},
  setCurrentScreen: () => {},
  setNavigationStack: () => {},
  setIsLoading: () => {},
  resetFormData: () => {},
  onPopScreen: () => {},
  onPushScreen: (screen: AddProductScreenEnum) => {},
};

const AddProductContext = React.createContext<FormContextType>(initialFormData);

interface AddProductProviderProps {
  children?: ReactNode;
}

const AddProductProvider = ({ children }: AddProductProviderProps) => {
  // state
  const [product, setProduct] = React.useState(
    initialFormData.product as AddProduct
  );
  const [error, setError] = React.useState<AddProductError>(
    initialFormData.error
  );
  const [images, setImages] = React.useState<UploadFile[]>([]);
  const [banners, setBanners] = React.useState<string[]>([]);
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [currentScreen, setCurrentScreen] =
    React.useState<AddProductScreenEnum>(AddProductScreenEnum.UPLOAD_MEDIA);
  const [navigationStack, setNavigationStack] = React.useState<
    AddProductScreenEnum[]
  >([]);

  // hook
  const navigation = useNavigation();

  // handler
  const onPushScreen = React.useCallback(
    (screen: AddProductScreenEnum) => {
      if (currentScreen !== screen) {
        setNavigationStack((prev) => [...prev, currentScreen]);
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
    setProduct(initialFormData.product as AddProduct);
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
        currentScreen,
        navigationStack,
        isLoading,
        setProduct,
        setImages,
        setBanners,
        setCurrentScreen,
        setNavigationStack,
        setIsLoading,
        resetFormData,
        onPushScreen,
        onPopScreen,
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
  AddProduct,
  AddProductScreenEnum,
  useAddProductContext,
  withAddProductProvider,
  AddProductProvider,
};
