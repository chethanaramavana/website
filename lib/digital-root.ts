/** Exact school-arithmetic digit sums for a non-negative integer written in decimal. */
export function digitalRootInfo(digits: string) {
  if (!/^\d+$/.test(digits)) throw new Error('Expected decimal digits');
  const chain = [digits];
  while (chain[chain.length - 1].length > 1) {
    chain.push(String([...chain[chain.length - 1]].reduce((sum, digit) => sum + Number(digit), 0)));
  }
  const value = BigInt(digits);
  return { chain, root: Number(chain[chain.length - 1]), remainder: Number(value % BigInt(9)), zero: value === BigInt(0) };
}
