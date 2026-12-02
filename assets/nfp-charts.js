/**
 * EnrollAxis NFP - shared Chart.js defaults
 * Load immediately after chart.umd.min.js.
 */
(function () {
  if (typeof Chart === 'undefined') return;

  Chart.defaults.responsive = true;
  Chart.defaults.maintainAspectRatio = false;
  Chart.defaults.layout.padding = 10;

  if (Chart.defaults.plugins && Chart.defaults.plugins.legend && Chart.defaults.plugins.legend.labels) {
    Chart.defaults.plugins.legend.labels.boxWidth = 12;
    Chart.defaults.plugins.legend.labels.padding = 12;
    Chart.defaults.plugins.legend.labels.font = { size: 12 };
  }

  // Chart.js default X+Y grids look like a checkered sheet behind plots.
  // Hide category (usually X) grid; keep Y grid very light.
  if (Chart.defaults.scales) {
    if (Chart.defaults.scales.category && Chart.defaults.scales.category.grid) {
      Chart.defaults.scales.category.grid.display = false;
    }
    if (Chart.defaults.scales.category && Chart.defaults.scales.category.border) {
      Chart.defaults.scales.category.border.display = false;
    }
    if (Chart.defaults.scales.linear && Chart.defaults.scales.linear.grid) {
      Chart.defaults.scales.linear.grid.color = 'rgba(0,0,0,0.05)';
      Chart.defaults.scales.linear.grid.drawTicks = false;
    }
    if (Chart.defaults.scales.linear && Chart.defaults.scales.linear.border) {
      Chart.defaults.scales.linear.border.display = false;
    }
  }

  Chart.register({
    id: 'nfpChartLayout',
    beforeInit: function (chart) {
      var type = chart.config && chart.config.type;
      var opts = chart.options;
      if (!opts) return;
      opts.maintainAspectRatio = false;
      if ((type === 'doughnut' || type === 'pie') && opts.plugins && opts.plugins.legend && opts.plugins.legend.display !== false) {
        opts.plugins.legend.position = 'bottom';
        opts.plugins.legend.align = 'center';
      }
    }
  });
})();
