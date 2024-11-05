import React, { Dispatch, ReactNode, SetStateAction } from 'react';

interface AddProduct {
  title: string;
  description: string;
  price: string;
  category: string;
}

interface FormContextType {
  product: AddProduct;
  images: string[];
  banners: string[];
  setImages: Dispatch<SetStateAction<string[]>>;
  setBanners: Dispatch<SetStateAction<string[]>>;
  setProduct: Dispatch<SetStateAction<AddProduct>>;
}

const initialFormData = {
  product: {
    title: '',
    description: '',
    price: '',
    category: '',
  },
  images: [],
  banners: [],
  setImages: () => {},
  setBanners: () => {},
  setProduct: () => {}, // Placeholder function
};

const AddProductContext = React.createContext<FormContextType>(initialFormData);

interface AddProductProviderProps {
  children?: ReactNode;
}

const AddProductProvider = ({ children }: AddProductProviderProps) => {
  const [product, setProduct] = React.useState(
    initialFormData.product as AddProduct
  );
  const [images, setImages] = React.useState<string[]>([]);
  const [banners, setBanners] = React.useState<string[]>([]);

  return (
    <AddProductContext.Provider
      value={{ product, images, banners, setImages, setBanners, setProduct }}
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

export { AddProduct, useAddProductContext, withAddProductProvider };
