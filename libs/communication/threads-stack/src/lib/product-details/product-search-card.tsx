import React from 'react';
import { EditLineData, Product } from '@zonofi/seller-rtk-store';
import { ProductSearchLine } from './product-search-line';
import { LoadingSpinner } from '@zonofi/shared';

interface Props {
  customerId: string;
  productData: Product[];
  updateEditableData: (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditLineData,
    poFileLineId?: string
  ) => void;
  editlines: EditLineData[];
  topPosition: number;
  leftPosition: number;
  containerWidth: number;
  isVisible: boolean;
  isLoading: boolean;
}
export const ProductSearchCard: React.FC<Props> = ({
  updateEditableData,
  editlines,
  productData,
  topPosition,
  leftPosition,
  containerWidth,
  isVisible,
  isLoading,
}) => {
  const [isDragReady, setIsDragReady] = React.useState(false);
  const cardRef = React.useRef<HTMLDivElement>(null);
  const [tpPosition, setTpPosition] = React.useState(topPosition);
  const [lftPosition, setLftPosition] = React.useState(leftPosition);

  const dblClickHandle = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragReady(!isDragReady);
    console.log('dblClick');
  };

  const onMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    console.log('leave => ');
    setIsDragReady(false);
  };
  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // console.log('isDragReady ', isDragReady);
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const cardCenterX = rect.left + rect.width / 2;
      const cardCenterY = rect.top + rect.height / 2;

      if (isDragReady) {
        const diffX = e.pageX - cardCenterX;
        const diffY = e.pageY - cardCenterY;
        setLftPosition(rect.left + diffX);
        setTpPosition(rect.top + diffY);
      }
    }
  };

  React.useEffect(() => {
    setTpPosition(topPosition);
  }, [topPosition]);

  React.useEffect(() => {
    setLftPosition(leftPosition);
  }, [leftPosition]);

  return (
    <div
      className={`product-search-card ${isDragReady ? 'draggable' : ''} ${
        isVisible ? 'display-flex' : 'display-none'
      }`}
      ref={cardRef}
      onDoubleClick={dblClickHandle}
      onMouseLeave={onMouseLeave}
      onMouseMove={onMouseMove}
      style={{
        width: Number(containerWidth) - 25,
        top: tpPosition - 15,
        left: lftPosition - 130,
      }}
    >
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        productData.map((product, index) => (
          <ProductSearchLine
            key={index}
            product={product}
            updateEditableData={updateEditableData}
            editlines={editlines}
            currentIndex={index}
            linesCount={productData.length}
          />
        ))
      )}
    </div>
  );
};
