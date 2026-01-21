import { MessageEnvelope } from '@zonofi/common';

const TIMETOKEN_MULTIPLIER = 10_000; // ms → timetoken

export const groupMessagesByDay = (
  messages: MessageEnvelope[]
): Record<string, MessageEnvelope[]> => {
  return (
    [...messages]
      // 1️⃣ sort messages OLDEST → NEWEST
      .sort((a, b) => Number(a.displayTimetoken) - Number(b.displayTimetoken))
      // 2️⃣ group by local-day midnight timetoken
      .reduce((acc: Record<string, MessageEnvelope[]>, message) => {
        const ms = Number(message.displayTimetoken) / TIMETOKEN_MULTIPLIER;
        const date = new Date(ms);

        // local midnight (00:00)
        const midnightMs = new Date(
          date.getFullYear(),
          date.getMonth(),
          date.getDate()
        ).getTime();

        const dayKey = String(midnightMs * TIMETOKEN_MULTIPLIER);

        if (!acc[dayKey]) {
          acc[dayKey] = [];
        }

        acc[dayKey].push(message); // already oldest → newest
        return acc;
      }, {})
  );
};
