import { dispatch, ErrorVariants, showToast } from '@zonofi/zono-money-store';
import { useNavigate } from 'react-router-dom';

export const handleApiResponse = <T = any>({
  response,
  navigate,
  successMessage,
  errorMessage = 'Something went wrong',
  navigateBack = true,
  onSuccess,
}: {
  response: any;
  navigate?: ReturnType<typeof useNavigate>;
  successMessage?: string;
  errorMessage?: string;
  navigateBack?: boolean;
  onSuccess?: (data: T) => void;
}) => {
  if (response?.isSuccess && response.data) {
    // Case: Success with data.order → invoke onSuccess callback
    if (response.data.order) {
      onSuccess?.(response.data);
      if (successMessage) {
        dispatch(
          showToast({
            message: successMessage,
            type: ErrorVariants.SUCCESS,
            canDisplay: true,
            responseStatus: 'Success',
          })
        );
      }
    }
    // Case: Success with data.errors → show first error
    else if (response.data.errors?.length) {
      const error = response.data.errors[0];
      const message =
        typeof error === 'string' ? error : error?.msg || errorMessage;
      dispatch(
        showToast({
          message,
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  } else if (response?.isSuccess && !response.data.order && successMessage) {
    // Case: Success but → just show success toast
    if (navigate && navigateBack) navigate(-1);
    dispatch(
      showToast({
        message: successMessage,
        canDisplay: true,
        type: ErrorVariants.SUCCESS,
        responseStatus: 'Success',
      })
    );
  } else if (response?.isError) {
    dispatch(
      showToast({
        message: errorMessage,
        type: ErrorVariants.DANGER,
        canDisplay: true,
        responseStatus: 'Error',
      })
    );
  }
};
