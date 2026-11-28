import type { ProductOption } from "../types/product-option.types"
import type { VariantOptions } from "../types/product-variant.types"

/** Checks whether two variant option maps represent the same combination. */
export const sameCombination = (
  first: VariantOptions,
  second: VariantOptions,
  optionIds: string[]
) => optionIds.every((id) => first[id] === second[id])

/** Builds the cartesian product of all configured option values. */
export const getCombinations = (options: ProductOption[]): VariantOptions[] => {
  if (options.length === 0) return [{}]

  return options.reduce<VariantOptions[]>(
    (combinations, option) =>
      combinations.flatMap((combination) =>
        option.values.map((value) => ({
          ...combination,
          [option.id]: value.id,
        }))
      ),
    [{}]
  )
}
