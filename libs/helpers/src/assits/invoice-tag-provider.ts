import { colors } from "@zonofi/design-system";
import { InvoiceStatusCode } from "@zonofi/store";
import Strings from "../constants/strings";

export const getTag = (status?: string) => {
    let tag = { color: '', text: '' };
    if (status === InvoiceStatusCode.partiallyPaid) {
      tag = {
        color: colors.tagColor.purple,
        text: Strings.PARTIALLY_PAID,
      };
    } else if (status === InvoiceStatusCode.paid) {
      tag = { color: colors.tagColor.purple, text: Strings.PAID };
    }
    return tag;
  };
