import React, { Dispatch, ReactNode, SetStateAction } from 'react';

interface AddProduct {
  title: string;
  description: string;
  price: string;
  category: string;
  images: string[];
  banners: string[];
}

interface FormContextType {
  product: AddProduct;
  setProduct: Dispatch<SetStateAction<AddProduct>>;
}

const initialFormData = {
  product: {
    title: '',
    description: '',
    price: '',
    category: '',
    images: [],
    banners: [],
  },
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

  return (
    <AddProductContext.Provider value={{ product, setProduct }}>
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
