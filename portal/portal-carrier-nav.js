/**
 * Carrier landing - thematic menus as expand-in-place accordion (no drill-down).
 */
(function () {
  var navRoot = document.getElementById("navPortals");
  if (!navRoot) return;

  var ADMIN = "../admin/";
  var BROKER = "../broker-support/";
  var SALES = "../sales-leadership/";
  var FINANCE = "../finance/";
  var ENROLL = "../enrollment-ops/";
  var COMPLY = "../compliance/";

  function item(href, icon, label, opts) {
    opts = opts || {};
    return {
      type: "link",
      href: href,
      icon: icon,
      label: label,
      badge: opts.badge || null,
      active: !!opts.active
    };
  }

  function group(icon, label, children) {
    return { type: "group", icon: icon, label: label, children: children || [] };
  }

  var MENUS = {
    "agent-producer": {
      title: "Agent & Producer",
      icon: "fa-id-card",
      items: [
        item(ADMIN + "agents.html", "fa-id-card", "Agent Management"),
        item(ADMIN + "agent-invitations.html", "fa-paper-plane", "Agent Invitations"),
        item(ADMIN + "onboarding-cases.html", "fa-folder-open", "Onboarding Cases"),
        item(ADMIN + "hierarchy.html", "fa-sitemap", "Producer Hierarchy"),
        item(ADMIN + "recredentialing.html", "fa-sync-alt", "Annual Re-Credentialing", { badge: "5" }),
        item(ADMIN + "agent-feed.html", "fa-rss", "Daily Agent Feed"),
        item(ADMIN + "agency-details.html", "fa-building", "Agency Details"),
        item(BROKER + "agent-lookup.html", "fa-search", "Agent Lookup"),
        item(BROKER + "agent-lifecycle.html", "fa-user-shield", "Agent Lifecycle"),
        item(BROKER + "onboarding-queue.html", "fa-user-clock", "Onboarding Queue", { badge: "12" }),
        item(BROKER + "activation-queue.html", "fa-check-circle", "Activation Status"),
        item(BROKER + "invitations.html", "fa-envelope-open-text", "Invitations"),
        item(SALES + "top-producers.html", "fa-trophy", "Top Producers"),
        item(SALES + "network-health.html", "fa-heartbeat", "Agent Network Health"),
        item(SALES + "active-agents.html", "fa-user-check", "Active Agents"),
        item(SALES + "hierarchy-view.html", "fa-sitemap", "Hierarchy View"),
        item(COMPLY + "compliance-hold.html", "fa-pause-circle", "Compliance Holds"),
        item(COMPLY + "reactivation.html", "fa-undo", "Reactivation"),
        item(COMPLY + "onboarding-review.html", "fa-clipboard-check", "Onboarding Review")
      ]
    },
    "members-leads": {
      title: "Members & Leads",
      icon: "fa-users",
      items: [
        item(ADMIN + "leads.html", "fa-users", "Leads & Assignment"),
        item(SALES + "leads.html", "fa-address-book", "View Leads"),
        item(SALES + "leads.html#assign", "fa-user-tag", "Assign Leads"),
        item(SALES + "lead-performance.html", "fa-phone-volume", "Lead Performance"),
        item(BROKER + "member-inquiry.html", "fa-id-card", "Member Inquiry"),
        item(SALES + "enrollment-trends.html", "fa-chart-area", "Enrollment Details"),
        item(SALES + "geographic-insights.html", "fa-map-marked-alt", "Geographic Insights"),
        item(SALES + "patient-activation.html", "fa-hand-holding-heart", "Patient Activation"),
        item(ENROLL + "document-repository.html", "fa-folder-open", "Document Repository"),
        item(ENROLL + "id-cards.html", "fa-id-card", "ID Cards")
      ]
    },
    "commissions-finance": {
      title: "Commissions & Finance",
      icon: "fa-dollar-sign",
      items: [
        item(ADMIN + "commission-rules.html", "fa-cogs", "Commission Rules"),
        item(ADMIN + "commission-approval.html", "fa-check-circle", "Commission Approval"),
        item(FINANCE + "calc-engine.html", "fa-calculator", "Calculation Engine"),
        item(FINANCE + "run-history.html", "fa-history", "Run History"),
        item(FINANCE + "commission-config.html", "fa-sliders-h", "Configuration"),
        item(FINANCE + "banking-gap.html", "fa-university", "Banking Holds"),
        item(FINANCE + "missing-npn.html", "fa-id-badge", "Missing NPN"),
        item(FINANCE + "missing-cms-data.html", "fa-database", "Missing CMS Data"),
        item(FINANCE + "compliance-holds.html", "fa-shield-alt", "Compliance Holds"),
        item(FINANCE + "chargebacks.html", "fa-undo", "Chargebacks"),
        item(FINANCE + "hra-review.html", "fa-clipboard-check", "HRA Incentive Review"),
        item(FINANCE + "manual-adjustments.html", "fa-edit", "Manual Adjustments"),
        item(FINANCE + "batch-review.html", "fa-search-dollar", "Review Batch"),
        item(FINANCE + "ach-nacha.html", "fa-university", "Generate ACH / Checks"),
        item(FINANCE + "batches.html", "fa-credit-card", "Release Payments"),
        item(FINANCE + "remittance.html", "fa-receipt", "Payment History"),
        item(FINANCE + "reconciliation.html", "fa-balance-scale", "Reconciliation"),
        item(FINANCE + "bob-ledger.html", "fa-book", "Book of Business"),
        item(FINANCE + "disputes.html", "fa-gavel", "Dispute Queue"),
        item(FINANCE + "reports.html", "fa-chart-bar", "Finance Reports"),
        item(FINANCE + "calc-audit.html", "fa-fingerprint", "Audit Trail"),
        item(BROKER + "commission-inquiries.html", "fa-dollar-sign", "Commission Inquiries"),
        item(SALES + "commission-trends.html", "fa-dollar-sign", "Commission Trends"),
        item(SALES + "cost-distribution.html", "fa-balance-scale", "Cost of Distribution")
      ]
    },
    "training-compliance": {
      title: "Training & Compliance",
      icon: "fa-graduation-cap",
      items: [
        group("fa-graduation-cap", "Training Management", [
          item(ADMIN + "training-admin.html", "fa-chart-line", "Training Package"),
          item(ADMIN + "training-package-create.html", "fa-plus-circle", "Create Training Package"),
          item(ADMIN + "agent-training-progress.html", "fa-user-graduate", "Agent Training Progress"),
          item(COMPLY + "training-tracker.html", "fa-graduation-cap", "Training Tracker")
        ]),
        item(BROKER + "nipr-alerts.html", "fa-bell", "NIPR Alerts", { badge: "5" }),
        item(BROKER + "ahip-renewals.html", "fa-certificate", "AHIP Renewals"),
        item(BROKER + "state-appointments.html", "fa-map-marker-alt", "State Appointments"),
        item(BROKER + "compliance-holds.html", "fa-ban", "Compliance Holds"),
        item(BROKER + "override-approvals.html", "fa-unlock-alt", "Override Requests", { badge: "3" }),
        item(COMPLY + "override-queue.html", "fa-exclamation-circle", "Override Co-sign"),
        item(COMPLY + "soa-compliance.html", "fa-file-signature", "SOA Compliance"),
        item(COMPLY + "exclusion-monitoring.html", "fa-ban", "OIG/SAM Exclusions"),
        item(COMPLY + "analytics.html", "fa-chart-line", "Compliance Analytics"),
        item(COMPLY + "audit-trail.html", "fa-history", "Audit Trail"),
        item(COMPLY + "document-search.html", "fa-search", "Document Search"),
        item(COMPLY + "export-panel.html", "fa-file-export", "Export Panel"),
        item(COMPLY + "rules-config.html", "fa-cogs", "Rules Configuration")
      ]
    },
    "support-ops": {
      title: "Support Operations",
      icon: "fa-headset",
      items: [
        item(BROKER + "support-cases.html", "fa-inbox", "Support Cases", { badge: "34" }),
        item(BROKER + "sla-tracker.html", "fa-stopwatch", "SLA Tracker"),
        item(BROKER + "reports.html", "fa-chart-bar", "Support Reports"),
        item(ADMIN + "exceptions.html", "fa-exclamation-circle", "Exceptions & Disputes")
      ]
    },
    "sales-campaigns": {
      title: "Sales & Campaigns",
      icon: "fa-chart-line",
      items: [
        item(SALES + "agencies.html", "fa-building", "View Agencies"),
        item(SALES + "campaign-roi.html", "fa-bullseye", "Campaign ROI"),
        item(SALES + "reports.html", "fa-file-alt", "Scheduled Reports"),
        item(ADMIN + "reports.html", "fa-chart-bar", "Carrier Reports")
      ]
    },
    "enrollment-ops": {
      title: "Enrollment Ops",
      icon: "fa-clipboard-check",
      items: [
        item(ENROLL + "processing-hub.html", "fa-inbox", "Processing Hub"),
        item(ENROLL + "oec-intake.html", "fa-inbox", "OEC Intake Hub"),
        item(ENROLL + "csnp-review.html", "fa-heartbeat", "C-SNP Review"),
        item(ENROLL + "compliance-tracker.html", "fa-clock", "7-Day Compliance"),
        item(ENROLL + "audit-trail.html", "fa-history", "Audit Trail")
      ]
    },
    "system-config": {
      title: "System & Configuration",
      icon: "fa-cog",
      items: [
        group("fa-users-cog", "User Management", [
          item(ADMIN + "users.html", "fa-id-card", "User Details"),
          item(ADMIN + "roles.html", "fa-user-shield", "Roles & Permissions"),
          item(ADMIN + "feature-toggles.html", "fa-toggle-on", "Feature Toggles")
        ]),
        item(ADMIN + "plan-catalog.html", "fa-clipboard-list", "Plan Catalog"),
        item(ADMIN + "carrier-setup.html", "fa-hospital", "Carrier Profile Management"),
        item(ADMIN + "notifications-config.html", "fa-bell", "Notifications Config"),
        item(ADMIN + "templates.html", "fa-file-alt", "Document Templates"),
        item(ADMIN + "master-data.html", "fa-database", "Master Data"),
        item(ADMIN + "integrations.html", "fa-plug", "Integration Hub"),
        item(ADMIN + "audit-log.html", "fa-history", "Audit Log")
      ]
    }
  };

  var GROUP_ORDER = [
    "agent-producer",
    "members-leads",
    "commissions-finance",
    "training-compliance",
    "support-ops",
    "sales-campaigns",
    "enrollment-ops",
    "system-config"
  ];

  /*
   * Payer Admin allowlist from /admin/dashboard.html.
   * Keep existing accordion hierarchy; hide items/groups not in that sidebar.
   */
  var PAYER_ADMIN_PATHS = {
    "admin/agents.html": 1,
    "admin/agent-invitations.html": 1,
    "admin/onboarding-cases.html": 1,
    "admin/hierarchy.html": 1,
    "admin/recredentialing.html": 1,
    "admin/agent-feed.html": 1,
    "admin/agency-details.html": 1,
    "admin/leads.html": 1,
    "admin/commission-rules.html": 1,
    "admin/commission-approval.html": 1,
    "admin/training-admin.html": 1,
    "admin/training-package-create.html": 1,
    "admin/agent-training-progress.html": 1,
    "admin/exceptions.html": 1,
    "admin/reports.html": 1,
    "admin/users.html": 1,
    "admin/roles.html": 1,
    "admin/feature-toggles.html": 1,
    "admin/plan-catalog.html": 1,
    "admin/carrier-setup.html": 1,
    "admin/notifications-config.html": 1,
    "admin/templates.html": 1,
    "admin/master-data.html": 1,
    "admin/integrations.html": 1,
    "admin/audit-log.html": 1
  };

  function normalizeMenuPath(href) {
    try {
      var u = new URL(href, location.href);
      var parts = u.pathname.replace(/\\/g, "/").split("/").filter(Boolean);
      if (parts.length < 2) return "";
      return parts.slice(-2).join("/").toLowerCase();
    } catch (e) {
      return "";
    }
  }

  function isPayerAdminHref(href) {
    var key = normalizeMenuPath(href);
    return !!PAYER_ADMIN_PATHS[key];
  }

  function filterMenuItems(items) {
    var out = [];
    (items || []).forEach(function (entry) {
      if (entry.type === "group") {
        var children = filterMenuItems(entry.children || []);
        if (!children.length) return;
        out.push({
          type: "group",
          icon: entry.icon,
          label: entry.label,
          children: children
        });
        return;
      }
      if (isPayerAdminHref(entry.href)) out.push(entry);
    });
    return out;
  }

  function filterMenusForPayerAdmin() {
    GROUP_ORDER.forEach(function (key) {
      var menu = MENUS[key];
      if (!menu) return;
      menu.items = filterMenuItems(menu.items);
      if (!menu.items.length) delete MENUS[key];
    });
    GROUP_ORDER = GROUP_ORDER.filter(function (key) {
      return !!MENUS[key];
    });
  }

  function isPayerAdminSession() {
    try {
      return sessionStorage.getItem("eaRole") === "payer-admin";
    } catch (e) {
      return false;
    }
  }

  /* Only Payer Admin login (payeradmin / Test@123) gets the filtered menu. */
  if (isPayerAdminSession()) {
    filterMenusForPayerAdmin();
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderLink(entry) {
    var cls = "p-nav-item" + (entry.active ? " is-active" : "");
    var badge = entry.badge
      ? '<span class="p-nav-badge">' + escapeHtml(entry.badge) + "</span>"
      : "";
    return (
      '<a class="' +
      cls +
      '" href="' +
      escapeHtml(entry.href) +
      '">' +
      '<i class="fas ' +
      escapeHtml(entry.icon) +
      '" aria-hidden="true"></i>' +
      '<span class="p-nav-label">' +
      escapeHtml(entry.label) +
      "</span>" +
      badge +
      "</a>"
    );
  }

  function renderNestedGroup(entry) {
    var children = (entry.children || [])
      .map(function (child) {
        return renderLink(child);
      })
      .join("");
    return (
      '<div class="p-nav-group">' +
      '<button type="button" class="p-nav-item p-nav-toggle" aria-expanded="false">' +
      '<i class="fas ' +
      escapeHtml(entry.icon) +
      '" aria-hidden="true"></i>' +
      '<span class="p-nav-label">' +
      escapeHtml(entry.label) +
      "</span>" +
      '<i class="fas fa-chevron-down p-nav-chev" aria-hidden="true"></i>' +
      "</button>" +
      '<div class="p-nav-sub" hidden>' +
      children +
      "</div>" +
      "</div>"
    );
  }

  function renderMenuItems(items) {
    return (items || [])
      .map(function (entry) {
        if (entry.type === "group") return renderNestedGroup(entry);
        return renderLink(entry);
      })
      .join("");
  }

  function renderAccordion() {
    var html =
      '<button type="button" class="p-nav-item is-active" data-group="dashboard" aria-current="page">' +
      '<i class="fas fa-tachometer-alt" aria-hidden="true"></i>' +
      '<span class="p-nav-label">Dashboard</span>' +
      "</button>";

    GROUP_ORDER.forEach(function (key) {
      var menu = MENUS[key];
      if (!menu) return;
      html +=
        '<div class="p-nav-accordion" data-accordion="' +
        escapeHtml(key) +
        '">' +
        '<button type="button" class="p-nav-item has-arrow p-nav-accordion-trigger" data-group="' +
        escapeHtml(key) +
        '" aria-expanded="false" aria-controls="nav-panel-' +
        escapeHtml(key) +
        '">' +
        '<i class="fas ' +
        escapeHtml(menu.icon) +
        '" aria-hidden="true"></i>' +
        '<span class="p-nav-label">' +
        escapeHtml(menu.title) +
        "</span>" +
        '<i class="fas fa-chevron-down p-nav-arrow" aria-hidden="true"></i>' +
        "</button>" +
        '<div class="p-nav-panel" id="nav-panel-' +
        escapeHtml(key) +
        '" hidden>' +
        renderMenuItems(menu.items) +
        "</div>" +
        "</div>";
    });

    navRoot.innerHTML = html;
  }

  function closeAllAccordions(exceptKey) {
    navRoot.querySelectorAll(".p-nav-accordion").forEach(function (acc) {
      var key = acc.getAttribute("data-accordion");
      if (exceptKey && key === exceptKey) return;
      var trigger = acc.querySelector(".p-nav-accordion-trigger");
      var panel = acc.querySelector(".p-nav-panel");
      if (trigger) {
        trigger.setAttribute("aria-expanded", "false");
        trigger.classList.remove("is-open");
      }
      if (panel) panel.hidden = true;
      acc.classList.remove("is-open");
    });
  }

  function setDashboardActive(on) {
    var dash = navRoot.querySelector('[data-group="dashboard"]');
    if (!dash) return;
    dash.classList.toggle("is-active", !!on);
    if (on) dash.setAttribute("aria-current", "page");
    else dash.removeAttribute("aria-current");
  }

  function openAccordion(key) {
    var acc = navRoot.querySelector('[data-accordion="' + key + '"]');
    if (!acc) return;
    if (typeof window.portalExpandSidebar === "function") {
      window.portalExpandSidebar();
    }
    closeAllAccordions(key);
    setDashboardActive(false);
    var trigger = acc.querySelector(".p-nav-accordion-trigger");
    var panel = acc.querySelector(".p-nav-panel");
    if (trigger) {
      trigger.setAttribute("aria-expanded", "true");
      trigger.classList.add("is-open");
    }
    if (panel) panel.hidden = false;
    acc.classList.add("is-open");
  }

  function toggleAccordion(key) {
    var acc = navRoot.querySelector('[data-accordion="' + key + '"]');
    if (!acc) return;
    var trigger = acc.querySelector(".p-nav-accordion-trigger");
    var open = trigger && trigger.getAttribute("aria-expanded") === "true";
    if (open) {
      closeAllAccordions();
      setDashboardActive(true);
      return;
    }
    openAccordion(key);
  }

  navRoot.addEventListener("click", function (event) {
    var nestedToggle = event.target.closest(".p-nav-toggle");
    if (nestedToggle && navRoot.contains(nestedToggle)) {
      event.preventDefault();
      var groupEl = nestedToggle.closest(".p-nav-group");
      if (!groupEl) return;
      var sub = groupEl.querySelector(".p-nav-sub");
      var open = nestedToggle.getAttribute("aria-expanded") === "true";
      nestedToggle.setAttribute("aria-expanded", open ? "false" : "true");
      nestedToggle.classList.toggle("is-open", !open);
      if (sub) sub.hidden = open;
      return;
    }

    /* Keep submenu pages in the portal body via iframe embed (do not leave this shell). */
    var link = event.target.closest("a.p-nav-item[href]");
    if (link && navRoot.contains(link)) {
      var href = link.getAttribute("href");
      if (href && href.charAt(0) !== "#") {
        event.preventDefault();
        event.stopPropagation();
        if (window.PortalEmbed && typeof window.PortalEmbed.open === "function") {
          if (window.PortalEmbed.open(href)) return;
        }
        try {
          var abs = new URL(href, location.href);
          var parts = abs.pathname.replace(/\\/g, "/").split("/").filter(Boolean);
          var folders = [
            "admin",
            "broker-support",
            "sales-leadership",
            "finance",
            "enrollment-ops",
            "compliance",
            "agent",
            "agency-admin",
            "member"
          ];
          var idx = -1;
          var i;
          for (i = 0; i < parts.length; i++) {
            if (folders.indexOf(parts[i]) !== -1) {
              idx = i;
              break;
            }
          }
          if (idx !== -1) {
            var page = parts.slice(idx).join("/") + (abs.search || "") + (abs.hash || "");
            location.href = location.pathname + "?page=" + encodeURIComponent(page);
            return;
          }
        } catch (e) {}
        return;
      }
    }

    var btn = event.target.closest("[data-group]");
    if (!btn || !navRoot.contains(btn)) return;
    event.preventDefault();
    var key = btn.getAttribute("data-group");
    if (key === "dashboard") {
      closeAllAccordions();
      setDashboardActive(true);
      if (window.PortalEmbed && typeof window.PortalEmbed.showDashboard === "function") {
        window.PortalEmbed.showDashboard();
      } else {
        try {
          window.scrollTo(0, 0);
          if (document.documentElement) document.documentElement.scrollTop = 0;
          if (document.body) document.body.scrollTop = 0;
          var main = document.querySelector(".p-main");
          if (main) main.scrollTop = 0;
          var page = document.querySelector(".p-page");
          if (page) page.scrollTop = 0;
        } catch (eScroll) {}
      }
      return;
    }
    toggleAccordion(key);
  });

  renderAccordion();
})();
