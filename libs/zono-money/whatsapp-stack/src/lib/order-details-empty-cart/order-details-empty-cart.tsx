import React from 'react';
import { SVGS } from '@zonofi/zono-money-design-system';
import { WEBROUTES } from '@zonofi/zono-money-helpers';
import { useNavigate, useSearchParams } from 'react-router-dom';
import './order-details-empty-cart.scss';
import { FallBackScreen } from '../fallback-screen/fallback-screen';

export const OrderDetailsEmptyCart: React.FC = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const fromScreen = params?.get('from');

  const onClick = () => {
    if (fromScreen === 'campaign' || fromScreen === 'price-list') {
      navigate(-1);
    } else {
      navigate(WEBROUTES.CATALOGUE);
    }
  };

  return (
    <div className="order-details-empty-cart">
      <div className="order-details-empty-cart-img">
        <img src={SVGS.ZotokLogoGreen} />
      </div>
      <FallBackScreen
        image={SVGS.EmptyCart}
        message="Empty Cart Alert!"
        description="Don’t wait - shop and fill it with your favourites."
        buttonName="Add Items"
        onButtonClick={onClick}
      />
      {/* <div className="order-details-empty-cart-body">
      <div className="order-details-empty-cart-body-info">
        <span className="order-details-empty-cart-body-info-1 font-primary-semibold">
          Hey, it feels so light!
        </span>
        <span className="order-details-empty-cart-body-info-2 font-primary">
          Let's add some items.
        </span>
      </div>
      <span
        onClick={onClick}
        className="order-details-empty-cart-body-button font-primary-semibold"
      >
        + ADD ITEMS
      </span>
    </div> */}
    </div>
  );
};
