// In a blank cell: =LIGHT_TRIAL_SUMMARY(Readings!A1:C100)
 /**
 * Group micro:bit light readings by the pupil's explicit trial number.
 * Include headers; accepts numeric cells and CSV number strings.
 * @param {Array<Array<*>>} readings trial, elapsed_s, light
 * @return {Array<Array<*>>} Counts, mean light and source-row checks.
 * @customfunction
 */
function LIGHT_TRIAL_SUMMARY(readings) {
  if (!Array.isArray(readings) || !Array.isArray(readings[0])) {
    throw new Error('Select the three columns including their headers.');
  }
  const headers = readings[0].map(v => String(v).trim());
  const columns = ['trial', 'elapsed_s', 'light'].map(function (field) {
    const index = headers.indexOf(field);
    if (index < 0 || index !== headers.lastIndexOf(field)) {
      throw new Error('Expected one ' + field + ' header.');
    }
    return index;
  });
  function integer(value, minimum, maximum) {
    if (typeof value !== 'number' && typeof value !== 'string') return NaN;
    if (String(value).trim() === '') return NaN;
    const n = Number(value);
    return Number.isSafeInteger(n) && n >= minimum && n <= maximum ? n : NaN;
  }
  const groups = new Map();
  const holds = [];
  readings.slice(1).forEach(function (row, index) {
    const cells = columns.map(i => row[i]);
    if (cells.every(v => v == null || v === '')) return;
    const trial = integer(cells[0], 1, Number.MAX_SAFE_INTEGER);
    const elapsed = integer(cells[1], 0, Number.MAX_SAFE_INTEGER);
    const light = integer(cells[2], 0, 255);
    if (![trial, elapsed, light].every(Number.isFinite)) {
      holds.push(['', '', '', 'Check input row ' + (index + 2)]);
      return;
    }
    const group = groups.get(trial) || {count: 0, total: 0};
    group.count++;
    group.total += light;
    groups.set(trial, group);
  });
  const summary = [['Trial', 'Readings', 'Mean light (0–255)', 'Review']];
  Array.from(groups.keys()).sort((a, b) => a - b).forEach(function (trial) {
    const group = groups.get(trial);
    summary.push([trial, group.count, group.total / group.count, '']);
  });
  return summary.concat(holds);
}
