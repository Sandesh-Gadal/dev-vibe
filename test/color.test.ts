import { describe, expect, it } from "vitest";
import { convertColor } from "../src/commands/color.js";

describe("color", () => {
  it("converts the same color in both directions", () => {
    const hex = "#ff8ae2";
    const rgb = "rgb(255, 138, 226)";
    expect(convertColor(hex)).toBe(rgb);
    expect(convertColor(rgb)).toBe(hex);
  });

  it("expands shorthand and pads small channels", () => {
    expect(convertColor(" #0aF ")).toBe("rgb(0, 170, 255)");
    expect(convertColor("RGB( 0,1, 15 )")).toBe("#00010f");
  });

  it.each(["", "red", "#fff0", "#g12345", "rgb(256,0,0)", "rgb(-1,0,0)", "rgb(1.5,2,3)",
    "rgb(1,2)", "rgb(1,2,3,4)", "rgb(1,2,3)extra"])("rejects %j", (input) => {
    expect(() => convertColor(input)).toThrow(Error);
  });
});
