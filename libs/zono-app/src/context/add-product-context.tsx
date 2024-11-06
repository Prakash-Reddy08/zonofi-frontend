import React, { Dispatch, ReactNode, SetStateAction } from 'react';
import { UploadFile } from '../types';

interface AddProduct {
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
}
interface FormContextType {
  product: AddProduct;
  images: UploadFile[];
  banners: string[];
  currentScreen: AddProductScreenEnum;
  isLoading: boolean;
  setImages: Dispatch<SetStateAction<UploadFile[]>>;
  setBanners: Dispatch<SetStateAction<string[]>>;
  setProduct: Dispatch<SetStateAction<AddProduct>>;
  setCurrentScreen: Dispatch<SetStateAction<AddProductScreenEnum>>;
  setIsLoading: Dispatch<SetStateAction<boolean>>;
}

const initialFormData = {
  product: {
    title: '',
    description: '',
    price: '',
    category: '',
    sku: '',
  },
  images: [],
  banners: [],
  currentScreen: AddProductScreenEnum.UPLOAD_MEDIA,
  isLoading: false,
  setImages: () => {}, // Placeholder function
  setBanners: () => {},
  setProduct: () => {},
  setCurrentScreen: () => {},
  setIsLoading: () => {},
};

const AddProductContext = React.createContext<FormContextType>(initialFormData);

interface AddProductProviderProps {
  children?: ReactNode;
}

const AddProductProvider = ({ children }: AddProductProviderProps) => {
  const [product, setProduct] = React.useState(
    initialFormData.product as AddProduct
  );
  const [images, setImages] = React.useState<UploadFile[]>([]);
  const [banners, setBanners] = React.useState<string[]>([]);
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [currentScreen, setCurrentScreen] =
    React.useState<AddProductScreenEnum>(AddProductScreenEnum.UPLOAD_MEDIA);

  return (
    <AddProductContext.Provider
      value={{
        product,
        images,
        banners,
        currentScreen,
        isLoading,
        setImages,
        setBanners,
        setProduct,
        setCurrentScreen,
        setIsLoading,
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
  AddProduct,
  AddProductScreenEnum,
  useAddProductContext,
  withAddProductProvider,
};
