const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

export const formatPrice = (amount) => currency.format(amount);

export const roundMoney = (amount) => Math.round(amount * 100) / 100;
