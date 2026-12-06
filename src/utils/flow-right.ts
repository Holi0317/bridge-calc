import flowRight_ from "lodash-es/flowRight";
import { ComponentType } from "react";

type Enhancer = (component: ComponentType<any>) => ComponentType<any>;

/**
 * Compose component enhancers, applying them right-to-left
 * (`flowRight(a, b)(C) === b(a(C))`).
 *
 * Replaces the direct `lodash-es/flowRight` import: lodash's compose overloads
 * infer every enhancer against a single generic component type `P`, which no
 * longer resolves with higher-order component typings under TypeScript 4.8
 * (the `propTypes` property is invariant in `P`). Typing the pipeline over
 * `ComponentType<any>` keeps the composed value a component, so JSX usage
 * still type-checks.
 */
export function flowRight<T extends ComponentType<any>>(
  ...enhancers: Enhancer[]
): (component: T) => T {
  // Lodash's `flowRight` overloads are fixed-arity; delegate to it dynamically.
  const compose = flowRight_ as unknown as (
    ...enhancers: Enhancer[]
  ) => Enhancer;
  return compose(...enhancers) as unknown as (component: T) => T;
}
