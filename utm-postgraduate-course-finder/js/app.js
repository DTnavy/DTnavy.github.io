let programmes = [];
let compareIds = [];
let activeDetailId = null;

const $ = (selector) => document.querySelector(selector);
const rm = (amount) => 'MYR ' + Number(amount).toLocaleString('en-MY');

const PERSONAS = {
  nurul: { progId: 2, qual: 'bachelor', cgpa: 2.72, work: 3, age: 27, label: 'Nurul Aisyah (Computing)' },
  ahmad: { progId: 3, qual: 'bachelor', cgpa: 2.45, work: 5, age: 29, label: 'Ahmad Farhan (Engineering)' },
  priya: { progId: 7, qual: 'bachelor', cgpa: 2.88, work: 6, age: 34, label: 'Priya Nair (Management)' }
};

function showToast(message) {
  const toastEl = $('#toast');
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

// Load JSON data
fetch('/utm-postgraduate-course-finder/data/programmes.json')
  .then((res) => {
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
  })
  .then((data) => {
    programmes = data;
    init();
  })
  .catch(() => {
    $('#count').textContent = 'Could not load data/programmes.json. Please open this prototype using a local server (e.g., VS Code Live Server).';
  });

function init() {
  populateProgrammeSelects();
  renderIntakeBanner();
  bindEvents();
  renderProgrammes();
  updateTray();
  drawChecklist();
  toggleCgpaInput();
}

function populateProgrammeSelects() {
  const optionsHtml = programmes
    .map((p) => `<option value="${p.id}">${p.name} (${p.faculty})</option>`)
    .join('');
  $('#elig-prog').innerHTML = optionsHtml;
  $('#chk-prog').innerHTML = optionsHtml;
}

function renderIntakeBanner() {
  const deadline = new Date('2027-01-31T23:59:59');
  const days = Math.ceil((deadline - new Date()) / 86400000);
  $('#banner').innerHTML =
    days > 0
      ? `<strong>Upcoming Intake:</strong> February 2027 mainstream applications close 31 Jan 2027 (<strong>${days} days left</strong>) &bull; ODL intakes: February &amp; September.`
      : 'February 2027 intake applications have closed. Check admission.utm.my for the next intake schedule.';
}

function bindEvents() {
  // Mobile menu toggle
  $('#menu-toggle').addEventListener('click', () => {
    const nav = $('#main-nav');
    const isOpen = nav.classList.toggle('open');
    $('#menu-toggle').setAttribute('aria-expanded', String(isOpen));
  });

  $('#main-nav').addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      $('#main-nav').classList.remove('open');
      $('#menu-toggle').setAttribute('aria-expanded', 'false');
    }
  });

  // Hero quick search
  $('#hero-search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    $('#q').value = $('#hero-q').value.trim();
    renderProgrammes();
    $('#finder').scrollIntoView({ behavior: 'smooth' });
  });

  // Finder filters
  ['q', 'f-group', 'f-level', 'f-mode', 'f-del'].forEach((id) => {
    $('#' + id).addEventListener('input', renderProgrammes);
    $('#' + id).addEventListener('change', renderProgrammes);
  });

  $('#reset').addEventListener('click', () => {
    ['q', 'hero-q', 'f-group', 'f-level', 'f-mode', 'f-del'].forEach((id) => ($('#' + id).value = ''));
    renderProgrammes();
    showToast('All filters cleared');
  });

  // Active filter chip removal
  $('#active-chips').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-clear]');
    if (!btn) return;
    $('#' + btn.dataset.clear).value = '';
    renderProgrammes();
  });

  // Programme card clicks (Compare / View Details)
  $('#results').addEventListener('click', (e) => {
    const cmpBtn = e.target.closest('button[data-compare]');
    if (cmpBtn) {
      toggleCompare(Number(cmpBtn.dataset.compare));
      return;
    }
    const detailBtn = e.target.closest('button[data-detail]');
    if (detailBtn) {
      openDetails(Number(detailBtn.dataset.detail));
    }
  });

  // Tray actions
  $('#tray-pills').addEventListener('click', (e) => {
    const rmBtn = e.target.closest('button[data-remove]');
    if (rmBtn) toggleCompare(Number(rmBtn.dataset.remove));
  });
  $('#clear-cmp').addEventListener('click', () => {
    if (!compareIds.length) return;
    compareIds = [];
    updateTray();
    renderProgrammes();
    showToast('Comparison tray cleared');
  });
  $('#open-cmp').addEventListener('click', openCompareModal);
  $('#close-cmp').addEventListener('click', () => $('#dlg').close());

  // Detail modal actions
  $('#close-detail').addEventListener('click', () => $('#detail-dlg').close());
  $('#detail-elig').addEventListener('click', () => {
    if (!activeDetailId) return;
    $('#elig-prog').value = String(activeDetailId);
    $('#detail-dlg').close();
    $('#eligibility').scrollIntoView({ behavior: 'smooth' });
    showToast('Programme selected in Eligibility Checker');
  });
  $('#detail-chk').addEventListener('click', () => {
    if (!activeDetailId) return;
    $('#chk-prog').value = String(activeDetailId);
    drawChecklist();
    $('#detail-dlg').close();
    $('#checklist').scrollIntoView({ behavior: 'smooth' });
    showToast('Checklist updated for selected programme');
  });

  // Persona quick-fill buttons
  document.querySelectorAll('.persona-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = PERSONAS[btn.dataset.persona];
      if (!p) return;
      $('#elig-prog').value = String(p.progId);
      $('#qual').value = p.qual;
      $('#cgpa').value = p.cgpa;
      $('#work').value = p.work;
      $('#age').value = p.age;
      toggleCgpaInput();
      checkEligibility();
      showToast('Loaded persona: ' + p.label);
    });
  });

  // Eligibility checker
  $('#qual').addEventListener('change', toggleCgpaInput);
  $('#elig-btn').addEventListener('click', checkEligibility);

  // Checklist
  $('#chk-prog').addEventListener('change', drawChecklist);
  $('#chk-list').addEventListener('change', updateChecklistProgress);
  $('#chk-go').addEventListener('click', validateChecklist);
}

