import chalk from "chalk";
import type { RegisterCommand } from "../types.js";

export function convertColor(input: string): string {
  const value = input.trim();
  if (/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)) {
    const digits = value.slice(1);
    const hex = digits.length === 3 ? digits.replace(/./g, "$&$&") : digits;
    const channels = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
    return `rgb(${channels.join(", ")})`;
  }

  const rgb = /^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/i.exec(value);
  if (rgb) {
    const channels = rgb.slice(1).map(Number);
    if (channels.every((n) => n <= 255)) {
      return "#" + channels.map((n) => n.toString(16).padStart(2, "0")).join("");
    }
  }

  throw new Error("Use #RGB, #RRGGBB or rgb(r, g, b) with integers from 0 to 255.");
}

export const registerColor: RegisterCommand = (program) => {
  program
    .command("color")
    .description("convert between hex and RGB and preview the color")
    .argument("<value>", "hex or RGB color")
    .action((value: string) => {
      const result = convertColor(value);
      const hex = result.startsWith("#") ? result : value.trim();
      console.log(chalk.level ? `${chalk.bgHex(hex)("    ")} ${result}` : result);
    });
};
