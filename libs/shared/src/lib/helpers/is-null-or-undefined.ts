import { isNull, isUndefined } from "lodash";

export const isNullOrUndefined = (value: string | number | undefined) =>  isNull(value) || isUndefined(value);
