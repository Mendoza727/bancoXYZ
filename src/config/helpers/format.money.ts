// funcion usada para formatear dinero en la aplicacion
// 1000 → "$ 1.000,00"
export function formatMoney(value: number): string {
  const [whole, decimals] = value.toFixed(2).split('.');
  return `$ ${whole.replace(/\B(?=(\d{3})+(?!\d))/g, '.')},${decimals}`;
}