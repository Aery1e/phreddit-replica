import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

jest.mock("./components/phreddit.js", () => ({
  __esModule: true,
  default: ({ isLoggedIn, userData }) =>
    require("react").createElement(
      "div",
      null,
      `${isLoggedIn}:${userData.displayName}`
    ),
}));

describe("App session restoration", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("restores a saved user without requiring an unused token", async () => {
    localStorage.setItem(
      "userData",
      JSON.stringify({ displayName: "ReturningUser" })
    );

    render(<App />);

    expect(await screen.findByText("true:ReturningUser")).toBeInTheDocument();
  });
});
