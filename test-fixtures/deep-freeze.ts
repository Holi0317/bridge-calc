export function deepFreeze<const T>(obj: T): T {
  // Retrieve the property names defined on obj
  const propNames = Object.getOwnPropertyNames(obj) as (keyof T)[];

  // Freeze properties before freezing self
  propNames.forEach(function (name) {
    const prop = (obj as Record<string, unknown>)[name as string];

    // Freeze prop if it is an object
    if (typeof prop === "object" && prop !== null) {
      deepFreeze(prop);
    }
  });

  // Freeze self (no-op if already frozen)
  return Object.freeze(obj) as T;
}
