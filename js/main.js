/* Main progressive-enhancement runtime for ITSEA / CSEA Cohort 001 */
(function () {
  'use strict';

  var reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* Preserve settled verified figures under reduced motion before ScrollCraft reads counts */
  if (reducedMotion) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-sc-count]'), function (el) {
      var spec = (el.getAttribute('data-sc-count') || '').trim().split(/\s+/);
      if (spec[1]) el.textContent = spec[1];
      el.removeAttribute('data-sc-count');
    });
  }
  var scInstance = null;
  if (window.ScrollCraft && typeof window.ScrollCraft.mount === 'function') {
    scInstance = window.ScrollCraft.mount(document);
  }

  /* Helper: arrow-key navigation inside tab/group lists */
  function bindRovingArrows(buttons, onActivate) {
    buttons.forEach(function (btn, idx) {
      btn.addEventListener('keydown', function (e) {
        var next = -1;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (idx + 1) % buttons.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (idx - 1 + buttons.length) % buttons.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = buttons.length - 1;
        if (next >= 0) {
          e.preventDefault();
          buttons[next].focus();
          if (onActivate) onActivate(buttons[next]);
        }
      });
    });
  }

  /* ------------------------------------------------ Mobile navigation -- */
  var menuToggle = document.getElementById('menu-toggle');
  var mobileNav = document.getElementById('mobile-nav');

  if (menuToggle && mobileNav) {
    var closeMenu = function (returnFocus) {
      if (mobileNav.hidden) return;
      mobileNav.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = 'Menu';
      if (returnFocus) menuToggle.focus();
    };

    menuToggle.addEventListener('click', function () {
      var expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      if (expanded) closeMenu(false);
      else {
        mobileNav.hidden = false;
        menuToggle.setAttribute('aria-expanded', 'true');
        menuToggle.textContent = 'Close';
      }
    });

    mobileNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !mobileNav.hidden) closeMenu(true);
    });

    document.addEventListener('click', function (e) {
      if (!mobileNav.hidden && !e.target.closest('#masthead')) closeMenu(false);
    });
  }

  /* ------------------------------------------- Live masthead folio -- */
  var folioEl = document.getElementById('chapter-folio');
  var folioSections = Array.prototype.slice.call(document.querySelectorAll('[data-folio]'));
  if (folioEl && folioSections.length && 'IntersectionObserver' in window) {
    var folioIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var label = entry.target.getAttribute('data-folio');
          if (label) folioEl.textContent = label === 'Cover' ? 'Cohort 001 prospectus' : label;
        }
      });
    }, { rootMargin: '-25% 0px -65% 0px', threshold: 0 });
    folioSections.forEach(function (sec) { folioIO.observe(sec); });
  }

  /* ---------------------------------- Complete 37-mentor directory -- */
  var mentorGrid = document.getElementById('mentor-grid');
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
  var viewBtns = Array.prototype.slice.call(document.querySelectorAll('.view-btn'));
  var searchInput = document.getElementById('mentor-search');
  var statusEl = document.getElementById('dir-status');
  var emptyEl = document.getElementById('dir-empty');
  var mentorDialog = document.getElementById('mentor-dialog');
  var dialogClose = document.getElementById('dialog-close');
  var dialogName = document.getElementById('dialog-name');
  var dialogCountry = document.getElementById('dialog-country');
  var dialogRole = document.getElementById('dialog-role');
  var dialogPosition = document.getElementById('dialog-position');
  var dialogBio = document.getElementById('dialog-bio');
  var dialogPhotoWrap = document.getElementById('dialog-photo-wrap');
  var dialogPhoto = document.getElementById('dialog-photo');
  var dialogLinkedin = document.getElementById('dialog-linkedin');

  var activeCountry = 'All';
  var lastTrigger = null;

  function applyMentorFilter() {
    if (!mentorGrid) return;
    var query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    var tiles = Array.prototype.slice.call(mentorGrid.querySelectorAll('button.mentor-tile'));
    var inviteTile = mentorGrid.querySelector('.mentor-tile--invite');
    var shown = 0;

    tiles.forEach(function (tile) {
      var country = tile.getAttribute('data-country') || '';
      var haystack = tile.getAttribute('data-search') || '';
      var matchCountry = activeCountry === 'All' || country === activeCountry;
      var matchQuery = !query || haystack.indexOf(query) !== -1;
      var visible = matchCountry && matchQuery;
      tile.hidden = !visible;
      if (visible) shown++;
    });

    if (inviteTile) inviteTile.hidden = shown === 0;
    if (statusEl) statusEl.textContent = 'Showing ' + shown + ' of ' + tiles.length + ' mentors';
    if (emptyEl) emptyEl.hidden = shown > 0;
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeCountry = btn.getAttribute('data-country') || 'All';
      filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      applyMentorFilter();
    });
  });
  bindRovingArrows(filterBtns, function (btn) { btn.click(); });

  viewBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var view = btn.getAttribute('data-view') || 'grid';
      if (mentorGrid) mentorGrid.setAttribute('data-view', view);
      viewBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
    });
  });
  bindRovingArrows(viewBtns, function (btn) { btn.click(); });

  if (searchInput) {
    searchInput.addEventListener('input', applyMentorFilter);
  }

  function openMentorDialog(tile) {
    if (!mentorDialog || typeof mentorDialog.showModal !== 'function') return;
    lastTrigger = tile;

    var name = tile.getAttribute('data-name') || '';
    var country = tile.getAttribute('data-country') || '';
    var region = tile.getAttribute('data-region') || '';
    var role = tile.getAttribute('data-role') || '';
    var title = tile.getAttribute('data-title') || '';
    var company = tile.getAttribute('data-company') || '';
    var bio = tile.getAttribute('data-bio') || '';
    var linkedin = tile.getAttribute('data-linkedin') || '';
    var photo = tile.getAttribute('data-photo') || '';
    var pw = parseInt(tile.getAttribute('data-photo-w') || '320', 10);
    var ph = parseInt(tile.getAttribute('data-photo-h') || '320', 10);
    var mask = tile.getAttribute('data-mask') || 'clean';
    var mid = tile.getAttribute('data-mentor-id') || '';

    dialogName.textContent = name;
    dialogCountry.textContent = region ? country + ' (' + region + ')' : country;

    if (role) {
      dialogRole.textContent = role;
      dialogRole.hidden = false;
    } else {
      dialogRole.hidden = true;
    }

    var positionParts = [title, company].filter(Boolean);
    if (positionParts.length) {
      dialogPosition.textContent = positionParts.join(', ');
      dialogPosition.hidden = false;
    } else {
      dialogPosition.hidden = true;
    }

    if (bio) {
      dialogBio.textContent = bio;
    } else if (linkedin) {
      dialogBio.textContent = 'Listed on the official ITSEA mentor roster. Open LinkedIn for current role and experience.';
    } else {
      dialogBio.textContent = 'Listed on the official ITSEA mentor roster. No LinkedIn URL is published on the source roster.';
    }

    dialogPhoto.src = photo;
    dialogPhoto.alt = name;
    dialogPhoto.width = pw;
    dialogPhoto.height = ph;
    dialogPhoto.className = '';
    var isClearPhoto = (mask === 'circle-crop' || mid === 'ahmed-hamdhan');
    dialogPhotoWrap.classList.toggle('mentor-dialog__photo-wrap--clear', isClearPhoto);
    if (mask === 'clip-frame') dialogPhoto.classList.add('mentor-img--clip-frame');
    else if (mask === 'circle-crop') dialogPhoto.classList.add('mentor-img--circle-crop');
    if (mid === 'ahmed-hamdhan') dialogPhoto.className = 'mentor-img--contain';

    var cap = Math.min(pw, 300);
    dialogPhotoWrap.style.maxWidth = cap + 'px';

    if (linkedin) {
      dialogLinkedin.href = linkedin;
      dialogLinkedin.hidden = false;
    } else {
      dialogLinkedin.hidden = true;
    }

    mentorDialog.showModal();
    if (dialogClose) dialogClose.focus();
  }

  if (mentorGrid) {
    mentorGrid.addEventListener('click', function (e) {
      var tile = e.target.closest('button.mentor-tile');
      if (tile) openMentorDialog(tile);
    });
  }

  if (mentorDialog) {
    if (dialogClose) {
      dialogClose.addEventListener('click', function () { mentorDialog.close(); });
    }
    mentorDialog.addEventListener('click', function (e) {
      if (e.target === mentorDialog) mentorDialog.close();
    });
    mentorDialog.addEventListener('close', function () {
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
      lastTrigger = null;
    });
  }

  /* ------------------------------------- Act 5: 20-Second Pitch Desk -- */
  var deskAct = document.getElementById('pitch-desk');
  var scenarioTabs = Array.prototype.slice.call(document.querySelectorAll('.scenario-tab'));
  var scenarioPanels = Array.prototype.slice.call(document.querySelectorAll('.desk-scenario-panel'));
  var beatBtns = Array.prototype.slice.call(document.querySelectorAll('.beat-btn'));
  var pillarItems = Array.prototype.slice.call(document.querySelectorAll('.pillar-item'));
  var progressFill = document.getElementById('desk-progress-fill');
  var stepStatus = document.getElementById('desk-step-status');
  var currentBeat = 0;

  function setScenario(name) {
    scenarioTabs.forEach(function (tab) {
      var active = tab.getAttribute('data-scenario') === name;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    scenarioPanels.forEach(function (panel) {
      panel.hidden = panel.getAttribute('data-scenario-panel') !== name;
    });
    renderBeat(currentBeat);
  }

  function renderBeat(idx, continuousP) {
    currentBeat = Math.max(0, Math.min(3, idx));
    beatBtns.forEach(function (btn, i) {
      btn.setAttribute('aria-pressed', String(i === currentBeat));
    });
    scenarioPanels.forEach(function (panel) {
      Array.prototype.forEach.call(panel.querySelectorAll('.beat-card'), function (card, i) {
        card.classList.toggle('is-active', i === currentBeat);
      });
    });
    pillarItems.forEach(function (item, i) {
      item.classList.toggle('is-checked', i <= currentBeat);
    });
    if (stepStatus) stepStatus.textContent = 'Step ' + (currentBeat + 1) + ' of 4';
    if (progressFill) {
      var scale = typeof continuousP === 'number'
        ? Math.max(0.08, Math.min(1, continuousP))
        : (currentBeat + 1) / 4;
      progressFill.style.transform = 'scaleX(' + scale.toFixed(4) + ')';
    }
  }

  if (scenarioTabs.length && scenarioPanels.length) {
    setScenario('cinema');
    scenarioTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        setScenario(tab.getAttribute('data-scenario'));
      });
    });
    bindRovingArrows(scenarioTabs, function (tab) {
      setScenario(tab.getAttribute('data-scenario'));
    });
  }

  function isDeskPinned() {
    if (!deskAct || reducedMotion) return false;
    return matchMedia('(min-width: 56.26rem)').matches;
  }

  var deskManualLockUntil = 0;

  beatBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetIdx = parseInt(btn.getAttribute('data-beat') || '0', 10);
      var targetP = targetIdx * 0.25 + 0.125;
      deskManualLockUntil = performance.now() + 350;
      renderBeat(targetIdx, (targetIdx + 1) / 4);
      if (isDeskPinned()) {
        var rect = deskAct.getBoundingClientRect();
        var top = rect.top + scrollY;
        var travel = Math.max(deskAct.offsetHeight - innerHeight, 1);
        window.scrollTo({ top: Math.round(top + targetP * travel), behavior: 'auto' });
      }
    });
  });
  bindRovingArrows(beatBtns, function (btn) { btn.click(); });

  function syncDeskFromScroll() {
    if (!deskAct || !isDeskPinned()) return;
    if (performance.now() < deskManualLockUntil) return;
    var rect = deskAct.getBoundingClientRect();
    var travel = Math.max(deskAct.offsetHeight - innerHeight, 1);
    var p = Math.max(0, Math.min(1, -rect.top / travel));
    var idx = p < 0.25 ? 0 : p < 0.50 ? 1 : p < 0.75 ? 2 : 3;
    renderBeat(idx, Math.max(0.08, p));
  }

  var deskRaf = false;
  window.addEventListener('scroll', function () {
    if (!deskRaf) {
      deskRaf = true;
      requestAnimationFrame(function () {
        syncDeskFromScroll();
        deskRaf = false;
      });
    }
  }, { passive: true });
  renderBeat(0);

  /* ----------------------------- Act 7: Three Doors syllabus highlight -- */
  var doorBtns = Array.prototype.slice.call(document.querySelectorAll('.door-btn'));
  var moduleRows = Array.prototype.slice.call(document.querySelectorAll('.module-row'));
  var doorsSummary = document.getElementById('doors-summary');
  var doorsMeter = document.getElementById('doors-meter-fill');

  var doorMap = {
    job: {
      mods: [2, 5, 6, 8],
      text: 'Job path highlights Modules 02, 05, 06, and 08: walk into interviews ready to run discovery, answer objections, and show proof.'
    },
    startup: {
      mods: [1, 3, 4, 7],
      text: 'Startup path highlights Modules 01, 03, 04, and 07: turn a technical product into a buyer conversation that converts without discounting.'
    },
    freelancing: {
      mods: [2, 3, 6, 7],
      text: 'Freelancing path highlights Modules 02, 03, 06, and 07: scope client problems clearly, write tight proposals, and close on value.'
    }
  };

  function setDoor(key) {
    var cfg = doorMap[key] || doorMap.job;
    doorBtns.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-door') === key));
    });
    moduleRows.forEach(function (row) {
      var num = parseInt(row.getAttribute('data-module') || '0', 10);
      row.classList.toggle('is-highlighted', cfg.mods.indexOf(num) !== -1);
    });
    if (doorsSummary) doorsSummary.textContent = cfg.text;
    if (doorsMeter) doorsMeter.style.transform = 'scaleX(' + (cfg.mods.length / moduleRows.length).toFixed(2) + ')';
  }

  if (doorBtns.length) {
    setDoor('job');
    doorBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setDoor(btn.getAttribute('data-door'));
      });
    });
    bindRovingArrows(doorBtns, function (btn) {
      setDoor(btn.getAttribute('data-door'));
    });
  }

  /* Roving focus arrows on the 8-module accordion headers */
  var moduleSummaries = Array.prototype.slice.call(document.querySelectorAll('.module-row__summary'));
  if (moduleSummaries.length) {
    bindRovingArrows(moduleSummaries);
  }

  /* ---------------------------------- Act 8: Scholarships switcher -- */
  var schTabs = Array.prototype.slice.call(document.querySelectorAll('.sch-tab'));
  var schPanels = Array.prototype.slice.call(document.querySelectorAll('.sch-panel'));

  function setScholarship(key) {
    schTabs.forEach(function (tab) {
      var active = tab.getAttribute('data-sch') === key;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    schPanels.forEach(function (panel) {
      panel.hidden = panel.getAttribute('data-sch-panel') !== key;
    });
  }

  if (schTabs.length && schPanels.length) {
    setScholarship('women');
    schTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        setScholarship(tab.getAttribute('data-sch'));
      });
    });
    bindRovingArrows(schTabs, function (tab) {
      setScholarship(tab.getAttribute('data-sch'));
    });
  }

  /* ------------------------- Act 8 + Hero + Colophon: Live countdown -- */
  var countdownUnits = document.getElementById('countdown-units');
  var inlineTimers = Array.prototype.slice.call(document.querySelectorAll('[data-countdown-inline]'));
  var launchTime = new Date('2027-01-11T09:00:00+05:00').getTime();

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function updateCountdown() {
    var diff = launchTime - Date.now();
    if (diff <= 0) {
      if (countdownUnits) {
        countdownUnits.innerHTML = '<p class="countdown__live">Cohort 001 is live</p>';
      }
      inlineTimers.forEach(function (el) {
        el.textContent = 'Cohort 001 is live';
      });
      return false;
    }
    var days = Math.floor(diff / 86400000);
    var hours = Math.floor((diff % 86400000) / 3600000);
    var minutes = Math.floor((diff % 3600000) / 60000);
    var seconds = Math.floor((diff % 60000) / 1000);
    var compact = days + 'd ' + pad2(hours) + 'h ' + pad2(minutes) + 'm ' + pad2(seconds) + 's';

    if (countdownUnits) {
      countdownUnits.innerHTML =
        '<div class="countdown__unit"><span class="countdown__value num">' + days + '</span><span class="countdown__name">days</span></div>' +
        '<div class="countdown__unit"><span class="countdown__value num">' + pad2(hours) + '</span><span class="countdown__name">hours</span></div>' +
        '<div class="countdown__unit"><span class="countdown__value num">' + pad2(minutes) + '</span><span class="countdown__name">minutes</span></div>' +
        '<div class="countdown__unit countdown__unit--sec"><span class="countdown__value num">' + pad2(seconds) + '</span><span class="countdown__name">seconds</span></div>';
    }
    inlineTimers.forEach(function (el) {
      el.textContent = compact;
    });
    return true;
  }

  if (updateCountdown()) {
    var cdTimer = setInterval(function () {
      if (!updateCountdown()) clearInterval(cdTimer);
    }, 1000);
  }

  /* --------------------------- Mobile sticky enrollment bar -- */
  var mobileBar = document.getElementById('mobile-bar');
  var heroSection = document.getElementById('top');
  if (mobileBar && heroSection && 'IntersectionObserver' in window) {
    var barObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          mobileBar.setAttribute('hidden', '');
        } else {
          mobileBar.removeAttribute('hidden');
        }
      });
    }, { threshold: 0.05 });
    barObserver.observe(heroSection);
  }

  /* --------------------------------- Act 9: Copy-to-clipboard emails -- */
  var copyBtns = Array.prototype.slice.call(document.querySelectorAll('.copy-btn'));
  copyBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var val = btn.getAttribute('data-copy') || '';
      var finish = function () {
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = 'Copy'; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(finish, function () { fallbackCopy(val, finish); });
      } else {
        fallbackCopy(val, finish);
      }
    });
  });

  function fallbackCopy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    done();
  }

  window.__ITSEA_SC = scInstance;
})();