function renderActiveChips() {
  const filters = [
    { id: 'q', label: 'Search' },
    { id: 'f-group', label: 'Field' },
    { id: 'f-level', label: 'Level' },
    { id: 'f-mode', label: 'Mode' },
    { id: 'f-del', label: 'Delivery' }
  ];
  const html = filters
    .filter((f) => $('#' + f.id).value.trim() !== '')
    .map((f) => `<button type="button" class="chip" data-clear="${f.id}">${f.label}: ${$('#' + f.id).value.trim()} &times;</button>`)
    .join('');
  $('#active-chips').innerHTML = html;
}

function renderProgrammes() {
  const q = $('#q').value.trim().toLowerCase();
  const group = $('#f-group').value;
  const level = $('#f-level').value;
  const mode = $('#f-mode').value;
  const del = $('#f-del').value;

  renderActiveChips();

  const filtered = programmes.filter((p) => {
    const matchText = !q || `${p.name} ${p.faculty} ${p.group} ${p.overview || ''}`.toLowerCase().includes(q);
    const matchGroup = !group || p.group === group;
    const matchLevel = !level || p.level === level;
    const matchMode = !mode || p.mode === mode;
    const matchDel = !del || p.delivery.includes(del);
    return matchText && matchGroup && matchLevel && matchMode && matchDel;
  });

  $('#count').textContent = `Showing ${filtered.length} of ${programmes.length} programme(s)`;

  if (!filtered.length) {
    $('#results').innerHTML = `
      <div class="empty-state">
        <p><strong>No matching programmes found.</strong></p>
        <p>Try clearing one of your filters or searching another keyword.</p>
      </div>`;
    return;
  }

  $('#results').innerHTML = filtered
    .map((p) => {
      const isSelected = compareIds.includes(p.id);
      const deliveryBadges = p.delivery
        .map((d) => {
          const cls = d === 'Weekend' ? 'badge badge-weekend' : d === 'ODL' ? 'badge badge-odl' : 'badge';
          return `<span class="${cls}">${d}</span>`;
        })
        .join('');
      const apelBadge = p.apel ? '<span class="badge badge-apel">APEL.A / C</span>' : '';

      return `
        <article class="prog-card">
          <div>
            <span class="prog-group">${p.group}</span>
            <h3>${p.name}</h3>
            <p class="prog-faculty">${p.faculty}</p>
            <div class="badges">
              <span class="badge">${p.level}</span>
              <span class="badge">${p.mode}</span>
              ${deliveryBadges}
              ${apelBadge}
            </div>
          </div>

          <div>
            <div class="prog-specs">
              <span>${p.duration}</span>
              <div class="prog-fee">
                ${rm(p.fee)}
                ${p.feeOdl ? `<small>ODL: ${rm(p.feeOdl)}</small>` : '<small>Mainstream MYR</small>'}
              </div>
            </div>

            <div class="card-actions" style="margin-top: 12px;">
              <button type="button" class="btn btn-outline" data-detail="${p.id}">View Details</button>
              <button type="button" class="btn ${isSelected ? 'btn-selected' : 'btn-primary'}" data-compare="${p.id}">
                ${isSelected ? 'Added &#10003;' : '+ Compare'}
              </button>
            </div>
          </div>
        </article>`;
    })
    .join('');
}

