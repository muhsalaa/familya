/**
 * Recursively trims string values in an object or array
 * For objects: trims string values and recursively processes nested objects and arrays
 * For arrays: recursively processes each item in the array
 * For strings: trims the string
 * For other types: returns the original value
 *
 * @param data - The input data (object, array, or primitive value)
 * @returns The data with all string values trimmed
 */
export const trimData = <T>(data: T): T => {
  // Handle null or undefined
  if (data === null || data === undefined) {
    return data;
  }

  // Handle strings
  if (typeof data === "string") {
    return data.trim() as unknown as T;
  }

  // Handle arrays
  if (Array.isArray(data)) {
    return data.map((item) => trimData(item)) as unknown as T;
  }

  // Handle objects
  if (typeof data === "object") {
    const result: Record<string, any> = {};

    for (const key in data) {
      if (Object.prototype.hasOwnProperty.call(data, key)) {
        result[key] = trimData(data[key]);
      }
    }

    return result as T;
  }

  // Return other types unchanged
  return data;
};
