import { useCallback } from 'react';

export function usePaymentTransaction({
  paymentDetails,
  paymentState,
  selectedInvoiceItems,
  sellerWorkspaceId,
  paymentCustomerInfo,
  paymentId,
  convertToISTDateTime,
  getPaymentModeKey,
  sanitizeValue,
  createPaymentTransaction,
  uploadDocument,
  UploadToS3,
  urlToFile,
  dispatch,
  showToast,
  ErrorVariants,
  isEmpty,
  setUploadedMedia,
  uploadedMedia,
}: any) {
  const createPaymentPayload = useCallback(() => {
    const paymentDate = convertToISTDateTime(
      String(paymentDetails.paymentDate ?? ''),
      String(paymentDetails.paymentTime ?? '')
    );
    const paymentMode = getPaymentModeKey(String(paymentDetails?.paymentMode));
    const payload: any = {
      sellerWorkspaceId: sellerWorkspaceId,
      inviteId: sanitizeValue(paymentCustomerInfo?.inviteId),
      createdBy: paymentCustomerInfo?.createdBy,
      paymentDate: paymentDate,
      paymentMode: paymentMode,
      amountPaid: Number(paymentDetails.amountPaid),
      doctype: 'PYMNT',
      currencyCode: 'INR',
      paymentTransactionId: paymentId,
      bankReference: sanitizeValue(paymentDetails?.bankReference),
      bankName: sanitizeValue(paymentDetails?.bankName),
      bankAccountNumber: sanitizeValue(paymentDetails?.bankAccountNumber),
      upiId: sanitizeValue(paymentDetails?.upiId),
      paymentType: paymentState.paymentType === 'ONLINE' ? 'ONLN' : 'OFLN',
      paymentRefCode: sanitizeValue(paymentDetails?.paymentRefCode),
      instrumentNumber: sanitizeValue(paymentDetails?.instrumentNumber),
      cardNumber: sanitizeValue(paymentDetails?.cardNumber),
      cardType: sanitizeValue(paymentDetails?.cardType),
      paymentProvider: sanitizeValue(paymentDetails?.paymentProvider),
      narration: sanitizeValue(paymentDetails?.narration),
    };
    if (selectedInvoiceItems && selectedInvoiceItems.length > 0) {
      payload.invoices = selectedInvoiceItems.map((invoice: any) => ({
        docNumber: invoice?.docNumber,
      }));
    }
    return payload;
  }, [
    paymentDetails,
    paymentState,
    selectedInvoiceItems,
    sellerWorkspaceId,
    paymentCustomerInfo,
    paymentId,
  ]);

  const onSavePrices = useCallback(async () => {
    const payload = createPaymentPayload();
    await createPaymentTransaction(payload);
  }, [createPaymentPayload, createPaymentTransaction]);

  const uploadPaymentDocuments = useCallback(
    async (id: string) => {
      try {
        const filesToUpload = uploadedMedia.filter(
          (file: any) => !file.path.startsWith('https://')
        );
        if (filesToUpload.length === 0) return;
        const maxSequenceNo = uploadedMedia
          .filter((file: any) => file.path.startsWith('https://'))
          .reduce((max: number, file: any) => {
            const sequenceMatch = file.name.match(/^(\d+)\//);
            if (sequenceMatch) {
              const currentSeq = parseInt(sequenceMatch[1], 10);
              return Math.max(max, isNaN(currentSeq) ? 0 : currentSeq);
            }
            return max;
          }, 0);
        const uploadPromises = filesToUpload.map(
          async (item: any, index: number) => {
            const sequenceNo = (maxSequenceNo + index + 1).toString();
            const response = await uploadDocument({
              workspaceId: sellerWorkspaceId,
              documentType: 'payment',
              entityId: id,
              mimeType: item?.mime || 'image/jpeg',
              subType: 'transactions',
              sequenceNo: sequenceNo,
            }).unwrap();
            const fileData = await urlToFile(item?.path);
            if (response?.presignedUrl && fileData) {
              await UploadToS3(response.presignedUrl, {
                uri: fileData,
                type: item?.mime || 'image/jpeg',
              });
            }
          }
        );
        await Promise.all(uploadPromises);
      } catch (error) {
        if (!isEmpty(error)) {
          setTimeout(() => {
            dispatch(
              showToast({
                canDisplay: true,
                message: 'Failed to upload file(s)',
                responseStatus: 'Error',
                type: ErrorVariants.DANGER,
              })
            );
          }, 100);
        }
      }
    },
    [
      uploadedMedia,
      sellerWorkspaceId,
      uploadDocument,
      urlToFile,
      UploadToS3,
      isEmpty,
      dispatch,
      showToast,
      ErrorVariants,
    ]
  );

  return {
    createPaymentPayload,
    onSavePrices,
    uploadPaymentDocuments,
  };
}
