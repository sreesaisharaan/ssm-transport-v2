import type { MaterialVariant } from "@/lib/materials";

/**
 * Returns a human-distinguishable variant label.
 * When multiple variants on the same material share an identical name
 * (e.g. "Hollow Bricks" 4 inch vs 6 inch), appends the subtitle in parentheses.
 */
export function formatVariantLabel(
  variant: Pick<MaterialVariant, "name" | "subtitle">,
  allVariants: ReadonlyArray<Pick<MaterialVariant, "name" | "subtitle">>
): string {
  const normalizedName = variant.name.trim().toLowerCase();
  const hasDuplicateName =
    allVariants.filter((v) => v.name.trim().toLowerCase() === normalizedName)
      .length > 1;
  const sub = variant.subtitle?.trim();
  if (hasDuplicateName && sub) {
    return `${variant.name} (${sub})`;
  }
  return variant.name;
}
