// Longest common subsequence keeps additions and removals aligned with the source.
export function lineDiff(before, after) {
  const lines = (text) => text.replace(/\r\n/g, '\n').replace(/\n$/, '').split('\n');
  const a = before ? lines(before) : [];
  const b = after ? lines(after) : [];
  const lengths = Array.from({ length: a.length + 1 }, () => new Uint32Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      lengths[i][j] = a[i] === b[j] ? lengths[i + 1][j + 1] + 1 : Math.max(lengths[i + 1][j], lengths[i][j + 1]);
    }
  }
  const result = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      result.push({ type: 'same', text: a[i], before: ++i, after: ++j });
    } else if (i < a.length && (j === b.length || lengths[i + 1][j] >= lengths[i][j + 1])) {
      result.push({ type: 'removed', text: a[i], before: ++i, after: null });
    } else {
      result.push({ type: 'added', text: b[j], before: null, after: ++j });
    }
  }
  return result;
}
