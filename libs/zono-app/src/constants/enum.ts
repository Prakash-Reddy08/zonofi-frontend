export enum SortDirection {
  ASCENDING = 'ASC',
  DESCENDING = 'DESC',
}

export enum AndroidPermission {
  CAMERA = 'android.permission.CAMERA',
  WRITE_EXTERNAL_STORAGE = 'android.permission.WRITE_EXTERNAL_STORAGE',
  READ_EXTERNAL_STORAGE = 'android.permission.READ_EXTERNAL_STORAGE',
}

export enum PermissionStatus {
  GRANTED = 'granted',
  DENIED = 'denied',
  NEVER_ASK = 'never_ask_again',
}

export enum Encoding {
  UTF = 'utf8',
  ASCII = 'ascii',
  BASE_64 = 'base64',
}
