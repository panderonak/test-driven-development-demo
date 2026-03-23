import { expect, test } from "vitest";
import { getName, normaliseName, capitaliseName } from "@/index";

test("returns full name by concatenating first and last name", () => {
  expect(getName("Mikasa", "Ackerman")).toBe("Mikasa Ackerman");
});

test("trims leading and trailing whitespace from the name", () => {
  expect(normaliseName(" Mikasa Ackerman ")).toStrictEqual("Mikasa Ackerman");
});

test("removes the extra whitespaces from the name", () => {
  expect(normaliseName(" Mikasa      Ackerman ")).toStrictEqual(
    "Mikasa Ackerman",
  );
});

test("capitalises the first letter of each word in the name", () => {
  expect(capitaliseName("mikasa ackerman")).toStrictEqual("Mikasa Ackerman");
});
