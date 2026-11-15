/* TODO: Test big numbers for performance */
export const times = (len: number, cb: (i: number) => void): void => {
  for (let i = 0; i < len; i++) {
    cb(i);
  }
};
