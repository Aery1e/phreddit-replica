import React from "react";
import { render } from "@testing-library/react";
import parseLinks from "./parseLinks";

describe("parseLinks", () => {
  test("renders only HTTP(S) links and treats link text as text", () => {
    const { container } = render(
      <p>{parseLinks("[<img src=x onerror=alert(1)>](https://example.com)")}</p>
    );

    expect(container.querySelector("a")).toHaveAttribute(
      "href",
      "https://example.com/"
    );
    expect(container.querySelector("img")).toBeNull();
    expect(container.textContent).toContain("<img src=x onerror=alert(1)>");
  });

  test("leaves unsafe schemes as plain text", () => {
    const { container } = render(
      <p>{parseLinks("[run](javascript:alert(1))")}</p>
    );

    expect(container.querySelector("a")).toBeNull();
    expect(container.textContent).toContain(
      "[run](javascript:alert(1))"
    );
  });
});
