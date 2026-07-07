/** Joins truthy class name fragments -- a minimal `clsx` replacement. */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
