export type ThreadInfo =
  | undefined
  | { threadId: string; timetoken: string; latestMessageTimeToken: string };
