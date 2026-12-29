const rates = {
  standard: { base: 200, perKg: 100 },
  express: { base: 400, perKg: 150 },
};

export default function calculatePrice(weight, type) {
  const rate = rates[type];
  const kg = Number(weight);

  if (!rate || !kg || kg <= 0) {
    return { base: 0, perKg: 0, weightCost: 0, total: 0 };
  }

  const weightCost = Math.round(kg * rate.perKg);

  return {
    base: rate.base,
    perKg: rate.perKg,
    weightCost,
    total: rate.base + weightCost,
  };
}
