// funcion usada para formatear dinero en la aplicacion
// 1000 → "$ 1.000,00"
export function formatMoney(value: number): string {
  const [whole, decimals] = value.toFixed(2).split('.');
  return `$ ${whole.replace(/\B(?=(\d{3})+(?!\d))/g, '.')},${decimals}`;
}

// 150000 → "$ 150.000", sin decimales, para escribir el valor
export function formatWholeMoney(value: number): string {
  return `$ ${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
}

// "$ 150.000" → 150000
export function parseWholeMoney(text: string): number {
  return Number(text.replace(/\D/g, '').slice(0, 12));
}