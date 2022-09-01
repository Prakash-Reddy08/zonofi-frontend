import {userOperations} from '../../User';
import axios from 'axios';
import {
  addProgressInvoices,
  uploadFileSuccess,
  uploadFileFailed,
} from './ProgressInvoiceSlice';
import {AlertMessage} from '../../../../Common/Components/AlertMessage';
import {bugsnagService} from '../../../../Bugsnag/BugsnagService';
import {envConfig} from '../../../../Config/envConfig';
import {getAuthorizationToken} from '../Invoices/InvoiceThunk';

const API_ENDPOINT = envConfig.getConfigValue('API_ENDPOINT');
console.log('API_ENDPOINT', API_ENDPOINT);

const getValidatedInvoices = (files) => {
  let progressInvoices = [];
  let process = false;
  console.log('files', files);
  files.map((file) => {
    console.log('file', file);
    if (Array.isArray(file.data)) {
      console.log('isArray', file);
      file.data.map((inv) => {
        if (inv.DocDtls.No) {
          progressInvoices.push({
            id: `${file.name}_${inv.DocDtls.No}`,
            invoiceNo: inv.DocDtls.No,
            filename: file.name,
            data: inv,
            status: 'P',
          });
        }
      });
      process = true;
    } else if (typeof file.data === 'object' && file?.data?.DocDtls?.No) {
      const inv = file.data;
      progressInvoices.push({
        id: `${file.name}_${inv.DocDtls.No}`,
        invoiceNo: inv.DocDtls.No,
        filename: file.name,
        data: inv,
        status: 'P',
      });
      process = true;
    } else {
      progressInvoices.push({
        id: `${file.name}`,
        filename: file.name,
        data: file.data,
        status: 'F',
        errors: {
          file: {
            message: 'file is not in right format',
          },
        },
      });
    }
  });

  console.log('pre invoices', progressInvoices);

  return [progressInvoices, process];
};

export const uploadInvoices = (payload) => async (dispatch) => {
  console.log('in upload invoices', payload);
  const {files, onSuccess} = payload;
  const user = userOperations.getUser();
  const {workspaceId} = user;

  const [progressInvoices, proceedToUpload] = getValidatedInvoices(files);
  dispatch(addProgressInvoices(progressInvoices));

  if (proceedToUpload) {
    files.forEach(async (file) => {
      console.log('in upload invoices to server', file);
      const filename = file.name;
      if (file.data) {
        try {
          let url = `${API_ENDPOINT}invoiceservice/upload/einvoices/batch/${workspaceId}`;
          // const response = await axios.post(url, reqPayload, {headers: headers});
          const response = await axios({
            method: 'post',
            url: url,
            data: file.data,
            headers: {
              Authorization: `Bearer ${user?.token}`,
            },
          });
          // const response = await Api.post(
          //   `invoices/upload/${workspaceId}`,
          //   file.data,
          // );
          const invoices = response.data;
          console.log('response upload invoice', invoices);
          const modifiedInvoices = invoices.map((invoice, index) => {
            const {result} = invoice;
            let updatedInv = {
              id: `${filename}_${file.data[index].DocDtls.No}`,
              // invoiceNo: result.docNumber,
              // data: result,
              status: invoice.success ? 'S' : 'F',
              // filename,
            };
            if (!invoice.success) {
              updatedInv['errors'] = invoice.result;
            }
            console.log('updatedd inv', updatedInv);
            return updatedInv;
          });

          dispatch(uploadFileSuccess(modifiedInvoices));
          onSuccess();
        } catch (error) {
          if (error.response.status === 401) {
            dispatch(getAuthorizationToken({workspaceId}));
            dispatch(uploadInvoices(payload));
          } else {
            console.log('32432', error);
            AlertMessage(
              'ERROR',
              'Something went wrong, Please try after some time.',
            );
            bugsnagService.notify({error: 'Error in uploading invoices'});
            // dispatch(uploadInvoiceFailed(file.id));
          }
        }
      }
    });
  }
};
