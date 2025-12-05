import { describe, it, expect, vi, afterEach } from "vitest";
import { getApplications } from "./applications";

global.fetch = vi.fn();

describe("getApplications", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("fetches application with next page available", async () => {
    const mockResponse = {
      json: async () => [fakeApplication1],
      headers: new Map([["link", fakeLinkHeader(true)]]),
    };

    (fetch as any).mockResolvedValue(mockResponse);

    const result = await getApplications(1);

    expect(fetch).toHaveBeenCalledWith(
      "http://localhost:3001/api/applications?_page=1&_limit=5"
    );
    expect(result).toEqual({
      applications: [fakeApplication1],
      pageAvailable: true,
    });
  });

  it("fetches application with no next page available", async () => {
    const mockResponse = {
      json: async () => [fakeApplication1],
      headers: new Map([["link", fakeLinkHeader(false)]]),
    };

    (fetch as any).mockResolvedValue(mockResponse);

    const result = await getApplications(20);

    expect(fetch).toHaveBeenCalledWith(
      "http://localhost:3001/api/applications?_page=20&_limit=5"
    );
    expect(result).toEqual({
      applications: [fakeApplication1],
      pageAvailable: false,
    });
  });
});

const fakeApplication1 = {
  id: 1,
  first_name: "Miles",
  last_name: "Espinosa",
  loan_amount: 37597,
  loan_type: "Flexi-Loan",
  email: "milesespinoza@qnekt.com",
  company: "Qnekt",
  date_created: "2021-08-10",
  expiry_date: "2021-12-02",
  avatar: "fakeurl",
};

const firstLink =
  '<http://localhost:3001/api/applications?_page=1&_limit=5>; rel="first"';
const nextLink =
  '<http://localhost:3001/api/applications?_page=2&_limit=5>; rel="next"';
const lastLink =
  '<http://localhost:3001/api/applications?_page=20&_limit=5>; rel="last"';
const fakeLinkHeader = (includeNext: boolean) =>
  includeNext
    ? `${firstLink}, ${nextLink}, ${lastLink}`
    : `${firstLink}, ${lastLink}`;
