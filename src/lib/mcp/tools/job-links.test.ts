import { beforeEach, describe, expect, it, vi } from "vitest";

const { db, query, result } = vi.hoisted(() => {
  const result = { data: null as unknown, error: null };
  const query: any = {};
  for (const method of ["select", "eq", "in", "not", "limit", "ilike", "or"]) {
    query[method] = vi.fn(() => query);
  }
  query.maybeSingle = vi.fn(async () => result);
  query.then = (resolve: (value: unknown) => unknown) => Promise.resolve(result).then(resolve);
  return { db: { from: vi.fn(() => query) }, query, result };
});
vi.mock("../supabase", () => ({ SITE_URL: "https://smartlio.in", supabaseForUser: () => db }));
import search from "./search-schemes";
import get from "./get-scheme";

const context = { isAuthenticated: () => true } as any;
describe("assistant job links", () => {
  beforeEach(() => { vi.clearAllMocks(); result.error = null; });
  it("search returns current job links and restricts both job categories", async () => {
    result.data = [{ title: "Clerk", slug: "karnataka-clerk", category: "govt_jobs", state: "karnataka" }];
    const response = await search.handler!({ query: undefined, category: undefined, state: undefined, limit: 10 }, context);
    expect(response.structuredContent).toMatchObject({ items: [{ url: "https://smartlio.in/job/karnataka-clerk" }] });
    expect(query.in).toHaveBeenCalledWith("category", ["govt_jobs", "private_jobs"]);
    expect(query.not).toHaveBeenCalledWith("slug", "is", null);
  });
  it("details return the same canonical job address with job-only filtering", async () => {
    result.data = { title: "Developer", slug: "private-developer", category: "private_jobs" };
    const response = await get.handler!({ slug: "private-developer" }, context);
    expect(response.structuredContent).toMatchObject({ scheme: { url: "https://smartlio.in/job/private-developer" } });
    expect(query.in).toHaveBeenCalledWith("category", ["govt_jobs", "private_jobs"]);
  });
});