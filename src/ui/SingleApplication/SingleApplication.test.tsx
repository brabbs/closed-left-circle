import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import SingleApplication from "./SingleApplication";
import { fakeApplication1 } from "../../__fixtures__/applications.fixture";

describe("SingleApplication", () => {
  it("renders application details correctly", () => {
    render(<SingleApplication application={fakeApplication1} />);

    const fullName = `${fakeApplication1.first_name} ${fakeApplication1.last_name}`;
    expect(screen.getByText(fullName)).toBeDefined();
    expect(screen.getByText(fakeApplication1.email)).toBeDefined();
    expect(screen.getByText(fakeApplication1.company)).toBeDefined();
    expect(screen.getByText("£37,597")).toBeDefined();
    expect(screen.getByText("01/11/2019")).toBeDefined();
    expect(screen.getByText("05/12/2025")).toBeDefined();
  });
});
