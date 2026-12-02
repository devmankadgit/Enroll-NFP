/**
 * EnrollAxis NFP - Shared Button Actions & Navigation
 * Provides working button behaviors for the non-functional prototype
 */

// ═══════════════════════════════════════════════════════
// DATE DISPLAY (MM/DD/YYYY)
// Keep ISO YYYY-MM-DD in data / type=date values; format only for UI text.
// ═══════════════════════════════════════════════════════
function formatDisplayDate(value) {
  if (value == null || value === '') return value == null ? '' : value;
  var s = String(value).trim().replace(/\u2060/g, '');
  if (s === '-' || s === '\u2014' || s === '&mdash;' || /^n\/?a$/i.test(s)) {
    return s === '\u2014' || s === '&mdash;' ? '-' : s;
  }
  // Do not insert U+2060 word joiners - they break CSV exports and typed grid search.
  // Nowrap is handled by applyNfpDateNowrap CSS instead.
  if (/^\d{1,2}\/\d{1,2}\/\d{4}/.test(s)) {
    var slash = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(.*)$/);
    if (!slash) return s;
    return ('0' + slash[1]).slice(-2) + '/' + ('0' + slash[2]).slice(-2) + '/' + slash[3] + slash[4];
  }
  var iso = s.match(/^(\d{4})-(\d{2})-(\d{2})(.*)$/);
  if (iso) return iso[2] + '/' + iso[3] + '/' + iso[1] + iso[4];
  return s;
}

// ═══════════════════════════════════════════════════════
// TOAST NOTIFICATION SYSTEM
// ═══════════════════════════════════════════════════════
(function() {
  function mountToastContainer() {
    if (document.getElementById('nfp-toast-container')) return;
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', mountToastContainer);
      return;
    }
    var container = document.createElement('div');
    container.id = 'nfp-toast-container';
    container.style.cssText = 'position:fixed;top:20px;right:20px;z-index:99999;display:flex;flex-direction:column;gap:8px;pointer-events:none';
    document.body.appendChild(container);
  }
  mountToastContainer();
})();

function showToast(message, type) {
  type = type || 'success';
  function tok(name, fallback) {
    try {
      var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      return v || fallback;
    } catch (e) { return fallback; }
  }
  var colors = {
    success: {
      bg: tok('--success-50', '#ECFDF2'),
      border: tok('--success-200', '#B5F7CC'),
      color: tok('--success-700', '#1B9D48'),
      icon: 'fa-check-circle'
    },
    info: {
      bg: tok('--info-50', '#ECF8FD'),
      border: tok('--info-200', '#B5E5F7'),
      color: tok('--info-700', '#127EA5'),
      icon: 'fa-info-circle'
    },
    warning: {
      bg: tok('--warning-50', '#FEF9EB'),
      border: tok('--warning-200', '#FBE8B1'),
      color: '#876707',
      icon: 'fa-exclamation-triangle'
    },
    error: {
      bg: tok('--danger-50', '#FDECEC'),
      border: tok('--danger-200', '#F7B5B5'),
      color: tok('--danger-700', '#9D1B1B'),
      icon: 'fa-times-circle'
    }
  };
  var c = colors[type] || colors.success;
  var toast = document.createElement('div');
  toast.style.cssText = 'background:' + c.bg + ';border:1px solid ' + c.border + ';color:' + c.color + ';padding:12px 18px;border-radius:10px;font-size:13px;font-weight:500;display:flex;align-items:center;gap:10px;box-shadow:0 4px 16px rgba(0,0,0,.12);pointer-events:auto;animation:nfpSlideIn .3s ease;max-width:380px';
  toast.innerHTML = '<i class="fas ' + c.icon + '" style="font-size:16px;flex-shrink:0"></i><span>' + message + '</span>';
  document.getElementById('nfp-toast-container').appendChild(toast);
  setTimeout(function() {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'all .3s ease';
    setTimeout(function() { toast.remove(); }, 300);
  }, 3000);
}

// Add animation keyframe
var style = document.createElement('style');
style.textContent = '@keyframes nfpSlideIn{from{opacity:0;transform:translateX(20px)}to{opacity:1;transform:translateX(0)}}';
document.head.appendChild(style);