function openDetails(id) {
  const p = programmes.find((x) => x.id === id);
  if (!p) return;
  activeDetailId = id;
  $('#detail-faculty').textContent = `${p.faculty} • ${p.group}`;
  $('#detail-title').textContent = p.name;
  $('#detail-body').innerHTML = `
    <p>${p.overview || ''}</p>
    <div class="detail-grid">
      <div class="detail-item"><small>Study Level</small><strong>${p.level}</strong></div>
      <div class="detail-item"><small>Study Mode</small><strong>${p.mode}</strong></div>
      <div class="detail-item"><small>Duration</small><strong>${p.duration}</strong></div>
      <div class="detail-item"><small>Credits</small><strong>${p.credits || 'Standard UTM requirement'}</strong></div>
      <div class="detail-item"><small>Delivery Formats</small><strong>${p.delivery.join(', ')}</strong></div>
      <div class="detail-item"><small>Research Proposal</small><strong>${p.research ? 'Required' : 'Not required'}</strong></div>
      <div class="detail-item"><small>Mainstream Tuition</small><strong>${rm(p.fee)}</strong></div>
      <div class="detail-item"><small>ODL Tuition / Viva</small><strong>${p.feeOdl ? rm(p.feeOdl) : 'N/A'} &bull; Viva ${rm(p.viva)}</strong></div>
    </div>
    <p class="fee-note">Note: Published Malaysian tuition fees exclude convocation (MYR 250), hostel, and applicable viva-voce fees.</p>
  `;
  $('#detail-dlg').showModal();
}

function toggleCompare(id) {
  if (compareIds.includes(id)) {
    compareIds = compareIds.filter((x) => x !== id);
    showToast('Removed from comparison');
  } else if (compareIds.length >= 3) {
    showToast('You can compare up to 3 programmes at once');
    return;
  } else {
    compareIds.push(id);
    showToast('Added to comparison tray');
  }
  updateTray();
  renderProgrammes();
}

function updateTray() {
  $('#tray-count').textContent = `${compareIds.length} selected (max 3)`;
  $('#tray-pills').innerHTML = compareIds
    .map((id) => {
      const p = programmes.find((x) => x.id === id);
      return `<span class="tray-pill">${p.name} <button type="button" data-remove="${p.id}" aria-label="Remove ${p.name}">&times;</button></span>`;
    })
    .join('');
}

function openCompareModal() {
  if (compareIds.length < 2) {
    showToast('Select at least 2 programmes to compare');
    return;
  }
  const selected = compareIds.map((id) => programmes.find((p) => p.id === id));
  const rows = [
    ['Faculty', (p) => p.faculty],
    ['Field', (p) => p.group],
    ['Study Level', (p) => p.level],
    ['Study Mode', (p) => p.mode],
    ['Credits', (p) => p.credits || '-'],
    ['Delivery', (p) => p.delivery.join(', ')],
    ['Duration', (p) => p.duration],
    ['Mainstream Tuition', (p) => rm(p.fee)],
    ['ODL Tuition', (p) => (p.feeOdl ? rm(p.feeOdl) : 'Not offered')],
    ['APEL.A / APEL.C', (p) => (p.apel ? 'Available' : 'Check faculty')],
    ['Research Proposal', (p) => (p.research ? 'Required' : 'Not required')],
    ['Viva-Voce Fee', (p) => rm(p.viva)]
  ];

  const headerCells = selected.map((p) => `<th>${p.name}</th>`).join('');
  const bodyRows = rows
    .map(([label, fn]) => `<tr><td>${label}</td>${selected.map((p) => `<td>${fn(p)}</td>`).join('')}</tr>`)
    .join('');

  $('#cmp-table').innerHTML = `
    <table class="cmp-table">
      <thead><tr><th>Criteria</th>${headerCells}</tr></thead>
      <tbody>${bodyRows}</tbody>
    </table>`;
  $('#dlg').showModal();
}

