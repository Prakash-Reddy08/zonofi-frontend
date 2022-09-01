export interface ThreadsPayload {
    id: string;
    spaceName: string;
    location: [];
    address: address;
    userId: string;
    createdDate: string;
    updatedDate: string;
    updatedBy: string;
    profilePic: string;
    timeZone: string;
    defaultCurrencyCode: null;
    isoLanguageCode: null;
    businessDetails: businessDetails;
    role: string;
    defaultChannelId: string;
    principal: principals[];
    Members: members[];
    channels: [];
    client: client[];
    clients: [];
    principals: [];
}

interface address {
    neighborhood: string;
    suburb: string;
    apartment: string;
    postcode: string;
    city: string;
    state_district: string;
    state: string;
    country: string;
}

interface businessDetails {
    id: string;
    companyName: string;
    gstin: string;
    businessPAN: string;
    mobile: string;
    physicalAddress: string;
    gstPortalUserName: string;
    legalName: string;
    workspaceId: string;
    createdDate: string;
    updatedDate: string;
    isSandBox: boolean;
}

interface members {
    id: string;
    userId: string;
    userRole: string;
    createdDate: string;
    updatedDate: string;
    workspaceId: string;
}

interface client {
    id: string;
    spaceName: string;
    profilePic: string;
    address: address;
    createdDate: string;
    updatedDate: string;
    channels: [];
}

interface principals {
    id: string;
    spaceName: string;
    profilePic: string;
    address: address;
    createdDate: string;
    updatedDate: string;
    channels: [];
}
