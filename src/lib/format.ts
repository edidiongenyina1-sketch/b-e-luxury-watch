const ngn = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

export function formatNaira(amount: number) {
  return ngn.format(amount);
}

/** The only areas we currently deliver to. Edit this list to add or remove delivery areas. */
export const deliveryAreas = [
  "Akwa Ibom State",
  "Port Harcourt (Rivers State)",
  "Abia State",
];