function toggleCgpaInput() {
  const isBachelor = $('#qual').value === 'bachelor';
  $('#cgpa').disabled = !isBachelor;
  if (!isBachelor) $('#cgpa').value = '';
}

function checkEligibility() {
  const p = programmes.find((x) => x.id === Number($('#elig-prog').value));
  const out = $('#elig-out');
  const qual = $('#qual').value;
  const cgpa = parseFloat($('#cgpa').value);
  const work = parseFloat($('#work').value);
  const age = parseFloat($('#age').value) || 0;

  if (isNaN(work) || work < 0 || (qual === 'bachelor' && (isNaN(cgpa) || cgpa < 0 || cgpa > 4))) {
    out.className = 'result-box bad';
    out.innerHTML = '<strong>Missing or invalid input:</strong> Please enter your years of work experience and, for a Bachelor&rsquo;s degree, a valid CGPA between 0.00 and 4.00.';
    return;
  }

  let status = 'no';
  let msg = '';

  if (p.level === 'Doctoral') {
    if (qual === 'master') {
      status = 'ok';
      msg = 'A Master&rsquo;s degree meets the standard doctoral entry requirement.';
    } else if (qual === 'bachelor' && age >= 35 && work >= 5) {
      status = 'maybe';
      msg = 'You may qualify through APEL.A T-8 (minimum age 35, Bachelor&rsquo;s degree, 5+ years of relevant experience, and passing the APEL assessment).';
    } else {
      msg = 'Doctoral programmes normally require a Master&rsquo;s degree or equivalent qualification.';
    }
  } else if (qual === 'master') {
    status = 'ok';
    msg = 'You already hold a Master&rsquo;s degree. Confirm any programme-specific prerequisites with the faculty.';
  } else if (qual === 'diploma') {
    if (age >= 30 && work > 0) {
      status = 'maybe';
      msg = 'You may qualify through APEL.A T-7 (minimum age 30, STPM/Diploma, relevant work experience, and passing the APEL assessment).';
    } else {
      msg = 'Without a Bachelor&rsquo;s degree, you need APEL.A T-7: at least 30 years old with relevant work experience.';
    }
  } else if (p.rule === 'mba') {
    if (cgpa >= 3.5) {
      status = 'ok';
      msg = 'CGPA 3.50 and above meets the AHIBS MBA entry tier with no work experience required.';
    } else if (cgpa >= 3.0 && work >= 2) {
      status = 'ok';
      msg = 'CGPA 3.00 to 3.49 with at least 2 years of related experience meets the AHIBS MBA tier.';
    } else if (cgpa >= 2.0 && cgpa < 3.0 && work >= 5) {
      status = 'ok';
      msg = 'CGPA 2.00 to 2.99 with at least 5 years of related experience meets the AHIBS MBA tier.';
    } else if (age >= 30 && work > 0) {
      status = 'maybe';
      msg = 'You may qualify through APEL.A T-7 (minimum age 30 with relevant work experience).';
    } else {
      msg = 'The details entered do not meet the standard AHIBS MBA CGPA/work tiers. Consider APEL.A or contact AHIBS.';
    }
  } else if (p.mode === 'Coursework') {
    if (cgpa >= 2.5) {
      status = 'ok';
      msg = 'CGPA of 2.50 or above meets the general UTM Coursework entry requirement.';
    } else if (work >= 5) {
      status = 'ok';
      msg = 'CGPA below 2.50 is offset by 5 or more years of related working experience for Coursework programmes.';
    } else {
      msg = 'CGPA below 2.50 requires at least 5 years of related working experience for Coursework programmes.';
    }
  } else {
    if (cgpa >= 2.75) {
      status = 'ok';
      msg = 'CGPA of 2.75 or above meets the Mixed Mode / Research entry requirement.';
    } else if (cgpa >= 2.5) {
      status = 'maybe';
      msg = 'CGPA from 2.50 to below 2.75 is considered subject to a rigorous internal faculty assessment.';
    } else if (work >= 5) {
      status = 'ok';
      msg = 'CGPA below 2.50 is offset by 5 or more years of related working experience.';
    } else {
      msg = 'CGPA below 2.50 requires at least 5 years of related working experience for Mixed Mode / Research.';
    }
  }

  const statusMap = {
    ok: { cls: 'ok', title: 'Likely Eligible' },
    maybe: { cls: 'warn', title: 'Possibly Eligible (Subject to Assessment)' },
    no: { cls: 'bad', title: 'Not Eligible Yet' }
  };

  out.className = 'result-box ' + statusMap[status].cls;
  out.innerHTML = `
    <strong>${statusMap[status].title} &mdash; ${p.name}</strong>
    <p style="margin:6px 0 0;">${msg}</p>
    <div class="fee-breakdown">
      <h4>Estimated Malaysian Student Fee Breakdown</h4>
      <div class="fee-row"><span>Mainstream tuition (${p.level === 'Doctoral' ? '6 semesters' : '3 semesters'})</span><strong>${rm(p.fee)}</strong></div>
      ${p.feeOdl ? `<div class="fee-row"><span>Open &amp; Distance Learning (ODL) tuition</span><strong>${rm(p.feeOdl)}</strong></div>` : ''}
      <div class="fee-row"><span>Convocation fee</span><strong>MYR 250</strong></div>
      <div class="fee-row"><span>Viva-voce examination (where applicable)</span><strong>${rm(p.viva)}</strong></div>
      ${p.rule === 'mba' ? '<p class="fee-note"><strong>APEL.C Note:</strong> Up to 30% of graduating credits may be transferred for prior experiential learning (assessment &amp; credit fees apply).</p>' : ''}
      <p class="fee-note">Hostel is not included. Weekend package fees may differ from mainstream rates. Confirm official fees at admission.utm.my.</p>
    </div>
  `;
  showToast('Eligibility & fees updated');
}

