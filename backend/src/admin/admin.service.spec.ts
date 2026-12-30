import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from '../db/schema';
import { BoardsService } from '../boards/boards.service';
import { AdminGuard } from './admin.guard';
import { AdminService } from './admin.service';

describe('AdminService overview', () => {
  it('includes open reports in the operations totals', async () => {
    const count = jest
      .fn()
      .mockResolvedValueOnce(24)
      .mockResolvedValueOnce(12)
      .mockResolvedValueOnce(4)
      .mockResolvedValueOnce(180)
      .mockResolvedValueOnce(3);
    const db = { $count: count } as unknown as NodePgDatabase<typeof schema>;
    const service = new AdminService(db, {} as BoardsService, {} as AdminGuard);

    await expect(service.overview()).resolves.toEqual({
      accounts: 24,
      trips: 12,
      publicTrips: 4,
      stops: 180,
      openReports: 3,
    });
    expect(count).toHaveBeenCalledTimes(5);
  });
});
