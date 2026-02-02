import { useCallback, useEffect, useMemo, useState } from 'react';
import { useOrderNote } from '../../order';
import { SVGS } from '../../assets';
import {
  getOrderDetailsData,
  PoOrderShipping,
  useAppSelector,
} from '@zonofi/zono-money-store';

const toLabel = (key: string) =>
  key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase());

export const useCartOtherDetails = (location?: PoOrderShipping) => {
  const { orderNoteFromEditor: orderNote } = useOrderNote();
  const [inputValues, setInputValues] = useState<Record<string, string>>({});
  const [includePaymentLink, setIncludePaymentLink] = useState<boolean>(false);
  const orderDetailsValue = useAppSelector(getOrderDetailsData);

  useEffect(() => {
    if (location) {
      setInputValues((prev) => ({
        ...prev,
        location:
          location.latitude || location.longitude
            ? `${location.latitude || '-'}, ${location.longitude || '-'}`
            : '',
        address: location.streetLine1,
      }));
    }
  }, [location]);

  useEffect(() => {
    if (orderDetailsValue?.data) {
      setInputValues(orderDetailsValue?.data);
      setIncludePaymentLink(orderDetailsValue?.includePaymentLink);
    }
  }, [orderDetailsValue]);

  const { noteData, requiredKeys } = useMemo(() => {
    if (!orderNote?.properties) {
      return {
        noteData: [],
        requiredKeys: [],
      };
    }

    const data = Object.keys(orderNote.properties).map((key) => ({
      key,
      label: toLabel(key),
      required: orderNote.required?.includes(key) ?? false,
    }));

    return {
      noteData: data,
      requiredKeys: data
        .filter((item) => item.required)
        .map((item) => item.key),
    };
  }, [orderNote]);

  const otherDetailsCard = useMemo(
    () => [
      {
        key: 'note',
        title: 'Notes (Custom)',
        data: noteData,
      },
      {
        key: 'details',
        title: 'Other Details',
        data: [
          {
            key: 'poNumber',
            label: 'PO Number',
            required: false,
          },
          {
            key: 'address',
            label: 'Permanent Address',
            required: false,
          },
          {
            key: 'location',
            label: 'Location',
            required: false,
            icon: SVGS.MapIcon,
          },
        ],
      },
    ],
    [noteData]
  );

  const handleChange = useCallback(
    (key: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setInputValues((prev) => ({
        ...prev,
        [key]: e.target.value,
      }));
    },
    []
  );

  const onSendPaymentLink = () => setIncludePaymentLink((prev) => !prev);

  return {
    otherDetailsCard,
    handleChange,
    inputValues,
    onSendPaymentLink,
    includePaymentLink,
  };
};