function drawChecklist() {
  const p = programmes.find((x) => x.id === Number($('#chk-prog').value));
  if (!p) return;

  const docs = [
    'Certified copy of MyKad (Malaysian IC)',
    "Bachelor's degree scroll and full academic transcripts",
    'Updated Curriculum Vitae (CV) detailing work experience'
  ];

  if (p.level === 'Doctoral') {
    docs.push("Master's degree scroll and transcripts (or APEL.A T-8 approval)");
  }
  if (p.rule === 'mba') {
    docs.push('Introduction to Business (MBSA1303) prerequisite note (required for non-business/management graduates)');
  }
  if (p.research) {
    docs.push('Initial research proposal (problem statement, objectives & methodology)');
    docs.push('Potential UTM faculty supervisor identified');
  }

  $('#chk-list').innerHTML = docs
    .map((doc, idx) => `<li><label><input type="checkbox" data-idx="${idx}"> <span>${doc}</span></label></li>`)
    .join('');

  $('#chk-out').className = 'result-box';
  $('#chk-out').innerHTML = '';
  updateChecklistProgress();
}

function updateChecklistProgress() {
  const boxes = [...document.querySelectorAll('#chk-list input[type="checkbox"]')];
  const checked = boxes.filter((b) => b.checked).length;
  const pct = boxes.length ? Math.round((checked / boxes.length) * 100) : 0;

  boxes.forEach((b) => {
    const li = b.closest('li');
    li.classList.toggle('done', b.checked);
    if (b.checked) li.classList.remove('miss');
  });

  $('#chk-progress-text').textContent = `${checked} of ${boxes.length} documents ready`;
  $('#chk-progress-pct').textContent = `${pct}%`;
  $('#chk-progress-bar').style.width = `${pct}%`;
}

function validateChecklist() {
  const boxes = [...document.querySelectorAll('#chk-list input[type="checkbox"]')];
  let missing = 0;

  boxes.forEach((b) => {
    const isMissing = !b.checked;
    b.closest('li').classList.toggle('miss', isMissing);
    if (isMissing) missing++;
  });

  const out = $('#chk-out');
  if (missing > 0) {
    out.className = 'result-box bad';
    out.innerHTML = `<strong>${missing} item(s) still missing.</strong> Please prepare the highlighted documents before starting your UTM SMARt application.`;
    showToast('Checklist incomplete');
  } else {
    out.className = 'result-box ok';
    out.innerHTML = `
      <strong>All documents are ready!</strong> You can now proceed to submit your application online.<br>
      <a class="smart-cta" href="https://admission.utm.my/apply-now/" target="_blank" rel="noopener">Open UTM SMARt Application &nearr;</a>`;
    showToast('Checklist complete — ready to apply');
  }
}
