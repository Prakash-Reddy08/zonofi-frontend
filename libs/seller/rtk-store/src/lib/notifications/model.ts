export enum PartyType {
    BUYER = 'BUYER',
    SELLER = 'SELLER'
}

export interface NotificationPreferences {
    appId: string;
    partyType: PartyType;
    isEmail: boolean;
    isSms: boolean;
    isWeb: boolean;
    isNative: boolean;
}

export interface NotificationsResponse {
    workspaceId: string;
    userId: string;
    NotificationPreferences: NotificationPreferences[]
}

export interface UpdateNotificationsRequest {
    workspaceId: string;
    NotificationPreferences: NotificationPreferences[]
}

export type UpdateNotificationsResponse =  NotificationsResponse

