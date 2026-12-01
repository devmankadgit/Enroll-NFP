/**
 * EnrollAxis NFP - Early date display helper
 * Loaded before page inline scripts so grids can render on first paint.
 * Keep ISO YYYY-MM-DD in data / type=date values; format only for UI text.
 */
function formatDisplayDate(value) {
  if (value == null || value === '') return value == null ? '' : value;
  var s = String(value).trim().replace(/\u2060/g, '');
  if (s === '-' || s === '\u2014' || s === '&mdash;' || /^n\/?a$/i.test(s)) {
    return s === '\u2014' || s === '&mdash;' ? '-' : s;
  }
  if (/^\d{1,2}\/\d{1,2}\/\d{4}/.test(s)) {
    var slash = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(.*)$/);
    if (!slash) return s;
    return ('0' + slash[1]).slice(-2) + '/' + ('0' + slash[2]).slice(-2) + '/' + slash[3] + slash[4];
  }
  var iso = s.match(/^(\d{4})-(\d{2})-(\d{2})(.*)$/);
  if (iso) return iso[2] + '/' + iso[3] + '/' + iso[1] + iso[4];
  return s;
}