// ═══════════════════════════════════════════════════════
// ZIP CODE LOOKUP — Auto-fill City, State, County
// ═══════════════════════════════════════════════════════
var NFP_ZIP_MAP = {
  '33101':{city:'Miami',state:'FL',county:'Miami-Dade'},'33126':{city:'Miami',state:'FL',county:'Miami-Dade'},
  '33136':{city:'Miami',state:'FL',county:'Miami-Dade'},'33139':{city:'Miami Beach',state:'FL',county:'Miami-Dade'},
  '33150':{city:'Miami',state:'FL',county:'Miami-Dade'},'33125':{city:'Miami',state:'FL',county:'Miami-Dade'},
  '33130':{city:'Miami',state:'FL',county:'Miami-Dade'},'33142':{city:'Miami',state:'FL',county:'Miami-Dade'},
  '33109':{city:'Miami Beach',state:'FL',county:'Miami-Dade'},'33131':{city:'Miami',state:'FL',county:'Miami-Dade'},
  '33010':{city:'Hialeah',state:'FL',county:'Miami-Dade'},'33012':{city:'Hialeah',state:'FL',county:'Miami-Dade'},
  '33301':{city:'Fort Lauderdale',state:'FL',county:'Broward'},'33304':{city:'Fort Lauderdale',state:'FL',county:'Broward'},
  '33309':{city:'Fort Lauderdale',state:'FL',county:'Broward'},
  '33401':{city:'West Palm Beach',state:'FL',county:'Palm Beach'},'33409':{city:'West Palm Beach',state:'FL',county:'Palm Beach'},
  '33602':{city:'Tampa',state:'FL',county:'Hillsborough'},'33607':{city:'Tampa',state:'FL',county:'Hillsborough'},
  '32801':{city:'Orlando',state:'FL',county:'Orange'},'32803':{city:'Orlando',state:'FL',county:'Orange'},
  '30301':{city:'Atlanta',state:'GA',county:'Fulton'},'30309':{city:'Atlanta',state:'GA',county:'Fulton'},
  '30318':{city:'Atlanta',state:'GA',county:'Fulton'},'30303':{city:'Atlanta',state:'GA',county:'Fulton'},
  '30030':{city:'Decatur',state:'GA',county:'DeKalb'},'30032':{city:'Decatur',state:'GA',county:'DeKalb'},
  '75201':{city:'Dallas',state:'TX',county:'Dallas'},'75202':{city:'Dallas',state:'TX',county:'Dallas'},
  '77001':{city:'Houston',state:'TX',county:'Harris'},'77002':{city:'Houston',state:'TX',county:'Harris'},
  '10001':{city:'New York',state:'NY',county:'New York'},'10016':{city:'New York',state:'NY',county:'New York'},
  '90001':{city:'Los Angeles',state:'CA',county:'Los Angeles'},'60601':{city:'Chicago',state:'IL',county:'Cook'}
};
function nfpZipLookup(zipValue, cityId, stateId, countyId) {
  var zip = (typeof zipValue === 'object') ? zipValue.value.trim() : zipValue.trim();
  var data = NFP_ZIP_MAP[zip];
  if (!data && zip.length >= 3) {
    var prefix = zip.substring(0,3);
    var prefixMap = {'331':'Miami','330':'Fort Lauderdale','303':'Atlanta','300':'Decatur','770':'Houston','750':'Dallas','334':'West Palm Beach','336':'Tampa','328':'Orlando'};
    var stateMap = {'331':'FL','330':'FL','303':'GA','300':'GA','770':'TX','750':'TX','334':'FL','336':'FL','328':'FL'};
    var countyMap = {'331':'Miami-Dade','330':'Broward','303':'Fulton','300':'DeKalb','770':'Harris','750':'Dallas','334':'Palm Beach','336':'Hillsborough','328':'Orange'};
    if (prefixMap[prefix]) data = {city:prefixMap[prefix],state:stateMap[prefix],county:countyMap[prefix]};
  }
  var cityEl = cityId ? document.getElementById(cityId) : null;
  var stateEl = stateId ? document.getElementById(stateId) : null;
  var countyEl = countyId ? document.getElementById(countyId) : null;
  if (cityEl) cityEl.value = data ? data.city : '';
  if (stateEl) stateEl.value = data ? data.state : '';
  if (countyEl) countyEl.value = data ? data.county : '';
  return data || null;
}

// ═══════════════════════════════════════════════════════
// PAGE NAVIGATION (Next/Previous in same portal)
// ═══════════════════════════════════════════════════════
var NAV_MAPS = {
  'agent': ['dashboard.html','leads.html','lead-detail.html','campaigns.html','bob.html','action-items.html','soa-form.html','enrollment.html','pqat.html','plan-recommendation.html','enrollment-status.html','hra-management.html','member-profile.html','commissions.html','payments.html','payment-preferences.html','documents.html','notifications.html','profile.html','onboarding.html','onboarding-form.html','training-exam.html','my-hierarchy.html'],
  'admin': ['dashboard.html','users.html','roles.html','hierarchy.html','carrier-setup.html','plan-catalog.html','commission-rules.html','campaigns.html','templates.html','training-admin.html','compliance-rules.html','document-lifecycle.html','integrations.html','feature-toggles.html','auth-config.html','monitoring.html','notifications-config.html','master-data.html','reports.html','exceptions.html','nipr-alerts.html','agent-feed.html','agent-lifecycle.html','access-restrictions.html','onboarding-docs-config.html','module-summaries.html'],
  'enrollment-ops': ['dashboard.html','processing-hub.html','compliance-tracker.html','csnp-review.html','document-repository.html','id-cards.html'],
  'finance': ['ach-nacha.html','banking-gap.html','batch-detail.html','batch-review.html','batches.html','bob-ledger.html','calc-audit.html','calc-engine.html','chargebacks.html','commission-admin.html','commission-config.html','dashboard.html','disputes.html','hra-review.html','patient-activation-fees.html','reconciliation.html','remittance.html','reports.html','state-reporting.html'],
  'member': ['dashboard.html','dtc-enrollment.html'],
  'compliance': ['audit-trail.html','compliance-hold.html','export-panel.html','reactivation.html'],
  'agency-admin': ['action-items.html','agents.html','bob.html','bulletin-board.html','campaigns.html','commissions.html','dashboard.html','hierarchy-view.html','invitations.html','leads.html','member-profile.html','onboarding-cases.html','soa-management.html'],
  'agency-onboarding': ['add-agent.html','agency-admin-setup.html','create-agency.html','direct-contracting.html','genesis-integration.html','incentive-tracking.html','intake-form.html','review-queue.html','tfn-mapping.html']
};

function getPortalAndPage() {
  var path = window.location.pathname.replace(/\\/g, '/');
  var parts = path.split('/');
  var file = parts[parts.length - 1];
  var folder = parts[parts.length - 2];
  return { folder: folder, file: file };
}

function navNext() {
  var info = getPortalAndPage();
  var pages = NAV_MAPS[info.folder];
  if (!pages) { history.forward(); return; }
  var idx = pages.indexOf(info.file);
  if (idx >= 0 && idx < pages.length - 1) {
    window.location.href = pages[idx + 1];
  } else {
    showToast('You are on the last page of this section', 'info');
  }
}

