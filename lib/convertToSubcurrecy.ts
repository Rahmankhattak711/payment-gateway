export const convertToSubcurrecy = (amount: number, factor = 100) => {
  return Math.round(amount * 100) / factor;
};
