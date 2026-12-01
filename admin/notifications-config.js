(function () {
  "use strict";

  var SAMPLE = {
    agent_name: "Jordan Sample",
    carrier_name: "Demo Health Plan",
    inviter_name: "Sandra Adams",
    invitation_link: "https://enrollaxis.example/invite/demo-8f2a",
    expiry_date: "Dec 15, 2026",
    training_name: "AHIP 2026 Certification",
    exam_score: "92%",
    days_overdue: "3"
  };

  var TEMPLATES = [
    {
      id: "agent-invitation",
      name: "Agent invitation",
      desc: "Sent when an admin invites an agent or agency to onboard.",
      channel: "email",
      status: "on",
      version: 1,
      draft: true,
      draftNote: "Draft v2 - not tested",
      review: false,
      changedAt: "Nov 30, 2026",
      changedBy: "ROOT",
      subject: "You're invited to sell with {{carrier_name}}",
      body: "Hello {{agent_name}},\n\n{{inviter_name}} has invited you to join {{carrier_name}} as an agent.\n\nAccept your invitation:\n{{invitation_link}}\n\nThis link expires on {{expiry_date}}.\n\nIf you were not expecting this, you can ignore this email.",
      vars: [
        { key: "agent_name", required: true },
        { key: "carrier_name", required: true },
        { key: "inviter_name", required: false },
        { key: "invitation_link", required: true },
        { key: "expiry_date", required: false }
      ],
      wait: 24,
      attempts: 3,
      failNotify: "Carrier admins",
      history: [
        { tag: "fail", label: "Test failed", detail: "Test of draft v2 failed: email failed.", who: "ROOT", when: "Nov 30, 2026 4:12 PM" },
        { tag: "draft", label: "Draft saved", detail: "Draft v2 saved with updated subject and body.", who: "ROOT", when: "Nov 30, 2026 3:58 PM" },
        { tag: "on", label: "Switched on", detail: "Version 1 switched on for Email.", who: "System", when: "Nov 12, 2026 9:04 AM" },
        { tag: "off", label: "Default loaded", detail: "Default onboarding invitation template loaded.", who: "System", when: "Nov 1, 2026 8:00 AM" }
      ],
      versions: [
        { n: 2, state: "draft", note: "Created Nov 30, 2026 - subject uses {{carrier_name}}", active: false },
        { n: 1, state: "on", note: "Active since Nov 12, 2026 - Email", active: true }
      ]
    },
    {
      id: "invitation-reminder",
      name: "Invitation reminder",
      desc: "Sent when an invitation is still open after 48 hours.",
      channel: "email",
      status: "on",
      version: 1,
      draft: false,
      review: false,
      changedAt: "Nov 30, 2026",
      changedBy: "System",
      subject: "Reminder: finish joining {{carrier_name}}",
      body: "Hi {{agent_name}},\n\nYour invitation to sell with {{carrier_name}} is still open.\n\nContinue here:\n{{invitation_link}}\n\nExpires {{expiry_date}}.",
      vars: [
        { key: "agent_name", required: true },
        { key: "carrier_name", required: true },
        { key: "invitation_link", required: true },
        { key: "expiry_date", required: false }
      ],
      wait: 48,
      attempts: 2,
      failNotify: "Inviting user",
      history: [
        { tag: "on", label: "Switched on", detail: "Reminder cadence set to 48 hours.", who: "System", when: "Nov 12, 2026 9:05 AM" },
        { tag: "off", label: "Default loaded", detail: "Default reminder template loaded.", who: "System", when: "Nov 1, 2026 8:00 AM" }
      ],
      versions: [{ n: 1, state: "on", note: "Active - Email", active: true }]
    },
    {
      id: "ahip-reminder",
      name: "AHIP reminder",
      desc: "Sent when AHIP certification is due or expiring during onboarding.",
      channel: "email",
      status: "on",
      version: 1,
      draft: false,
      review: true,
      changedAt: "Nov 30, 2026",
      changedBy: "System",
      subject: "Complete {{training_name}} to continue onboarding",
      body: "Hello {{agent_name}},\n\nPlease complete {{training_name}} for {{carrier_name}} to keep your onboarding moving.\n\nOpen training from your portal checklist.",
      vars: [
        { key: "agent_name", required: true },
        { key: "carrier_name", required: true },
        { key: "training_name", required: true }
      ],
      wait: 24,
      attempts: 3,
      failNotify: "Compliance team",
      history: [
        { tag: "review", label: "Compliance review", detail: "Wording submitted for compliance before switch-on of a draft.", who: "ROOT", when: "Nov 29, 2026 2:10 PM" },
        { tag: "on", label: "Switched on", detail: "Version 1 active.", who: "System", when: "Nov 12, 2026 9:06 AM" }
      ],
      versions: [{ n: 1, state: "on", note: "Active - pending compliance on draft", active: true }]
    },
    {
      id: "bg-check-started",
      name: "Background check started",
      desc: "Sent when a background check is ordered for the agent.",
      channel: "email",
      status: "on",
      version: 1,
      draft: false,
      review: false,
      changedAt: "Nov 30, 2026",
      changedBy: "System",
      subject: "Background check started for {{carrier_name}}",
      body: "Hi {{agent_name}},\n\nYour background check for {{carrier_name}} has started. We will notify you when results are ready.",
      vars: [
        { key: "agent_name", required: true },
        { key: "carrier_name", required: true }
      ],
      wait: 12,
      attempts: 3,
      failNotify: "Carrier admins",
      history: [
        { tag: "on", label: "Switched on", detail: "Version 1 active.", who: "System", when: "Nov 12, 2026 9:07 AM" }
      ],
      versions: [{ n: 1, state: "on", note: "Active - Email", active: true }]
    },
    {
      id: "exam-result",
      name: "Exam result",
      desc: "Sent in-portal when an onboarding exam score is posted.",
      channel: "portal",
      status: "on",
      version: 1,
      draft: false,
      review: false,
      changedAt: "Nov 30, 2026",
      changedBy: "System",
      subject: "",
      body: "{{agent_name}}, your exam result is ready: {{exam_score}}. Open Training to review next steps.",
      vars: [
        { key: "agent_name", required: true },
        { key: "exam_score", required: true }
      ],
      wait: 0,
      attempts: 1,
      failNotify: "No one",
      history: [
        { tag: "on", label: "Switched on", detail: "In-portal exam result notice active.", who: "System", when: "Nov 12, 2026 9:08 AM" }
      ],
      versions: [{ n: 1, state: "on", note: "Active - In-portal", active: true }]
    },
    {
      id: "training-assigned",
      name: "Training assigned",
      desc: "Sent when a training package is assigned during onboarding.",
      channel: "email",
      status: "on",
      version: 1,
      draft: false,
      review: false,
      changedAt: "Nov 30, 2026",
      changedBy: "System",
      subject: "New training assigned: {{training_name}}",
      body: "Hello {{agent_name}},\n\n{{training_name}} was assigned for {{carrier_name}}. Start it from your onboarding checklist.",
      vars: [
        { key: "agent_name", required: true },
        { key: "carrier_name", required: true },
        { key: "training_name", required: true }
      ],
      wait: 24,
      attempts: 3,
      failNotify: "Carrier admins",
      history: [
        { tag: "on", label: "Switched on", detail: "Version 1 active.", who: "System", when: "Nov 12, 2026 9:09 AM" }
      ],
      versions: [{ n: 1, state: "on", note: "Active - Email", active: true }]
    },
    {
      id: "training-overdue",
      name: "Training overdue",
      desc: "Sent when required training is past due during onboarding.",
      channel: "email",
      status: "on",
      version: 1,
      draft: false,
      review: true,
      changedAt: "Nov 30, 2026",
      changedBy: "System",
      subject: "{{training_name}} is {{days_overdue}} days overdue",
      body: "Hi {{agent_name}},\n\n{{training_name}} for {{carrier_name}} is overdue by {{days_overdue}} days. Complete it to avoid onboarding delays.",
      vars: [
        { key: "agent_name", required: true },
        { key: "carrier_name", required: true },
        { key: "training_name", required: true },
        { key: "days_overdue", required: true }
      ],
      wait: 24,
      attempts: 4,
      failNotify: "Compliance team",
      history: [
        { tag: "review", label: "Compliance review", detail: "Escalation wording awaiting compliance sign-off.", who: "ROOT", when: "Nov 28, 2026 11:22 AM" },
        { tag: "on", label: "Switched on", detail: "Version 1 active.", who: "System", when: "Nov 12, 2026 9:10 AM" }
      ],
      versions: [{ n: 1, state: "on", note: "Active - pending compliance on draft", active: true }]
    },
    {
      id: "ready-to-activate",
      name: "Ready to activate",
      desc: "Sent when the agent has finished checklist items and can go live.",
      channel: "email",
      status: "on",
      version: 1,
      draft: false,
      review: false,
      changedAt: "Nov 30, 2026",
      changedBy: "System",
      subject: "You're ready to activate with {{carrier_name}}",
      body: "Congratulations {{agent_name}},\n\nYour onboarding checklist for {{carrier_name}} is complete. An admin can activate your account next.",
      vars: [
        { key: "agent_name", required: true },
        { key: "carrier_name", required: true }
      ],
      wait: 0,
      attempts: 2,
      failNotify: "Carrier admins",
      history: [
        { tag: "on", label: "Switched on", detail: "Version 1 active.", who: "System", when: "Nov 12, 2026 9:11 AM" }
      ],
      versions: [{ n: 1, state: "on", note: "Active - Email", active: true }]
    },
    {
      id: "welcome-go-live",
      name: "Welcome after go-live",
      desc: "Sent when the agent is activated and can start selling.",
      channel: "email",
      status: "on",
      version: 1,
      draft: false,
      review: false,
      changedAt: "Nov 30, 2026",
      changedBy: "System",
      subject: "Welcome to {{carrier_name}}",
      body: "Welcome {{agent_name}},\n\nYou are live with {{carrier_name}}. Sign in to EnrollAxis to start working leads and enrollments.",
      vars: [
        { key: "agent_name", required: true },
        { key: "carrier_name", required: true }
      ],
      wait: 0,
      attempts: 2,
      failNotify: "Carrier admins",
      history: [
        { tag: "on", label: "Switched on", detail: "Version 1 active.", who: "System", when: "Nov 12, 2026 9:12 AM" }
      ],
      versions: [{ n: 1, state: "on", note: "Active - Email", active: true }]
    }
  ];

  var GLOBAL_RULES = [
    { title: "Quiet hours", detail: "No agent emails between 9:00 PM and 7:00 AM local time.", on: true },
    { title: "Invitation reminder cadence", detail: "Remind once at 48 hours, then stop if still pending.", on: true },
    { title: "Compliance-gated switch on", detail: "Templates tagged for compliance need sign-off before Switch on.", on: true },
    { title: "SMS fallback", detail: "Use SMS only when Email fails and SMS is connected.", on: false }
  ];

  var GLOBAL_LOG = [
    { tag: "fail", label: "Test failed", title: "Agent invitation", detail: "ROOT tested draft v2 - email delivery failed.", when: "Nov 30, 2026 4:12 PM", who: "ROOT" },
    { tag: "draft", label: "Draft saved", title: "Agent invitation", detail: "Subject and body updated in draft v2.", when: "Nov 30, 2026 3:58 PM", who: "ROOT" },
    { tag: "review", label: "Compliance review", title: "AHIP reminder", detail: "Draft submitted for compliance review.", when: "Nov 29, 2026 2:10 PM", who: "ROOT" },
    { tag: "review", label: "Compliance review", title: "Training overdue", detail: "Escalation wording submitted for review.", when: "Nov 28, 2026 11:22 AM", who: "ROOT" },
    { tag: "on", label: "Switched on", title: "All onboarding defaults", detail: "Nine onboarding templates switched on for PY2026.", when: "Nov 12, 2026 9:04 AM", who: "System" }
  ];

  var state = {
    currentId: null,
    draftTested: false,
    dirty: false,
    activeChannel: "email",
    insertTarget: "body"
  };

  var els = {
    tbody: document.getElementById("ncTbody"),
    cards: document.getElementById("ncCards"),
    empty: document.getElementById("ncEmpty"),
    search: document.getElementById("ncSearch"),
    status: document.getElementById("ncStatus"),
    channel: document.getElementById("ncChannel"),
    backdrop: document.getElementById("ncBackdrop"),
    drawer: document.getElementById("ncDrawer"),
    toast: document.getElementById("ncToast")
  };

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function channelLabel(ch) {
    if (ch === "portal") return "In-portal";
    if (ch === "sms") return "SMS";
    return "Email";
  }

  function channelIcon(ch) {
    if (ch === "portal") return "fa-bell";
    if (ch === "sms") return "fa-comment-sms";
    return "fa-envelope";
  }

  function statusChips(t) {
    var html = '<span class="nc-chip nc-chip-on nc-chip-dot">On - v' + t.version + "</span>";
    if (t.draft) html += ' <span class="nc-chip nc-chip-draft">Draft waiting</span>';
    if (t.review) html += ' <span class="nc-chip nc-chip-review"><i class="fas fa-shield-halved" aria-hidden="true"></i> Compliance review</span>';
    return html;
  }

  function filtered() {
    var q = (els.search.value || "").trim().toLowerCase();
    var st = els.status.value;
    var ch = els.channel.value;
    return TEMPLATES.filter(function (t) {
      if (ch && t.channel !== ch) return false;
      if (st === "on" && t.status !== "on") return false;
      if (st === "draft" && !t.draft) return false;
      if (st === "review" && !t.review) return false;
      if (!q) return true;
      return (t.name + " " + t.desc).toLowerCase().indexOf(q) !== -1;
    });
  }

  function renderList() {
    var rows = filtered();
    document.getElementById("tabTplCount").textContent = String(TEMPLATES.length);
    document.getElementById("kpiTemplates").textContent = String(TEMPLATES.length);
    document.getElementById("kpiOn").textContent = String(TEMPLATES.filter(function (t) { return t.status === "on"; }).length);
    document.getElementById("kpiDrafts").textContent = String(TEMPLATES.filter(function (t) { return t.draft; }).length);
    document.getElementById("kpiReview").textContent = String(TEMPLATES.filter(function (t) { return t.review; }).length);

    els.empty.hidden = rows.length > 0;
    els.tbody.innerHTML = rows.map(function (t) {
      return (
        '<tr data-id="' + t.id + '" tabindex="0">' +
          '<td><div class="nc-tpl-cell">' +
            '<div class="nc-tpl-ico" data-kind="' + t.channel + '" aria-hidden="true"><i class="fas ' + channelIcon(t.channel) + '"></i></div>' +
            '<div><p class="nc-tpl-name">' + escapeHtml(t.name) + '</p><p class="nc-tpl-desc">' + escapeHtml(t.desc) + "</p></div>" +
          "</div></td>" +
          '<td><span class="nc-chip">' + escapeHtml(channelLabel(t.channel)) + "</span></td>" +
          "<td>" + statusChips(t) + "</td>" +
          '<td><div class="nc-meta"><strong>' + escapeHtml(t.changedAt) + '</strong><span>' + escapeHtml(t.changedBy) + "</span></div></td>" +
          '<td class="nc-actions"><button type="button" class="nc-btn nc-btn-outline nc-btn-sm" data-edit="' + t.id + '"><i class="fas fa-pen" aria-hidden="true"></i> Edit</button></td>' +
        "</tr>"
      );
    }).join("");

    els.cards.innerHTML = rows.map(function (t) {
      return (
        '<article class="nc-card-item" data-id="' + t.id + '" tabindex="0" role="button" aria-label="Edit ' + escapeHtml(t.name) + '">' +
          '<div class="nc-card-top">' +
            '<div class="nc-tpl-ico" data-kind="' + t.channel + '" aria-hidden="true"><i class="fas ' + channelIcon(t.channel) + '"></i></div>' +
            '<div><p class="nc-tpl-name">' + escapeHtml(t.name) + '</p><p class="nc-tpl-desc">' + escapeHtml(t.desc) + "</p></div>" +
          "</div>" +
          '<div class="nc-card-meta"><span class="nc-chip">' + escapeHtml(channelLabel(t.channel)) + "</span>" + statusChips(t) + "</div>" +
          '<div class="nc-card-foot"><div class="nc-meta"><strong>' + escapeHtml(t.changedAt) + '</strong><span>' + escapeHtml(t.changedBy) + '</span></div>' +
          '<button type="button" class="nc-btn nc-btn-outline nc-btn-sm" data-edit="' + t.id + '"><i class="fas fa-pen" aria-hidden="true"></i> Edit</button></div>' +
        "</article>"
      );
    }).join("");
  }

  function renderRules() {
    document.getElementById("ncRuleList").innerHTML = GLOBAL_RULES.map(function (r, i) {
      return (
        '<div class="nc-rule-card">' +
          '<div><p class="nc-card-title">' + escapeHtml(r.title) + "</p><p>" + escapeHtml(r.detail) + "</p></div>" +
          '<label class="nc-switch" title="Toggle rule"><input type="checkbox" data-rule="' + i + '"' + (r.on ? " checked" : "") + '><span></span></label>' +
        "</div>"
      );
    }).join("");
  }

  function renderGlobalLog() {
    document.getElementById("ncLogList").innerHTML = GLOBAL_LOG.map(function (e) {
      var chipClass = e.tag === "fail" ? "nc-chip-fail" : e.tag === "review" ? "nc-chip-review" : e.tag === "on" ? "nc-chip-on" : e.tag === "draft" ? "nc-chip-draft" : "nc-chip-off";
      return (
        '<div class="nc-log-card">' +
          "<div><span class=\"nc-chip " + chipClass + '">' + escapeHtml(e.label) + "</span>" +
          '<p class="nc-card-title" style="margin-top:0.45rem">' + escapeHtml(e.title) + "</p>" +
          "<p>" + escapeHtml(e.detail) + "</p></div>" +
          '<div class="nc-meta" style="text-align:right"><strong>' + escapeHtml(e.who) + "</strong><span>" + escapeHtml(e.when) + "</span></div>" +
        "</div>"
      );
    }).join("");
  }

  function getTemplate(id) {
    for (var i = 0; i < TEMPLATES.length; i++) if (TEMPLATES[i].id === id) return TEMPLATES[i];
    return null;
  }

  function fillTokens(text) {
    return String(text || "").replace(/\{\{(\w+)\}\}/g, function (_, key) {
      return SAMPLE[key] != null ? SAMPLE[key] : "{{" + key + "}}";
    });
  }

  function updateSubjectCount() {
    var el = document.getElementById("ncSubject");
    var count = document.getElementById("ncSubjectCount");
    var left = 200 - (el.value || "").length;
    count.textContent = left + " of 200 characters left.";
    count.classList.toggle("is-warn", left <= 30 && left > 0);
    count.classList.toggle("is-over", left < 0);
  }

  function updateRuleSummary() {
    var wait = document.getElementById("ncWait").value || "0";
    var attempts = document.getElementById("ncAttempts").value || "1";
    var who = document.getElementById("ncFailNotify").value;
    var msg = "Tried up to " + attempts + " times. " + who + " are told if it keeps failing.";
    if (Number(wait) > 0) msg += " The same agent won't get it again within " + wait + " hours.";
    else msg += " No quiet period between sends.";
    document.getElementById("ncRuleSummary").textContent = msg;
  }

  function setDrawerTab(name) {
    document.querySelectorAll(".nc-drawer-tab").forEach(function (btn) {
      btn.setAttribute("aria-selected", btn.getAttribute("data-dtab") === name ? "true" : "false");
    });
    document.querySelectorAll(".nc-drawer-panel").forEach(function (panel) {
      var on = panel.getAttribute("data-panel") === name;
      panel.classList.toggle("is-active", on);
      panel.hidden = !on;
    });
    if (name === "preview") renderPreview();
  }

  function renderPreview() {
    var t = getTemplate(state.currentId);
    if (!t) return;
    var subject = fillTokens(document.getElementById("ncSubject").value);
    var body = fillTokens(document.getElementById("ncBody").value);
    var ch = state.activeChannel;
    var meta = document.getElementById("ncPreviewMeta");
    var mail = document.getElementById("ncPreviewMail");

    if (ch === "email") {
      meta.innerHTML =
        "<div><strong>From</strong><span>EnrollAxis</span></div>" +
        "<div><strong>To</strong><span>" + escapeHtml(SAMPLE.agent_name) + "</span></div>" +
        "<div><strong>Subject</strong><span>" + escapeHtml(subject) + "</span></div>";
      mail.innerHTML =
        '<div class="brand">EnrollAxis</div>' +
        '<p class="nc-preview-heading">' + escapeHtml(subject || t.name) + "</p>" +
        body.split(/\n\n+/).map(function (p) {
          return "<p>" + escapeHtml(p).replace(/\n/g, "<br>") + "</p>";
        }).join("");
    } else {
      meta.innerHTML =
        "<div><strong>Channel</strong><span>" + escapeHtml(channelLabel(ch)) + "</span></div>" +
        "<div><strong>To</strong><span>" + escapeHtml(SAMPLE.agent_name) + "</span></div>";
      mail.innerHTML =
        '<div class="brand">In-portal notice</div>' +
        '<p class="nc-preview-heading">' + escapeHtml(t.name) + "</p>" +
        "<p>" + escapeHtml(body).replace(/\n/g, "<br>") + "</p>";
    }

    var grid = document.getElementById("ncSampleGrid");
    grid.innerHTML = (t.vars || []).map(function (v) {
      return "<div><dt>" + escapeHtml(v.key) + "</dt><dd>" + escapeHtml(SAMPLE[v.key] || "-") + "</dd></div>";
    }).join("");
  }

  function renderHistory(t) {
    document.getElementById("ncVersions").innerHTML = (t.versions || []).map(function (v) {
      var chip = v.state === "on" ? '<span class="nc-chip nc-chip-on">Active</span>' : '<span class="nc-chip nc-chip-draft">Draft</span>';
      var btn = v.active ? "" : '<button type="button" class="nc-btn nc-btn-outline nc-btn-sm" data-from-version="' + v.n + '">Start a draft from this</button>';
      return (
        '<div class="nc-version' + (v.active ? " is-active" : "") + '">' +
          '<div class="nc-version-top"><strong>Version ' + v.n + "</strong>" + chip + "</div>" +
          "<p>" + escapeHtml(v.note) + "</p>" +
          (btn ? '<div style="margin-top:0.55rem">' + btn + "</div>" : "") +
        "</div>"
      );
    }).join("");

    document.getElementById("ncHistory").innerHTML = (t.history || []).map(function (h) {
      var chipClass = h.tag === "fail" ? "nc-chip-fail" : h.tag === "review" ? "nc-chip-review" : h.tag === "on" ? "nc-chip-on" : h.tag === "draft" ? "nc-chip-draft" : "nc-chip-off";
      return (
        '<div class="nc-history-item">' +
          '<div><span class="nc-chip ' + chipClass + '">' + escapeHtml(h.label) + "</span></div>" +
          "<div><strong style=\"font-size:13px\">" + escapeHtml(h.label) + "</strong><p>" + escapeHtml(h.detail) + "</p></div>" +
          '<div class="nc-history-who"><strong>' + escapeHtml(h.who) + "</strong>" + escapeHtml(h.when) + "</div>" +
        "</div>"
      );
    }).join("");
  }

  function updateStepper() {
    var steps = document.querySelectorAll("#ncStepper .nc-step");
    var lines = document.querySelectorAll("#ncStepper .nc-step-line");
    var t = getTemplate(state.currentId);
    var hasDraft = t && t.draft;
    var tested = state.draftTested;
    steps.forEach(function (s) { s.classList.remove("is-done", "is-current"); });
    lines.forEach(function (l) { l.classList.remove("is-done"); });
    if (!hasDraft) {
      steps[0].classList.add("is-done");
      steps[1].classList.add("is-done");
      steps[2].classList.add("is-current");
      lines[0].classList.add("is-done");
      lines[1].classList.add("is-done");
    } else if (tested) {
      steps[0].classList.add("is-done");
      steps[1].classList.add("is-done");
      steps[2].classList.add("is-current");
      lines[0].classList.add("is-done");
      lines[1].classList.add("is-done");
    } else {
      steps[0].classList.add("is-done");
      steps[1].classList.add("is-current");
      lines[0].classList.add("is-done");
    }
    document.getElementById("ncSwitchOn").disabled = !(hasDraft && tested);
    var banner = document.getElementById("ncFootBanner");
    if (!hasDraft) {
      banner.innerHTML = '<i class="fas fa-circle-info" aria-hidden="true"></i><span>This version is live. Save a draft to propose wording changes.</span>';
    } else if (tested) {
      banner.innerHTML = '<i class="fas fa-circle-check" aria-hidden="true"></i><span>Test passed. You can switch this draft on when ready.</span>';
    } else {
      banner.innerHTML = '<i class="fas fa-circle-info" aria-hidden="true"></i><span>Next, send yourself a test. You can switch the draft on once the test goes through.</span>';
    }
  }

  function openDrawer(id) {
    var t = getTemplate(id);
    if (!t) return;
    state.currentId = id;
    state.draftTested = false;
    state.dirty = false;
    state.activeChannel = t.channel === "sms" ? "email" : t.channel;
    state.insertTarget = t.channel === "email" ? "subject" : "body";

    document.getElementById("ncDrawerTitle").textContent = t.name;
    document.getElementById("ncDrawerDesc").textContent = t.desc;
    var ico = document.getElementById("ncDrawerIco");
    ico.setAttribute("data-kind", t.channel);
    ico.innerHTML = '<i class="fas ' + channelIcon(t.channel) + '"></i>';

    var badges = '<span class="nc-chip nc-chip-on nc-chip-dot">On - v' + t.version + "</span>";
    if (t.draft) badges += ' <span class="nc-chip nc-chip-draft nc-chip-dot">' + escapeHtml(t.draftNote || "Draft waiting") + "</span>";
    if (t.review) badges += ' <span class="nc-chip nc-chip-review"><i class="fas fa-shield-halved" aria-hidden="true"></i> Compliance review</span>';
    document.getElementById("ncDrawerBadges").innerHTML = badges;

    document.querySelectorAll(".nc-channel").forEach(function (btn) {
      var ch = btn.getAttribute("data-channel");
      btn.classList.toggle("is-selected", ch === state.activeChannel);
    });

    document.getElementById("ncVars").innerHTML = (t.vars || []).map(function (v) {
      return '<button type="button" class="nc-var" data-var="' + escapeHtml(v.key) + '" data-required="' + (v.required ? "true" : "false") + '">{{' + escapeHtml(v.key) + "}}</button>";
    }).join("");

    var subjectField = document.getElementById("ncSubjectField");
    subjectField.hidden = state.activeChannel !== "email";
    document.getElementById("ncBodyLabel").textContent = state.activeChannel === "email" ? "Email message" : "Message";
    document.getElementById("ncSubject").value = t.subject || "";
    document.getElementById("ncBody").value = t.body || "";
    document.getElementById("ncWait").value = t.wait;
    document.getElementById("ncAttempts").value = t.attempts;
    document.getElementById("ncFailNotify").value = t.failNotify;
    updateSubjectCount();
    updateRuleSummary();
    renderHistory(t);
    updateStepper();
    setDrawerTab("wording");

    els.backdrop.hidden = false;
    els.drawer.hidden = false;
    requestAnimationFrame(function () {
      els.backdrop.classList.add("is-open");
      els.drawer.classList.add("is-open");
    });
    document.body.classList.add("nc-drawer-open");
    els.drawer.focus();
  }

  function closeDrawer() {
    if (state.dirty && !window.confirm("You have unsaved draft edits. Close anyway?")) return;
    els.drawer.classList.remove("is-open");
    els.backdrop.classList.remove("is-open");
    document.body.classList.remove("nc-drawer-open");
    setTimeout(function () {
      els.drawer.hidden = true;
      els.backdrop.hidden = true;
      state.currentId = null;
    }, 220);
  }

  function toast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("is-show");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { els.toast.classList.remove("is-show"); }, 2600);
  }

  function setWorkspaceTab(name) {
    document.querySelectorAll(".nc-tab").forEach(function (btn) {
      var on = btn.getAttribute("data-panel") === name;
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });
    ["templates", "rules", "log"].forEach(function (key) {
      var panel = document.getElementById(key === "templates" ? "panelTemplates" : key === "rules" ? "panelRules" : "panelLog");
      var on = key === name;
      panel.classList.toggle("is-active", on);
      panel.hidden = !on;
    });
  }

  function markDirty() {
    state.dirty = true;
    state.draftTested = false;
    updateStepper();
  }

  document.querySelectorAll(".nc-tab").forEach(function (btn) {
    btn.addEventListener("click", function () { setWorkspaceTab(btn.getAttribute("data-panel")); });
  });

  els.search.addEventListener("input", renderList);
  els.status.addEventListener("change", renderList);
  els.channel.addEventListener("change", renderList);

  document.getElementById("ncExport").addEventListener("click", function () {
    var rows = [["Name", "Description", "Channel", "Status", "Version", "Last changed", "Changed by"]];
    filtered().forEach(function (t) {
      var status = "On v" + t.version;
      if (t.draft) status += "; Draft waiting";
      if (t.review) status += "; Compliance review";
      rows.push([t.name, t.desc, channelLabel(t.channel), status, String(t.version), t.changedAt, t.changedBy]);
    });
    var csv = rows.map(function (r) {
      return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(",");
    }).join("\n");
    var blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "notification-templates.csv";
    a.click();
    URL.revokeObjectURL(a.href);
    toast("CSV exported");
  });

  function onListClick(e) {
    var editBtn = e.target.closest("[data-edit]");
    if (editBtn) {
      e.preventDefault();
      openDrawer(editBtn.getAttribute("data-edit"));
      return;
    }
    var row = e.target.closest("[data-id]");
    if (row && (e.type === "click" || e.key === "Enter" || e.key === " ")) {
      if (e.key === " ") e.preventDefault();
      openDrawer(row.getAttribute("data-id"));
    }
  }
  els.tbody.addEventListener("click", onListClick);
  els.tbody.addEventListener("keydown", onListClick);
  els.cards.addEventListener("click", onListClick);
  els.cards.addEventListener("keydown", onListClick);

  document.getElementById("ncRuleList").addEventListener("change", function (e) {
    var input = e.target.closest("input[data-rule]");
    if (!input) return;
    var i = Number(input.getAttribute("data-rule"));
    GLOBAL_RULES[i].on = input.checked;
    toast(GLOBAL_RULES[i].title + (input.checked ? " enabled" : " disabled"));
  });

  document.getElementById("ncDrawerClose").addEventListener("click", closeDrawer);
  els.backdrop.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && els.drawer.classList.contains("is-open")) closeDrawer();
  });

  document.querySelectorAll(".nc-drawer-tab").forEach(function (btn) {
    btn.addEventListener("click", function () { setDrawerTab(btn.getAttribute("data-dtab")); });
  });

  document.getElementById("ncChannels").addEventListener("click", function (e) {
    var btn = e.target.closest(".nc-channel");
    if (!btn || btn.disabled) return;
    state.activeChannel = btn.getAttribute("data-channel");
    document.querySelectorAll(".nc-channel").forEach(function (b) {
      b.classList.toggle("is-selected", b === btn);
    });
    document.getElementById("ncSubjectField").hidden = state.activeChannel !== "email";
    document.getElementById("ncBodyLabel").textContent = state.activeChannel === "email" ? "Email message" : "Message";
    markDirty();
  });

  document.getElementById("ncVars").addEventListener("click", function (e) {
    var chip = e.target.closest(".nc-var");
    if (!chip) return;
    var token = "{{" + chip.getAttribute("data-var") + "}}";
    var target = state.insertTarget === "subject" && state.activeChannel === "email"
      ? document.getElementById("ncSubject")
      : document.getElementById("ncBody");
    var start = target.selectionStart || target.value.length;
    var end = target.selectionEnd || target.value.length;
    target.value = target.value.slice(0, start) + token + target.value.slice(end);
    target.focus();
    var pos = start + token.length;
    target.setSelectionRange(pos, pos);
    if (target.id === "ncSubject") updateSubjectCount();
    markDirty();
  });

  document.getElementById("ncSubject").addEventListener("focus", function () { state.insertTarget = "subject"; });
  document.getElementById("ncBody").addEventListener("focus", function () { state.insertTarget = "body"; });
  document.getElementById("ncSubject").addEventListener("input", function () { updateSubjectCount(); markDirty(); });
  document.getElementById("ncBody").addEventListener("input", markDirty);
  ["ncWait", "ncAttempts", "ncFailNotify"].forEach(function (id) {
    document.getElementById(id).addEventListener("input", function () { updateRuleSummary(); markDirty(); });
    document.getElementById(id).addEventListener("change", function () { updateRuleSummary(); markDirty(); });
  });

  document.getElementById("ncRefreshPreview").addEventListener("click", function () {
    renderPreview();
    toast("Preview refreshed with sample details");
  });

  document.getElementById("ncVersions").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-from-version]");
    if (!btn) return;
    toast("Draft started from version " + btn.getAttribute("data-from-version"));
    var t = getTemplate(state.currentId);
    if (t) {
      t.draft = true;
      t.draftNote = "Draft v" + (t.version + 1) + " - not tested";
      state.draftTested = false;
      updateStepper();
      renderList();
    }
  });

  document.getElementById("ncSaveDraft").addEventListener("click", function () {
    var t = getTemplate(state.currentId);
    if (!t) return;
    t.subject = document.getElementById("ncSubject").value;
    t.body = document.getElementById("ncBody").value;
    t.wait = Number(document.getElementById("ncWait").value) || 0;
    t.attempts = Number(document.getElementById("ncAttempts").value) || 1;
    t.failNotify = document.getElementById("ncFailNotify").value;
    t.draft = true;
    t.draftNote = "Draft v" + (t.version + 1) + " - not tested";
    t.changedAt = "Dec 1, 2026";
    t.changedBy = "Sandra Adams";
    t.history.unshift({
      tag: "draft",
      label: "Draft saved",
      detail: "Draft saved from Notification configuration.",
      who: "Sandra Adams",
      when: "Dec 1, 2026 just now"
    });
    state.dirty = false;
    state.draftTested = false;
    updateStepper();
    renderHistory(t);
    renderList();
    toast("Draft saved");
  });

  document.getElementById("ncSendTest").addEventListener("click", function () {
    var t = getTemplate(state.currentId);
    if (!t) return;
    state.draftTested = true;
    state.dirty = false;
    t.draft = true;
    t.draftNote = "Draft v" + (t.version + 1) + " - tested";
    t.history.unshift({
      tag: "on",
      label: "Test sent",
      detail: "Test " + channelLabel(state.activeChannel).toLowerCase() + " sent to Sandra Adams.",
      who: "Sandra Adams",
      when: "Dec 1, 2026 just now"
    });
    updateStepper();
    renderHistory(t);
    toast("Test sent to your email");
  });

  document.getElementById("ncSwitchOn").addEventListener("click", function () {
    var t = getTemplate(state.currentId);
    if (!t || !state.draftTested) return;
    if (t.review) {
      toast("Waiting on Compliance before switch on");
      return;
    }
    t.version += 1;
    t.draft = false;
    t.draftNote = "";
    t.subject = document.getElementById("ncSubject").value;
    t.body = document.getElementById("ncBody").value;
    t.changedAt = "Dec 1, 2026";
    t.changedBy = "Sandra Adams";
    t.history.unshift({
      tag: "on",
      label: "Switched on",
      detail: "Version " + t.version + " is now live on " + channelLabel(state.activeChannel) + ".",
      who: "Sandra Adams",
      when: "Dec 1, 2026 just now"
    });
    t.versions.unshift({ n: t.version, state: "on", note: "Active - " + channelLabel(state.activeChannel), active: true });
    t.versions.forEach(function (v, i) { if (i > 0) v.active = false; });
    state.dirty = false;
    state.draftTested = false;
    updateStepper();
    renderHistory(t);
    renderList();
    document.getElementById("ncDrawerBadges").innerHTML = '<span class="nc-chip nc-chip-on nc-chip-dot">On - v' + t.version + "</span>";
    toast("Version " + t.version + " switched on");
  });

  document.getElementById("ncDiscard").addEventListener("click", function () {
    var t = getTemplate(state.currentId);
    if (!t) return;
    if (!t.draft && !state.dirty) {
      toast("No draft to discard");
      return;
    }
    if (!window.confirm("Discard the draft for " + t.name + "?")) return;
    t.draft = false;
    t.draftNote = "";
    state.dirty = false;
    state.draftTested = false;
    document.getElementById("ncSubject").value = t.subject || "";
    document.getElementById("ncBody").value = t.body || "";
    updateSubjectCount();
    updateStepper();
    renderList();
    document.getElementById("ncDrawerBadges").innerHTML = '<span class="nc-chip nc-chip-on nc-chip-dot">On - v' + t.version + "</span>";
    toast("Draft discarded");
  });

  renderList();
  renderRules();
  renderGlobalLog();
})();
