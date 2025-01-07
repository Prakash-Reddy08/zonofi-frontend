import { useGetProductDetailsMutation } from '@zonofi/zono-money-store';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

interface ProductDetails {
  title: string;
  price: number;
  tags: string[];
  description: string;
  details: {
    ptr: string;
    margin: string;
    moq: number;
  };
  images: string[];
}

export const useProductDetails = () => {
  const params = useParams();
  const { productVariantId } = params;

  const [productDetails, setProductDetails] = useState<ProductDetails>({
    title: '',
    price: 0,
    tags: [],
    description: '',
    details: {
      ptr: '',
      margin: '',
      moq: 0,
    },
    images: [],
  });

  const [getProductDetails, getProductDetailsResponse] =
    useGetProductDetailsMutation();

  useEffect(() => {
    if (productVariantId) {
      getProductDetails({
        sellerWorkspaceId: '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf',
        customerId: '6b7b0dce-a68d-45df-b8f0-75eec9c5b582',
        body: {
          includeFacets: true,
          includeDivisions: true,
          includeCfas: true,
          productVariantId: Number(productVariantId),
        },
      });
    }
  }, []);

  useEffect(() => {
    if (getProductDetailsResponse?.isSuccess) {
      const product =
        getProductDetailsResponse?.data?.products[0]?.productVariants[0];
      setProductDetails({
        title: product?.name,
        price: product?.price / 100,
        tags:
          product?.categories?.map((category) => category.categoryName) || [],
        description: product?.shortDescription,
        details: {
          ptr: `₹${(product?.PTR / 100).toFixed(2)}`,
          margin: `₹${(product?.PTR / 100 - product?.price / 100).toFixed(2)}`,
          moq: product?.minOrderQty,

        },
        // images: product?.assets?.map((i) => i?.redirectUrl),
        images: [product?.assets?.[0]?.redirectUrl],
      });
    }
  }, [getProductDetailsResponse]);

  return {
    productVariantId,
    productDetails,
    getProductDetailsResponse,
  };
};
