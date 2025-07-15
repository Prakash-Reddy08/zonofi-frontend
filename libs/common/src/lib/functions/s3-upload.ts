import axios, {
  AxiosProgressEvent,
  AxiosRequestConfig,
  AxiosResponse,
} from 'axios';

// eslint-disable-next-line @typescript-eslint/no-var-requires
import { Buffer } from 'buffer';

export const UploadToS3 = (
  presignedUrl: string,
  file: { type: string; uri: string },
  onUploadProgress?: (e: any) => void
) => {
  const options = {
    timeout: 2 * 60 * 1000,
    headers: {
      'Content-Type': file.type,
    },
    onUploadProgress: onUploadProgress,
  };
  let bufferValue = Buffer.from(
    file.uri?.replace(/^data:application\/pdf;base64,/, ''),
    'base64'
  );
  if (file.type?.startsWith('image')) {
    bufferValue = Buffer.from(
      file.uri.replace(/^data:image\/\w+;base64,/, ''),
      'base64'
    );
  }

  return axios.put(presignedUrl, bufferValue.buffer, options);
};

export const uploadVideoToS3 = async (
  presignedUrl: string,
  file: { type: string; uri: string },
  onUploadProgress?: (e: AxiosProgressEvent) => void
): Promise<AxiosResponse<any>> => {
  const progressCallback = onUploadProgress ?? (() => {});

  const config: AxiosRequestConfig = {
    timeout: 2 * 60 * 1000,
    headers: {
      'Content-Type': file.type,
    },
    onUploadProgress: progressCallback,
  };

  const resp = await fetch(file.uri);
  if (!resp.ok) {
    throw new Error(`Failed to fetch "${file.uri}": ${resp.statusText}`);
  }

  const arrayBuffer = await resp.arrayBuffer();
  const uint8 = new Uint8Array(arrayBuffer);

  return axios.put(presignedUrl, uint8, config);
};

export const RemoveFromS3 = (presignedUrl: string) => {
  const config = {
    method: 'delete',
    url: presignedUrl,
    headers: {
      Accept: 'application/json, text/plain, */*',
    },
    referrerPolicy: 'no-referrer',
  };

  axios(config)
    .then((response) => {
      console.log(JSON.stringify(response.data));
      return true;
    })
    .catch((error) => {
      return false;
    });
  return true;
};

export const getS3FileSize = async (url: string) => {
  try {
    const response = await fetch(url, {
      method: 'GET',
    });
    const contentLength = response.headers.get('Content-Length');
    return contentLength;
  } catch (error) {
    console.error('Error fetching file size:', error);
    return 0;
  }
};