function navPrev() {
  var info = getPortalAndPage();
  var pages = NAV_MAPS[info.folder];
  if (!pages) { history.back(); return; }
  var idx = pages.indexOf(info.file);
  if (idx > 0) {
    window.location.href = pages[idx - 1];
  } else {
    history.back();
  }
}

// ═══════════════════════════════════════════════════════
// SIMULATED ACTIONS (replaces alert() calls)
// ═══════════════════════════════════════════════════════
function nfpSave(what) {
  showToast((what || 'Changes') + ' saved successfully', 'success');
}

function nfpSubmit(what) {
  showToast((what || 'Form') + ' submitted successfully', 'success');
}

function nfpExport(what) {
  showToast((what || 'Report') + ' exported - download starting...', 'info');
}

function nfpApprove(what) {
  showToast((what || 'Item') + ' approved successfully', 'success');
}

function nfpReject(what) {
  showToast((what || 'Item') + ' has been rejected', 'warning');
}

function nfpDelete(what) {
  if (confirm('Are you sure you want to delete ' + (what || 'this item') + '?')) {
    showToast((what || 'Item') + ' deleted', 'warning');
    return true;
  }
  return false;
}

function nfpSend(what) {
  showToast((what || 'Message') + ' sent successfully', 'success');
}

function nfpAction(message, type) {
  showToast(message, type || 'success');
}

// ═══════════════════════════════════════════════════════
// AUTO-WIRE: Fix page-nav-bar buttons on load
// ═══════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', function() {
  // Fix page-nav-bar Back/Next buttons
  var navBar = document.querySelector('.page-nav-bar');
  if (navBar) {
    var buttons = navBar.querySelectorAll('button');
    buttons.forEach(function(btn) {
      if (btn.textContent.trim().indexOf('Back') >= 0 || btn.innerHTML.indexOf('fa-arrow-left') >= 0) {
        btn.onclick = function() { navPrev(); };
      }
      if (btn.textContent.trim().indexOf('Next') >= 0 || btn.innerHTML.indexOf('fa-arrow-right') >= 0) {
        btn.onclick = function() { navNext(); };
      }
    });
  }

  // Auto-wire ALL buttons without onclick handlers
  document.querySelectorAll('button').forEach(function(btn) {
    // Skip buttons that already have handlers
    if (btn.onclick || btn.getAttribute('onclick') || btn.type === 'submit') return;
    // Skip buttons inside training-exam (handled by exam JS)
    if (btn.closest('#exam-nav-bar') || btn.closest('.exam-page')) return;
    
    var text = btn.textContent.trim().toLowerCase();
    var icon = btn.querySelector('i');
    var iconClass = icon ? icon.className : '';
    
    var action = null;
    
    // Determine action based on text or icon
    if (text.match(/save|update/)) { action = function() { nfpSave('Changes'); }; }
    else if (text.match(/submit|send|resend|create|add|invite|provision/)) { action = function() { nfpSubmit('Request'); }; }
    else if (text.match(/export|download/) || iconClass.match(/fa-download|fa-file-export/)) { action = function() { nfpExport('Data'); }; }
    else if (text.match(/approve|confirm|accept|complete|verify/)) { action = function() { nfpApprove('Item'); }; }
    else if (text.match(/reject|deny|cancel|remove|delete|revoke|terminate/)) { action = function() { nfpReject('Item'); }; }
    else if (text.match(/filter|search|find|apply|lookup/) || iconClass.match(/fa-filter|fa-search/)) { action = function() { showToast('Filters applied', 'info'); }; }
    else if (text.match(/refresh|reload|sync|retry/) || iconClass.match(/fa-sync/)) { action = function() { showToast('Data refreshed', 'info'); }; }
    else if (text.match(/upload/) || iconClass.match(/fa-upload/)) { action = function() { showToast('Upload initiated', 'info'); }; }
    else if (text.match(/print/) || iconClass.match(/fa-print/)) { action = function() { window.print(); }; }
    else if (text.match(/view|open|detail|expand/) || iconClass.match(/fa-eye|fa-external/)) { action = function() { showToast('Opening detail view', 'info'); }; }
    else if (text.match(/edit|modify|change/) || iconClass.match(/fa-edit|fa-pen/)) { action = function() { showToast('Edit mode enabled', 'info'); }; }
    else if (text.match(/copy|clone|duplicate/)) { action = function() { showToast('Copied to clipboard', 'success'); }; }
    else if (text.match(/assign|reassign|transfer/)) { action = function() { showToast('Reassignment complete', 'success'); }; }
    else if (text.match(/remind|notify/) || iconClass.match(/fa-bell/)) { action = function() { nfpSend('Reminder'); }; }
    else if (text.match(/renew/)) { action = function() { showToast('Renewal initiated', 'info'); }; }
    else if (text.match(/prev|back/) || iconClass.match(/fa-arrow-left|fa-chevron-left/)) { action = function() { showToast('Previous page', 'info'); }; }
    else if (text.match(/next|forward/) || iconClass.match(/fa-arrow-right|fa-chevron-right/)) { action = function() { showToast('Next page', 'info'); }; }
    else if (iconClass.match(/fa-file-pdf/)) { action = function() { nfpExport('PDF Document'); }; }
    else if (iconClass.match(/fa-paper-plane/)) { action = function() { nfpSend('Message'); }; }
    else if (iconClass.match(/fa-save/)) { action = function() { nfpSave('Changes'); }; }
    else if (iconClass.match(/fa-plus/)) { action = function() { nfpSubmit('New item created'); }; }
    else if (iconClass.match(/fa-trash|fa-times/)) { action = function() { nfpReject('Item'); }; }
    else { action = function() { showToast('Action completed', 'success'); }; }
    
    if (action) {
      btn.addEventListener('click', action);
    }
  });
});

