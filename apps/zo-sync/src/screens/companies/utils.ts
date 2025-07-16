import {
  ToastPosition,
  Timezone,
  DateFormat,
  MimeType,
  FileName,
  SyncType,
  ErpSystem,
  SyncMode,
} from './enums';

export const getToastPosition = (
  position: ToastPosition
):
  | 'top-right'
  | 'top-center'
  | 'top-left'
  | 'bottom-right'
  | 'bottom-center'
  | 'bottom-left' => {
  switch (position) {
    case ToastPosition.TOP_RIGHT:
      return 'top-right';
    default:
      return 'top-right';
  }
};

export const getTimezone = (timezone: Timezone): string => {
  switch (timezone) {
    case Timezone.ASIA_KOLKATA:
      return 'Asia/Kolkata';
    default:
      return 'Asia/Kolkata';
  }
};

export const getDateFormat = (format: DateFormat): string => {
  switch (format) {
    case DateFormat.TIMESTAMP:
      return 'YYYY-MM-DD HH:mm:ss';
    default:
      return 'YYYY-MM-DD HH:mm:ss';
  }
};

export const getMimeType = (mimeType: MimeType): string => {
  switch (mimeType) {
    case MimeType.XML:
      return 'application/xml';
    default:
      return 'application/xml';
  }
};

export const getFileName = (fileName: FileName): string => {
  switch (fileName) {
    case FileName.TALLY:
      return 'tally.xml';
    default:
      return 'tally.xml';
  }
};

export const getSyncType = (syncType: SyncType): string => {
  switch (syncType) {
    case SyncType.AUTOMATIC:
      return 'Automatic';
    case SyncType.MANUAL:
      return 'Manual';
    default:
      return 'Automatic';
  }
};

export const getErpSystem = (erpSystem: ErpSystem): string => {
  switch (erpSystem) {
    case ErpSystem.TALLY:
      return 'TALLY';
    default:
      return 'TALLY';
  }
};

export const getSyncMode = (syncMode: SyncMode): string => {
  switch (syncMode) {
    case SyncMode.MANUAL_SYNC:
      return 'Manual Sync';
    default:
      return 'Manual Sync';
  }
};
