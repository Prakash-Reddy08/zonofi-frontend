import { ExpoEasUpdateOptions } from './schema';
import executor from './executor';

const options: ExpoEasUpdateOptions = {};

describe('Update Executor', () => {
  it('can run', async () => {
    const output = await executor(options);
    expect(output.success).toBe(true);
  });
});
