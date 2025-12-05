import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import Applications from "./Applications";
import { getApplications } from "../../api/applications";
import {
  fakeApplication1,
  fakeApplication2,
} from "../../__fixtures__/applications.fixture";

vi.mock("../../api/applications");

describe("Applications", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders Load More button when next page is available", async () => {
    vi.mocked(getApplications).mockResolvedValue({
      applications: [],
      pageAvailable: true,
    });

    render(<Applications />);

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: /load more/i })
      ).toBeInTheDocument();
    });

    expect(
      screen.queryByText("All applications loaded")
    ).not.toBeInTheDocument();
  });

  it("does not render Load More button when next page is not available", async () => {
    vi.mocked(getApplications).mockResolvedValue({
      applications: [],
      pageAvailable: false,
    });

    render(<Applications />);

    await waitFor(() => {
      expect(screen.getByText("All applications loaded")).toBeInTheDocument();
    });

    expect(
      screen.queryByRole("button", { name: /load more/i })
    ).not.toBeInTheDocument();
  });

  it("renders application data returned from the API", async () => {
    vi.mocked(getApplications)
      .mockResolvedValueOnce({
        applications: [fakeApplication1],
        pageAvailable: true,
      })
      .mockResolvedValueOnce({
        applications: [fakeApplication2],
        pageAvailable: false,
      });

    render(<Applications />);

    await waitFor(() => {
      expect(screen.getByText(fakeApplication1.company)).toBeInTheDocument();
      expect(screen.getByText(fakeApplication1.email)).toBeInTheDocument();
    });

    const loadMoreButton = screen.getByRole("button", { name: /load more/i });
    fireEvent.click(loadMoreButton);

    await waitFor(() => {
      expect(getApplications).toHaveBeenCalledWith(2);
      expect(screen.getByText(fakeApplication2.company)).toBeInTheDocument();
      expect(screen.getByText(fakeApplication2.email)).toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: /load more/i })
      ).not.toBeInTheDocument();
    });
  });
});