// ═══════════════════════════════════════════════════════
// MODAL HELPERS
// ═══════════════════════════════════════════════════════
function nfpCloseModal(id) {
  var modal = document.getElementById(id);
  if (modal) modal.style.display = 'none';
}

function nfpOpenModal(id) {
  var modal = document.getElementById(id);
  if (modal) modal.style.display = 'flex';
}

// ═══════════════════════════════════════════════════════
// TAB SWITCHING HELPER
// ═══════════════════════════════════════════════════════
function nfpSwitchTab(tabGroupId, activeIdx) {
  var group = document.getElementById(tabGroupId);
  if (!group) return;
  var tabs = group.querySelectorAll('[data-tab]');
  var panes = group.querySelectorAll('[data-tab-pane]');
  tabs.forEach(function(t, i) {
    t.classList.toggle('active', i === activeIdx);
  });
  panes.forEach(function(p, i) {
    p.style.display = (i === activeIdx) ? 'block' : 'none';
  });
}

// ═══════════════════════════════════════════════════════
// MOBILE SIDEBAR TOGGLE (PWA Responsive)
// ═══════════════════════════════════════════════════════
(function() {
  var sidebar = document.querySelector('.sidebar');
  if (!sidebar) return;

  // Create toggle button
  var toggleBtn = document.createElement('button');
  toggleBtn.className = 'sidebar-toggle';
  toggleBtn.setAttribute('aria-label', 'Toggle menu');
  toggleBtn.innerHTML = '<i class="fas fa-bars"></i>';
  document.body.appendChild(toggleBtn);

  // Create overlay
  var overlay = document.createElement('div');
  overlay.className = 'sidebar-overlay';
  document.body.appendChild(overlay);

  function openSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('active');
    toggleBtn.innerHTML = '<i class="fas fa-times"></i>';
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
    toggleBtn.innerHTML = '<i class="fas fa-bars"></i>';
  }

  toggleBtn.addEventListener('click', function() {
    if (sidebar.classList.contains('open')) {
      closeSidebar();
    } else {
      openSidebar();
    }
  });

  overlay.addEventListener('click', closeSidebar);

  // Close sidebar on navigation (link click)
  sidebar.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      if (window.innerWidth <= 768) closeSidebar();
    });
  });

  // Close sidebar on resize to desktop
  window.addEventListener('resize', function() {
    if (window.innerWidth > 768) closeSidebar();
  });
})();

// ═══════════════════════════════════════════════════════
// AUTO-PAGINATION FOR LISTING TABLES (10 rows per page)
// Call window.nfpPaginateTable(tableOrSelector) after
// dynamically filling a tbody so pagination refreshes.
// ═══════════════════════════════════════════════════════
(function() {
  var ROWS_PER_PAGE = 10;

  function getMatchRows(tbody) {
    return Array.prototype.slice.call(tbody.querySelectorAll('tr')).filter(function(row) {
      // Filter-excluded rows stay out of paging (data-pg-hide="1")
      return row.getAttribute('data-pg-hide') !== '1';
    });
  }

  function hideFilteredRows(tbody) {
    Array.prototype.slice.call(tbody.querySelectorAll('tr')).forEach(function(row) {
      if (row.getAttribute('data-pg-hide') === '1') {
        row.style.display = 'none';
        row.removeAttribute('data-pg-paged');
      }
    });
  }

  function resetPagedRows(tbody) {
    // Only clear display that THIS paginator previously set
    Array.prototype.slice.call(tbody.querySelectorAll('tr[data-pg-paged="1"]')).forEach(function(row) {
      row.style.display = '';
      row.removeAttribute('data-pg-paged');
    });
  }

  function ensurePager(table) {
    var wrapper = table.closest('.table-wrap') || table.closest('.card-body') || table.parentNode;
    var existing = null;
    if (wrapper) {
      existing = wrapper.querySelector(':scope > .nfp-pagination');
    }
    if (!existing && table.nextElementSibling && table.nextElementSibling.classList && table.nextElementSibling.classList.contains('nfp-pagination')) {
      existing = table.nextElementSibling;
    }
    if (existing) return existing;

    var pgBar = document.createElement('div');
    pgBar.className = 'nfp-pagination';
    if (wrapper && wrapper !== table.parentNode) {
      wrapper.appendChild(pgBar);
    } else if (table.parentNode) {
      table.parentNode.insertBefore(pgBar, table.nextSibling);
    }
    return pgBar;
  }

  function clearPager(table) {
    var wrapper = table.closest('.table-wrap') || table.closest('.card-body') || table.parentNode;
    if (wrapper) {
      wrapper.querySelectorAll(':scope > .nfp-pagination').forEach(function(el) { el.remove(); });
    }
    if (table.nextElementSibling && table.nextElementSibling.classList && table.nextElementSibling.classList.contains('nfp-pagination')) {
      table.nextElementSibling.remove();
    }
  }

  function nfpPaginateTable(tableOrSelector) {
    var table = typeof tableOrSelector === 'string'
      ? document.querySelector(tableOrSelector)
      : tableOrSelector;
    if (!table || !table.tagName || table.tagName.toLowerCase() !== 'table') return;

    if (table.closest('[data-no-paginate]')) return;
    if (table.id && document.querySelector('[data-paginate-skip="' + table.id + '"]')) return;
    if (!(table.classList.contains('tbl') || table.classList.contains('table'))) return;

    var tbody = table.querySelector('tbody');
    if (!tbody) return;

    // Drop prior pager so refresh after filter/render stays in sync
    if (table._nfpPagerBound && table._nfpPagerEl) {
      try { table._nfpPagerEl.removeEventListener('click', table._nfpPagerBound); } catch (e) {}
    }
    clearPager(table);

    // Preserve page-owned display (empty-state / URL filters). Only undo our prior paging.
    resetPagedRows(tbody);
    hideFilteredRows(tbody);

    var rows = getMatchRows(tbody);

    if (rows.length <= ROWS_PER_PAGE) {
      // Matching rows stay visible; filtered rows stay hidden via hideFilteredRows
      rows.forEach(function(row) {
        row.style.display = '';
        row.removeAttribute('data-pg-paged');
      });
      table._nfpPagerBound = null;
      table._nfpPagerEl = null;
      return;
    }

    var totalRows = rows.length;
    var totalPages = Math.ceil(totalRows / ROWS_PER_PAGE);
    var currentPage = 1;
    var pgBar = ensurePager(table);

    function renderPagination() {
      var start = (currentPage - 1) * ROWS_PER_PAGE + 1;
      var end = Math.min(currentPage * ROWS_PER_PAGE, totalRows);
      var html = '<span class="pg-info">Showing ' + start + '-' + end + ' of ' + totalRows + '</span>';
      html += '<span class="pg-controls">';
      html += '<span class="pg-btn' + (currentPage === 1 ? ' disabled' : '') + '" data-pg="prev"><i class="fas fa-chevron-left"></i></span>';
      var startPage = Math.max(1, currentPage - 2);
      var endPage = Math.min(totalPages, startPage + 4);
      if (endPage - startPage < 4) startPage = Math.max(1, endPage - 4);
      for (var i = startPage; i <= endPage; i++) {
        html += '<span class="pg-btn' + (i === currentPage ? ' active' : '') + '" data-pg="' + i + '">' + i + '</span>';
      }
      html += '<span class="pg-btn' + (currentPage === totalPages ? ' disabled' : '') + '" data-pg="next"><i class="fas fa-chevron-right"></i></span>';
      html += '</span>';
      pgBar.innerHTML = html;
    }

    function showPage(page) {
      currentPage = page;
      var start = (page - 1) * ROWS_PER_PAGE;
      var end = start + ROWS_PER_PAGE;
      rows.forEach(function(row, idx) {
        if (idx >= start && idx < end) {
          row.style.display = '';
          row.removeAttribute('data-pg-paged');
        } else {
          row.style.display = 'none';
          row.setAttribute('data-pg-paged', '1');
        }
      });
      hideFilteredRows(tbody);
      renderPagination();
    }

    function onPagerClick(e) {
      var btn = e.target.closest('.pg-btn');
      if (!btn || btn.classList.contains('disabled') || btn.classList.contains('active')) return;
      var pg = btn.getAttribute('data-pg');
      if (pg === 'prev') showPage(currentPage - 1);
      else if (pg === 'next') showPage(currentPage + 1);
      else showPage(parseInt(pg, 10));
    }

    pgBar.addEventListener('click', onPagerClick);
    table._nfpPagerBound = onPagerClick;
    table._nfpPagerEl = pgBar;
    showPage(1);
  }

  function nfpPaginateAllTables() {
    document.querySelectorAll('table.tbl, table.table').forEach(function(table) {
      nfpPaginateTable(table);
    });
  }

  window.nfpPaginateTable = nfpPaginateTable;
  window.nfpPaginateAllTables = nfpPaginateAllTables;

  document.addEventListener('DOMContentLoaded', function() {
    nfpPaginateAllTables();
    // Catch tables filled by page scripts shortly after load
    setTimeout(nfpPaginateAllTables, 0);
    setTimeout(nfpPaginateAllTables, 250);
  });
})();

