import { UploadFile } from '@zonofi/zono-app';

export interface PhotoProps extends UploadFile {
  id: string;
  isEmpty?: boolean;
  isSelected?: boolean;
}
