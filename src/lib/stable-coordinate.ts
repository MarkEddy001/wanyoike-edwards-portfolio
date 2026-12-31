/** Round coordinates so server and client markup stay identical. */
export const stableCoordinate = (value: number) => Number(value.toFixed(6));