// ═══════════════════════════════════════════════════════
// EXPORT TABLE TO EXCEL (CSV download)
// ═══════════════════════════════════════════════════════
function exportTableToExcel(tableId, filename) {
  var table = document.getElementById(tableId);
  if (!table) { showToast('Table not found.', 'error'); return; }
  var rows = table.querySelectorAll('tr');
  var csv = [];
  function isActionColumn(col) {
    if (!col) return false;
    if (col.classList && col.classList.contains('col-actions')) return true;
    if (col.getAttribute && col.getAttribute('data-col') === 'actions') return true;
    if (col.querySelector && col.querySelector('button, .action-btns, .nfp-action-menu')) return true;
    var label = String(col.textContent || '').replace(/\u2060/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
    return label === 'actions' || label === 'action';
  }
  rows.forEach(function(row) {
    var cols = row.querySelectorAll('th, td');
    var rowData = [];
    cols.forEach(function(col) {
      // Skip action columns whether they are first, last, or marked explicitly.
      if (isActionColumn(col)) return;
      var text = col.innerText
        .replace(/\u2060/g, '')
        .replace(/"/g, '""')
        .replace(/\n/g, ' ')
        .trim();
      rowData.push('"' + text + '"');
    });
    csv.push(rowData.join(','));
  });
  var csvContent = '\uFEFF' + csv.join('\n');
  var blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  var link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = (filename || 'export') + '_' + new Date().toISOString().slice(0, 10) + '.csv';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast('Exported "' + (filename || 'data') + '" to Excel (CSV).', 'success');
}

// ═══════════════════════════════════════════════════════
// PORTAL SWITCHER (shared landing for every NFP portal)
// Injects a sticky sidebar link back to portal/landing.html
// ═══════════════════════════════════════════════════════
(function applyNfpPortalSwitcher() {
  function asset(path) {
    var scripts = document.getElementsByTagName('script');
    for (var i = 0; i < scripts.length; i++) {
      var src = scripts[i].src || '';
      var m = src.match(/^(.*\/)assets\/nfp-actions\.js/i);
      if (m) return m[1] + path;
    }
    return '../' + path;
  }

  function ensureSwitcherStyles() {
    if (document.getElementById('nfp-switcher-style')) return;
    var style = document.createElement('style');
    style.id = 'nfp-switcher-style';
    style.textContent =
      '.nfp-switcher{flex-shrink:0;position:relative;z-index:5;padding:10px 8px 12px;margin:0;border-bottom:1px solid #e8eaed;background:#fff;isolation:isolate}' +
      '.nfp-switcher::before{content:"";position:absolute;inset:0;background:#fff;z-index:-1}' +
      '.nfp-switcher-ui{padding:8px 12px 12px;margin:0;border-bottom:1px solid #e8eaed;background:#fff}' +
      '.nfp-switcher-link{display:flex!important;align-items:center;gap:10px;padding:10px 12px!important;margin:0!important;border-radius:10px!important;border:1px solid rgba(23,126,113,.22)!important;background:linear-gradient(135deg,#f2faf7,#e8f2f1)!important;color:#0e4c44!important;font-size:13px!important;font-weight:700!important;text-decoration:none!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.8);position:relative;z-index:1}' +
      '.nfp-switcher-link:hover{background:linear-gradient(135deg,#e8f2f1,#dceeea)!important;border-color:rgba(23,126,113,.4)!important;color:#051917!important}' +
      '.nfp-switcher-link i{width:20px;margin-right:0!important;font-size:14px;color:#12655a;opacity:1!important}' +
      '.nfp-switcher-top{display:inline-flex!important}' +
      /* If an older sticky switcher is still inside a scrolling nav, keep content from showing through */
      '.sb-nav>.nfp-switcher,.ui-sidebar-nav>.nfp-switcher{position:sticky;top:0;z-index:6;background:#fff}' +
      '.ui-sidebar{overflow:hidden}' +
      '.ui-sidebar-nav{overflow-y:auto;min-height:0}';
    document.head.appendChild(style);
  }

  function buildSwitcher(extraClass) {
    var wrap = document.createElement('div');
    wrap.className = extraClass ? ('nfp-switcher ' + extraClass) : 'nfp-switcher';
    wrap.innerHTML =
      '<a class="nfp-switcher-link" href="' + asset('portal/landing.html') + '">' +
        '<i class="fas fa-th-large" aria-hidden="true"></i>' +
        '<span>Portal Switcher</span>' +
      '</a>';
    return wrap;
  }

  function hasDirectSwitcher(sidebar) {
    if (sidebar.querySelector('.nfp-switcher[data-nfp-switcher-static]')) return true;
    var kids = sidebar.children || [];
    for (var i = 0; i < kids.length; i++) {
      if (kids[i].classList && kids[i].classList.contains('nfp-switcher')) return true;
    }
    return false;
  }

  function placeOutsideScroll(sidebar, navSelector, extraClass) {
    if (!sidebar || sidebar.getAttribute('data-nfp-switcher') === '1') return;
    sidebar.setAttribute('data-nfp-switcher', '1');
    if (hasDirectSwitcher(sidebar)) return;

    var nav = sidebar.querySelector(navSelector);
    // Remove any switcher previously injected inside the scrolling nav
    if (nav) {
      var nested = nav.querySelectorAll('.nfp-switcher');
      for (var i = 0; i < nested.length; i++) {
        if (!nested[i].hasAttribute('data-nfp-switcher-static')) nested[i].parentNode.removeChild(nested[i]);
      }
    }

    var wrap = buildSwitcher(extraClass || '');
    if (nav && nav.parentNode === sidebar) {
      sidebar.insertBefore(wrap, nav);
    } else if (nav) {
      nav.insertBefore(wrap, nav.firstChild);
    } else {
      sidebar.appendChild(wrap);
    }
  }

  function run() {
    ensureSwitcherStyles();

    // Classic portal shell: keep switcher between brand and scrolling .sb-nav
    placeOutsideScroll(document.querySelector('nav.sidebar, .sidebar'), '.sb-nav');

    // Agent onboarding shell: between brand and .ui-sidebar-nav
    var uiSidebar = document.querySelector('aside.ui-sidebar, .ui-sidebar');
    if (uiSidebar) {
      var staticSwitcher = uiSidebar.querySelector('[data-nfp-switcher-static]');
      if (staticSwitcher && staticSwitcher.parentElement && staticSwitcher.parentElement.classList.contains('ui-sidebar-nav')) {
        // Move static switcher out of the scrolling nav so steps never bleed under it
        uiSidebar.setAttribute('data-nfp-switcher', '1');
        var uiNav = uiSidebar.querySelector('.ui-sidebar-nav');
        if (uiNav) uiSidebar.insertBefore(staticSwitcher, uiNav);
      } else {
        placeOutsideScroll(uiSidebar, '.ui-sidebar-nav', 'nfp-switcher-ui');
      }
    }

    // Member register / DTC pages with only a top bar (no sidebar)
    var memberTop = document.querySelector('[data-nfp-member-top], .nfp-member-top');
    if (memberTop && memberTop.getAttribute('data-nfp-switcher') !== '1') {
      memberTop.setAttribute('data-nfp-switcher', '1');
      if (!memberTop.querySelector('.nfp-switcher-link')) {
        var topLink = document.createElement('a');
        topLink.className = 'nfp-switcher-link nfp-switcher-top';
        topLink.href = asset('portal/landing.html');
        topLink.innerHTML =
          '<i class="fas fa-th-large" aria-hidden="true"></i>' +
          '<span>Portal Switcher</span>';
        memberTop.appendChild(topLink);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();

// ═══════════════════════════════════════════════════════
// COBRAND PLACEMENT (landing-dashboard pattern)
// Sidebar top: AaNeel Ensure | Header right: user + EnrollAxis
// Sidebar foot: Powered by AaNeel
// ═══════════════════════════════════════════════════════
(function applyNfpCobrand() {
  function asset(path) {
    var scripts = document.getElementsByTagName('script');
    for (var i = 0; i < scripts.length; i++) {
      var src = scripts[i].src || '';
      var m = src.match(/^(.*\/)assets\/nfp-actions\.js/i);
      if (m) return m[1] + path;
    }
    return '../' + path;
  }

  function run() {
    var sidebar = document.querySelector('nav.sidebar, .sidebar');
    if (!sidebar || sidebar.getAttribute('data-nfp-cobrand') === '1') return;
    sidebar.setAttribute('data-nfp-cobrand', '1');

    var brandAssets = asset('assets/brand/');
    var ensureLogo = brandAssets + 'aaneel-ensure.png?v=2';
    var aaneelLogo = brandAssets + 'aaneel-logo.png?v=1';
    var eaLogo = brandAssets + 'enrollaxis-logo.png?v=2';

    var userName = '';
    var userRole = '';
    var userInitials = '';
    var portalLabel = '';

    var brand = sidebar.querySelector('.sb-brand');
    if (brand) {
      var portalEl = brand.querySelector('.portal');
      if (portalEl) {
        portalLabel = (portalEl.textContent || '').replace(/\s+/g, ' ').trim();
      }
      brand.innerHTML = '';
      var logo = document.createElement('img');
      logo.className = 'nfp-customer-logo';
      logo.src = ensureLogo;
      logo.alt = 'AaNeel Ensure';
      brand.appendChild(logo);
    }

    var foot = sidebar.querySelector('.sb-foot');
    var profileHref = '';
    var hadSidebarProfileLink = false;
    if (foot) {
      var nameEl = foot.querySelector('.sb-u-name');
      var roleEl = foot.querySelector('.sb-u-role');
      var avaEl = foot.querySelector('.sb-ava');
      var profileLink = foot.querySelector('a.sb-profile-link');
      if (nameEl) userName = (nameEl.textContent || '').trim();
      if (roleEl) userRole = (roleEl.textContent || '').trim();
      if (avaEl) userInitials = (avaEl.textContent || '').trim();
      if (profileLink) {
        profileHref = (profileLink.getAttribute('href') || '').trim();
        hadSidebarProfileLink = !!profileHref;
      }
      foot.innerHTML = '';
      // Only keep a sidebar My Profile link when the page already had one.
      if (hadSidebarProfileLink && profileHref) {
        var profileNav = document.createElement('a');
        profileNav.href = profileHref;
        profileNav.className = 'sb-profile-link nfp-sb-profile-link';
        profileNav.innerHTML =
          '<i class="fas fa-user-circle" style="font-size:18px;opacity:.9" aria-hidden="true"></i>' +
          '<span style="font-size:12px;font-weight:600">My Profile</span>' +
          '<i class="fas fa-chevron-right" style="margin-left:auto;font-size:10px;opacity:.6" aria-hidden="true"></i>';
        foot.appendChild(profileNav);
      }
      var powered = document.createElement('div');
      powered.className = 'nfp-powered-by';
      powered.innerHTML =
        '<span class="nfp-powered-by-label">Powered by</span>' +
        '<img class="nfp-powered-by-logo" src="' + aaneelLogo + '" alt="AaNeel">';
      foot.appendChild(powered);
    }

    // Agent portal pages still open My Profile from the top-bar chip
    // even when the sidebar tab is intentionally omitted.
    if (!profileHref) {
      var pathName = (location.pathname || '').replace(/\\/g, '/');
      if (/\/agent\//i.test(pathName)) {
        profileHref = 'profile.html';
      }
    }

    if (!userName && portalLabel) userName = portalLabel;
    if (!userInitials && userName) {
      userInitials = userName.split(/\s+/).map(function (p) { return p.charAt(0); }).join('').slice(0, 2).toUpperCase();
    }
    if (!userRole && portalLabel && portalLabel !== userName) userRole = portalLabel;

    var topbar = document.querySelector('.main > .topbar, .topbar');
    if (!topbar) return;

    topbar.querySelectorAll('.brand-top-left').forEach(function (el) {
      el.remove();
    });

    if (topbar.querySelector('.nfp-topbar-end')) return;

    var logoutBtn = null;
    topbar.querySelectorAll('a.tb-btn, button.tb-btn, a[title], button[title]').forEach(function (el) {
      if (logoutBtn) return;
      var title = (el.getAttribute('title') || '') + ' ' + (el.getAttribute('aria-label') || '');
      var hasIcon = !!el.querySelector('.fa-sign-out-alt, .fa-sign-out, .fa-arrow-right-from-bracket');
      if (hasIcon || /logout|sign\s*out/i.test(title)) logoutBtn = el;
    });

    var end = document.createElement('div');
    end.className = 'nfp-topbar-end';

    var user = document.createElement(profileHref ? 'a' : 'div');
    user.className = 'nfp-topbar-user';
    if (profileHref) {
      user.href = profileHref;
      user.setAttribute('title', 'My Profile');
    }
    user.innerHTML =
      '<span class="nfp-topbar-user-ava" aria-hidden="true">' + (userInitials || 'U') + '</span>' +
      '<span class="nfp-topbar-user-meta">' +
        '<span class="nfp-topbar-user-name">' + (userName || 'User') + '</span>' +
        (userRole ? '<span class="nfp-topbar-user-role">' + userRole + '</span>' : '') +
      '</span>';
    end.appendChild(user);

    // Order: avatar/name -> logout -> EnrollAxis logo
    if (logoutBtn) {
      logoutBtn.classList.add('nfp-topbar-logout');
      end.appendChild(logoutBtn);
    }

    var product = document.createElement('div');
    product.className = 'nfp-header-product';
    product.innerHTML =
      '<img class="nfp-header-product-logo" src="' + eaLogo + '" alt="EnrollAxis">' +
      '<p class="nfp-header-product-ver">Version 0.1</p>';
    end.appendChild(product);

    topbar.appendChild(end);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();

// ═══════════════════════════════════════════════════════
// PAGE FOOTER (agent onboarding ui-page-footer pattern)
// Replace green EnrollAxis Inc / contract-renewal bars with
// the light Last Updated | Copyright footer used in onboarding.
// ═══════════════════════════════════════════════════════
(function applyNfpPageFooter() {
  function isLegacyPortalFooter(el) {
    if (!el || el.tagName !== 'FOOTER') return false;
    if (el.classList.contains('ui-page-footer') || el.classList.contains('nfp-page-footer')) return false;
    if (el.getAttribute('data-nfp-page-footer') === '1') return false;
    var text = (el.textContent || '').replace(/\s+/g, ' ');
    var style = (el.getAttribute('style') || '').toLowerCase();
    var looksGreen =
      /background\s*:\s*#(0{2}2624|0e4c44|0d0e0e|004d40|0f6a62|002624)/i.test(style) ||
      /background\s*:\s*#0[0-9a-f]{5}/i.test(style);
    var looksCopyright =
      /EnrollAxis,\s*Inc/i.test(text) ||
      /contract renewal/i.test(text) ||
      (/Last Updated/i.test(text) && /Copyright/i.test(text));
    return looksCopyright || (looksGreen && /EnrollAxis/i.test(text));
  }

  function formatUpdated(raw) {
    if (!raw) return '05/28/2026';
    var m = String(raw).match(/(\d{1,2})\D+(\d{1,2})\D+(\d{4})/);
    if (!m) return '05/28/2026';
    var mm = ('0' + m[1]).slice(-2);
    var dd = ('0' + m[2]).slice(-2);
    return mm + '/' + dd + '/' + m[3];
  }

  function run() {
    var footers = Array.prototype.slice.call(document.querySelectorAll('footer'));
    footers.forEach(function (footer) {
      if (!isLegacyPortalFooter(footer)) return;

      var text = (footer.textContent || '').replace(/\s+/g, ' ');
      var dateMatch = text.match(/Last Updated:\s*([0-9]{1,2}[^|]*?[0-9]{4})/i);
      var updated = formatUpdated(dateMatch && dateMatch[1]);

      footer.removeAttribute('style');
      footer.className = 'ui-page-footer';
      footer.setAttribute('data-nfp-page-footer', '1');
      footer.innerHTML =
        'Last Updated: ' + updated + ' &nbsp;|&nbsp; Copyright © 2026 EnrollAxis';

      var main = document.querySelector('.main');
      if (main && !main.contains(footer)) {
        main.appendChild(footer);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();

// ═══════════════════════════════════════════════════════
// GRID DATE NOWRAP (responsive)
// Mark table/grid cells whose visible text is a date so
// MM/DD/YYYY stays on one line on small screens.
// ═══════════════════════════════════════════════════════
(function applyNfpDateNowrap() {
  var DATE_TEXT_RE = /^\d{1,2}\/\d{1,2}\/\d{4}(?:\s+\d{1,2}:\d{2}(?::\d{2})?(?:\s*[AP]M)?)?$/i;
  var STYLE_ID = 'nfp-date-nowrap-style';

  function ensureStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent =
      '.date-nowrap,td.date-nowrap,th.date-nowrap{white-space:nowrap!important}' +
      '.table-wrap,.table-responsive,.ui-table-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch}';
    document.head.appendChild(style);
  }

  function cellText(el) {
    return String(el.textContent || '')
      .replace(/\u2060/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function shouldNowrap(el) {
    if (!el || el.nodeType !== 1) return false;
    var tag = el.tagName;
    if (tag !== 'TD' && tag !== 'TH') {
      if (!(el.closest && el.closest('table, .tbl, .table, [role="grid"], .data-grid'))) return false;
      if (tag !== 'DIV' && tag !== 'SPAN' && tag !== 'TIME') return false;
    }
    var text = cellText(el);
    if (!text || text.length > 28) return false;
    return DATE_TEXT_RE.test(text);
  }

  function ensureScrollParent(el) {
    var table = el.closest && el.closest('table');
    if (!table) return;
    var parent = table.parentElement;
    if (!parent) return;
    if (parent.classList.contains('table-wrap') || parent.classList.contains('table-responsive') || parent.classList.contains('ui-table-wrap')) return;
    var style = window.getComputedStyle ? window.getComputedStyle(parent) : null;
    var overflowX = style ? style.overflowX : parent.style.overflowX;
    if (overflowX === 'auto' || overflowX === 'scroll') return;
    parent.classList.add('table-wrap');
    if (!parent.style.overflowX) parent.style.overflowX = 'auto';
  }

  function mark(el) {
    if (!shouldNowrap(el)) return;
    if (!el.classList.contains('date-nowrap')) el.classList.add('date-nowrap');
    if (el.style && el.style.whiteSpace !== 'nowrap') el.style.whiteSpace = 'nowrap';
    ensureScrollParent(el);
  }

  function scan(root) {
    var scope = root && root.querySelectorAll ? root : document;
    var nodes = scope.querySelectorAll('td, th, table div, table span, table time, [role="grid"] div, [role="grid"] span');
    for (var i = 0; i < nodes.length; i++) mark(nodes[i]);
    if (root && root.nodeType === 1 && (root.matches && root.matches('td, th, div, span, time'))) mark(root);
  }

  function run() {
    ensureStyle();
    scan(document);

    if (typeof MutationObserver === 'undefined') return;
    var obs = new MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var m = mutations[i];
        if (m.type === 'characterData' && m.target && m.target.parentElement) {
          mark(m.target.parentElement.closest('td, th, div, span, time') || m.target.parentElement);
          continue;
        }
        if (!m.addedNodes) continue;
        for (var j = 0; j < m.addedNodes.length; j++) {
          var n = m.addedNodes[j];
          if (n.nodeType !== 1) continue;
          scan(n);
          mark(n);
        }
      }
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();

