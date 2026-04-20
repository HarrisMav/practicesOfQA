import { Locator } from "@playwright/test";

export async function isDisabled(locator: Locator): Promise<boolean> {
  const classAttr = await locator.getAttribute("class");
  const ariaDisabled = await locator.getAttribute("aria-disabled");

  return (
    classAttr?.includes("disabled") === true ||
    ariaDisabled === "true" ||
    (await locator.isDisabled().catch(() => false))
  );
}
