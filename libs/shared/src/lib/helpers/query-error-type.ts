import { SerializedError } from '@reduxjs/toolkit';
import { FetchBaseQueryError } from '@reduxjs/toolkit/query';

export function isFetchBaseQueryError(
  value: FetchBaseQueryError | SerializedError
): value is FetchBaseQueryError {
  return (value as FetchBaseQueryError).status !== undefined;
}
