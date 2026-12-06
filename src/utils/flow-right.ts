import { ComponentType } from "react";

type Enhancer = (component: ComponentType<any>) => ComponentType<any>;

/**
 * Compose component enhancers, invoking the rightmost one first
 * (`flowRight(a, b)(C) === a(b(C))`).
 */
export function flowRight<T extends ComponentType<any>>(
  ...enhancers: Enhancer[]
): (component: T) => T {
  return ((component: T) =>
    enhancers.reduceRight((c, e) => e(c), component)) as unknown as (
    component: T
  ) => T;
}
