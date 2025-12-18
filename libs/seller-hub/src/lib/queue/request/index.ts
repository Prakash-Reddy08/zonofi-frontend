import { RequestQueue, RequestPriority } from './request-queue';

export const customApiQueue = new RequestQueue(4);
export { RequestPriority };
