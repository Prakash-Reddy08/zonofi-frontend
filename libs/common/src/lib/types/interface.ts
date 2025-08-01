export interface FileUploadOutput {
  uri: string | null | ArrayBuffer;
  name: string;
  file: File;
  lastModified: number;
  size?: number;
  data?: any;
  type?: string;
}

export interface ValidationResult {
  error?: string;
  success: boolean;
}
