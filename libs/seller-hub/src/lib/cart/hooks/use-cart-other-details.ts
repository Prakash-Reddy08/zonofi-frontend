import { useCallback, useMemo, useState } from 'react';
import { useOrderNote } from '../../order';
import { SVGS } from '../../assets';

const toLabel = (key: string) =>
  key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase());

export const useCartOtherDetails = () => {
  const { orderNoteFromEditor: orderNote } = useOrderNote();
  const [inputValues, setInputValues] = useState<Record<string, string>>({});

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
            key: 'permanentAddress',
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

  const isSaveDisabled = requiredKeys.some((key) => !inputValues[key]?.trim());

  const onSaveDetails = () => {
    console.log('inputValues-=-==--=<>>>', inputValues);
  };

  return {
    otherDetailsCard,
    handleChange,
    onSaveDetails,
    isSaveDisabled,
    inputValues,
  };
};
