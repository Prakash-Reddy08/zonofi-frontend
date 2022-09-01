export interface EventPayload {
  id: string;
  date: string;
  profilePic: string;
  userName: string;
  headerSubText: string;
  entity: string;
  eventType: string;
  workspaceId: string;
  addInfo: info;
}

interface info {
  partyType: string;
}


