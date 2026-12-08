(() => {
  const DATA = window.FITPLAN_DATA;
  const STORAGE_KEY = 'fitplan_state_v2';
  const APP_VERSION = '2.1.0';
  const APPLIED_VERSION_KEY = 'fitplan_applied_version';
  const CODE_VERSION_KEY = 'fitplan_code_version';
  const JUST_UPDATED_KEY = 'fitplan_just_updated';

  const GOAL_LABELS = {
    cut: '체중 감량',
    maintain: '체중 유지',
    bulk: '근육·체중 증량'
  };

  const ACTIVITY_FACTORS = {
    sedentary: 1.25,
    light: 1.4,
    moderate: 1.55
  };

  // DOM References
  const headerSubtitle = document.getElementById('headerSubtitle');
  const headerActions = document.getElementById('headerActions');
  const btnOpenProfile = document.getElementById('btnOpenProfile');
  const btnCopyPlan = document.getElementById('btnCopyPlan');
  const btnPrintPlan = document.getElementById('btnPrintPlan');

  // Onboarding DOM
  const onboardingSection = document.getElementById('onboardingSection');
  const onboardingForm = document.getElementById('onboardingForm');
  const obHeight = document.getElementById('obHeight');
  const obWeight = document.getElementById('obWeight');
  const obGender = document.getElementById('obGender');
  const obAge = document.getElementById('obAge');
  const obActivity = document.getElementById('obActivity');
  const obQuickBreakfast = document.getElementById('obQuickBreakfast');
  const obError = document.getElementById('obError');

  // Dashboard DOM
  const dashboardSection = document.getElementById('dashboardSection');
  const planBadges = document.getElementById('planBadges');
  const phaseTitle = document.getElementById('phaseTitle');
  const phaseNote = document.getElementById('phaseNote');
  const btnPrevWeek = document.getElementById('btnPrevWeek');
  const btnNextWeek = document.getElementById('btnNextWeek');
  const currentWeekLabel = document.getElementById('currentWeekLabel');
  const totalWeeksLabel = document.getElementById('totalWeeksLabel');
  const dailyKcalPill = document.getElementById('dailyKcalPill');
  const miniMonthStat = document.getElementById('miniMonthStat');
  const btnShuffleMeals = document.getElementById('btnShuffleMeals');
  const mainTabs = document.querySelectorAll('.main-tab');
  const mobileBottomNav = document.getElementById('mobileBottomNav');
  const mobNavBtns = document.querySelectorAll('[data-mob-view]');
  const mobProfileBtn = document.getElementById('mobProfileBtn');

  // Views
  const dayViewContainer = document.getElementById('dayViewContainer');
  const weekViewContainer = document.getElementById('weekViewContainer');
  const monthViewContainer = document.getElementById('monthViewContainer');
  const dayTabs = document.getElementById('dayTabs');
  const dayDetailContent = document.getElementById('dayDetailContent');
  const weekGrid = document.getElementById('weekGrid');

  // Month View DOM
  const monthKpiGrid = document.getElementById('monthKpiGrid');
  const calendarMonthTitle = document.getElementById('calendarMonthTitle');
  const calendarGrid = document.getElementById('calendarGrid');
  const dateChecklistCard = document.getElementById('dateChecklistCard');
  const btnPrevMonth = document.getElementById('btnPrevMonth');
  const btnTodayMonth = document.getElementById('btnTodayMonth');
  const btnNextMonth = document.getElementById('btnNextMonth');

  // Profile Modal DOM
  const profileModalBackdrop = document.getElementById('profileModalBackdrop');
  const btnCloseProfile = document.getElementById('btnCloseProfile');
  const btnCancelProfile = document.getElementById('btnCancelProfile');
  const btnResetAll = document.getElementById('btnResetAll');
  const profileForm = document.getElementById('profileForm');
  const profBmiBadge = document.getElementById('profBmiBadge');
  const profBmiValue = document.getElementById('profBmiValue');
  const profIdealWeight = document.getElementById('profIdealWeight');
  const profBmiMarker = document.getElementById('profBmiMarker');
  const profGoalBadge = document.getElementById('profGoalBadge');
  const profKcalValue = document.getElementById('profKcalValue');
  const profMacroText = document.getElementById('profMacroText');
  const pfHeight = document.getElementById('pfHeight');
  const pfWeight = document.getElementById('pfWeight');
  const pfGender = document.getElementById('pfGender');
  const pfAge = document.getElementById('pfAge');
  const pfActivity = document.getElementById('pfActivity');
  const pfGoal = document.getElementById('pfGoal');
  const pfLevel = document.getElementById('pfLevel');
  const pfDuration = document.getElementById('pfDuration');
  const pfQuickBreakfast = document.getElementById('pfQuickBreakfast');
  const pfError = document.getElementById('pfError');

  // Timer DOM
  const timerDock = document.getElementById('timerDock');
  const timerExerciseName = document.getElementById('timerExerciseName');
  const timerDisplay = document.getElementById('timerDisplay');
  const timerToggleBtn = document.getElementById('timerToggleBtn');
  const timerResetBtn = document.getElementById('timerResetBtn');
  const timerRestBtn = document.getElementById('timerRestBtn');
  const timerCloseBtn = document.getElementById('timerCloseBtn');
  const toastEl = document.getElementById('toast');

  // Update Modal DOM
  const updateModalBackdrop = document.getElementById('updateModalBackdrop');
  const updateModalDesc = document.getElementById('updateModalDesc');
  const updateModalMeta = document.getElementById('updateModalMeta');
  const btnApplyUpdate = document.getElementById('btnApplyUpdate');
  const btnDismissUpdate = document.getElementById('btnDismissUpdate');
  const appVersionText = document.getElementById('appVersionText');
  const btnCheckUpdate = document.getElementById('btnCheckUpdate');

  let swRegistration = null;
  let waitingWorker = null;
  let pendingRemoteVersion = null;
  let updateDismissedThisSession = false;
  let isReloadingForUpdate = false;

  // Date Helpers
  function formatDateKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function parseDateKey(key) {
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function getToday() {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  function getMondayBasedDayIndex(date) {
    return (date.getDay() + 6) % 7; // Mon=0 ... Sun=6
  }

  function getDateKeyForCurrentWeekDay(dayIndex) {
    const today = getToday();
    const todayIdx = getMondayBasedDayIndex(today);
    const target = new Date(today);
    target.setDate(today.getDate() - todayIdx + dayIndex);
    return formatDateKey(target);
  }

  function isWeekendDateKey(dateKey) {
    const idx = getMondayBasedDayIndex(parseDateKey(dateKey));
    return idx === 5 || idx === 6;
  }

  const todayDate = getToday();
  const todayKey = formatDateKey(todayDate);

  // App State
  let state = {
    profile: null, // { height, weight, age, gender, activity, goal, level, durationMonths, quickBreakfastId }
    metrics: null,
    currentWeek: 1,
    plan: null, // 7 items: { dayIndex, lunch, dinner, workout, altIndex }
    dailyLogs: {}, // { 'YYYY-MM-DD': { breakfast, lunch, dinner, stretch, workout } }
    selectedDay: getMondayBasedDayIndex(todayDate),
    viewMode: 'day', // 'day' | 'week' | 'month'
    calendarYear: todayDate.getFullYear(),
    calendarMonth: todayDate.getMonth(),
    selectedDateKey: todayKey
  };

  let timer = {
    baseSeconds: 45,
    remaining: 45,
    running: false,
    intervalId: null,
    label: '밴드 스트레칭'
  };

  let toastTimeout = null;

  // ---------- Utilities ----------
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffleArray(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function playBeep() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      [0, 0.22].forEach((offset) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = offset === 0 ? 784 : 1046;
        gain.gain.setValueAtTime(0.14, ctx.currentTime + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + offset + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + offset);
        osc.stop(ctx.currentTime + offset + 0.19);
      });
    } catch (_) {
      // ignore
    }
  }

  function populateQuickBreakfastSelect(selectEl, selectedId) {
    selectEl.innerHTML = DATA.quickBreakfasts
      .map(
        (b) =>
          `<option value="${b.id}" ${b.id === selectedId ? 'selected' : ''}>${escapeHtml(b.name)} (${b.kcal} kcal · ${b.prepMin}분 컷)</option>`
      )
      .join('');
  }

  function getSelectedBreakfast() {
    const id = state.profile?.quickBreakfastId || DATA.quickBreakfasts[0].id;
    return DATA.quickBreakfasts.find((b) => b.id === id) || DATA.quickBreakfasts[0];
  }

  // ---------- Health & Progression Calculations ----------
  function classifyBMI(bmi) {
    if (bmi < 18.5) return { label: '저체중', tone: 'under' };
    if (bmi < 23) return { label: '정상 체중', tone: 'normal' };
    if (bmi < 25) return { label: '과체중', tone: 'over' };
    if (bmi < 30) return { label: '비만 (1단계)', tone: 'obese' };
    return { label: '고도비만', tone: 'obese' };
  }

  function getBmiMarkerPercent(bmi) {
    if (bmi <= 18.5) {
      const ratio = Math.max(0, Math.min(1, (bmi - 14) / (18.5 - 14)));
      return 3 + ratio * 19;
    }
    if (bmi <= 23) {
      const ratio = (bmi - 18.5) / (23 - 18.5);
      return 22 + ratio * 28;
    }
    if (bmi <= 25) {
      const ratio = (bmi - 23) / (25 - 23);
      return 50 + ratio * 18;
    }
    const ratio = Math.max(0, Math.min(1, (bmi - 25) / (34 - 25)));
    return 68 + ratio * 29;
  }

  function calculateMetrics(profile) {
    const heightM = profile.height / 100;
    const bmi = profile.weight / (heightM * heightM);
    const bmiInfo = classifyBMI(bmi);
    const minIdeal = +(18.5 * heightM * heightM).toFixed(1);
    const maxIdeal = +(22.9 * heightM * heightM).toFixed(1);

    const ageVal = profile.age ? profile.age : 30;
    let bmrBase = 10 * profile.weight + 6.25 * profile.height - 5 * ageVal;
    if (profile.gender === 'male') bmrBase += 5;
    else if (profile.gender === 'female') bmrBase -= 161;
    else bmrBase -= 78;

    const bmr = Math.round(Math.max(1050, bmrBase));
    const factor = ACTIVITY_FACTORS[profile.activity] || 1.25;
    const tdee = Math.round(bmr * factor);

    let effectiveGoal = profile.goal;
    let isAutoGoal = false;
    if (effectiveGoal === 'auto') {
      isAutoGoal = true;
      if (bmi < 18.5) effectiveGoal = 'bulk';
      else if (bmi >= 23) effectiveGoal = 'cut';
      else effectiveGoal = 'maintain';
    }

    const minFloor = profile.gender === 'male' ? 1500 : 1300;
    let targetKcal = tdee;
    if (effectiveGoal === 'cut') {
      targetKcal = Math.max(minFloor, Math.round((tdee - 400) / 10) * 10);
    } else if (effectiveGoal === 'bulk') {
      targetKcal = Math.round((tdee + 350) / 10) * 10;
    } else {
      targetKcal = Math.round(tdee / 10) * 10;
    }

    const proteinPerKg = effectiveGoal === 'bulk' ? 1.8 : effectiveGoal === 'cut' ? 1.6 : 1.4;
    const proteinG = Math.min(
      Math.round((targetKcal * 0.35) / 4),
      Math.max(60, Math.round(profile.weight * proteinPerKg))
    );
    const fatG = Math.round((targetKcal * 0.25) / 9);
    const carbsG = Math.round(Math.max(180, targetKcal - proteinG * 4 - fatG * 9) / 4);

    return {
      bmi: +bmi.toFixed(1),
      bmiInfo,
      minIdeal,
      maxIdeal,
      bmr,
      tdee,
      effectiveGoal,
      isAutoGoal,
      targetKcal,
      macros: { carbs: carbsG, protein: proteinG, fat: fatG }
    };
  }

  function getDurationConfig() {
    const m = state.profile?.durationMonths || 1;
    return DATA.durations[m] || DATA.durations[1];
  }

  function getCurrentPhase() {
    const dur = getDurationConfig();
    const wk = Math.max(1, Math.min(dur.weeks, state.currentWeek || 1));
    return dur.phases.find((p) => wk >= p.from && wk <= p.to) || dur.phases[0];
  }

  function formatPrescription(ex, phase) {
    const sets = ex.scalable ? ex.baseSets + phase.setDelta : ex.baseSets;
    const reps = ex.scalable ? ex.baseReps + phase.repDelta : ex.baseReps;
    if (sets <= 1) return `${reps}${ex.unit}`;
    return `${reps}${ex.unit} × ${sets}세트`;
  }

  // ---------- Plan Generation & Swaps ----------
  function generateWeeklyPlan(profile, metrics) {
    const mealPool = DATA.meals[metrics.effectiveGoal];
    const dinners = shuffleArray(mealPool.dinner).slice(0, 7);
    const weekendLunches = shuffleArray(mealPool.weekendLunch).slice(0, 2);
    const workouts = DATA.workouts[profile.level] || DATA.workouts.beginner;

    return DATA.days.map((day, idx) => ({
      dayIndex: idx,
      lunch: day.isWeekend ? weekendLunches[idx - 5] : null,
      dinner: dinners[idx],
      workout: workouts[idx],
      altIndex: -1
    }));
  }

  function swapMeal(dayIndex, mealType) {
    if (!state.plan || !state.metrics) return;
    const poolKey = mealType === 'lunch' ? 'weekendLunch' : 'dinner';
    const pool = DATA.meals[state.metrics.effectiveGoal][poolKey];
    const currentId = state.plan[dayIndex][mealType]?.id;
    const usedIds = new Set(state.plan.map((d) => d[mealType]?.id).filter(Boolean));

    let candidates = pool.filter((m) => !usedIds.has(m.id));
    if (candidates.length === 0) {
      candidates = pool.filter((m) => m.id !== currentId);
    }
    const nextMeal = candidates[Math.floor(Math.random() * candidates.length)];
    if (!nextMeal) return;

    state.plan[dayIndex][mealType] = nextMeal;
    saveState();
    renderAll();
    const label = mealType === 'lunch' ? '주말 점심' : '저녁';
    showToast(`${DATA.days[dayIndex].full} ${label} 메뉴를 교체했어요.`);
  }

  function swapWorkout(dayIndex) {
    if (!state.plan || !state.profile) return;
    const level = state.profile.level;
    const defaultWorkout = DATA.workouts[level][dayIndex];
    const altPool = DATA.altWorkouts[level] || [];
    const dayPlan = state.plan[dayIndex];

    if (altPool.length === 0) return;

    if (dayPlan.altIndex < altPool.length - 1) {
      dayPlan.altIndex += 1;
      dayPlan.workout = altPool[dayPlan.altIndex];
    } else {
      dayPlan.altIndex = -1;
      dayPlan.workout = defaultWorkout;
    }

    saveState();
    renderAll();
    showToast(`${DATA.days[dayIndex].full} 운동 루틴을 변경했어요.`);
  }

  // ---------- Daily Log & Monthly Stats ----------
  function getLogForDate(dateKey) {
    return state.dailyLogs[dateKey] || {};
  }

  function getChecklistKeysForDate(dateKey) {
    return isWeekendDateKey(dateKey)
      ? ['breakfast', 'lunch', 'dinner', 'stretch', 'workout']
      : ['breakfast', 'dinner', 'stretch', 'workout'];
  }

  function toggleDateLogItem(dateKey, itemKey, checked) {
    if (!state.dailyLogs[dateKey]) {
      state.dailyLogs[dateKey] = {};
    }
    state.dailyLogs[dateKey][itemKey] = checked;
    saveState();
    renderAll();
  }

  function getDayCompletionStats(dateKey) {
    const keys = getChecklistKeysForDate(dateKey);
    const log = getLogForDate(dateKey);
    let done = 0;
    keys.forEach((k) => {
      if (log[k]) done++;
    });
    const mealKeys = keys.filter((k) => k === 'breakfast' || k === 'lunch' || k === 'dinner');
    const mealDone = mealKeys.every((k) => !!log[k]);
    return {
      done,
      total: keys.length,
      pct: Math.round((done / keys.length) * 100),
      isComplete: done === keys.length,
      mealDone,
      stretchDone: !!log.stretch,
      workoutDone: !!log.workout
    };
  }

  function computeMonthlyStats(year, month) {
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    let totalItems = 0;
    let doneItems = 0;
    let workoutDays = 0;
    let stretchDays = 0;
    let completeDays = 0;

    for (let d = 1; d <= daysInMonth; d++) {
      const key = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const st = getDayCompletionStats(key);
      totalItems += st.total;
      doneItems += st.done;
      if (st.workoutDone) workoutDays++;
      if (st.stretchDone) stretchDays++;
      if (st.isComplete) completeDays++;
    }

    // Streak calculation backwards from today
    let streak = 0;
    const cursor = getToday();
    for (let i = 0; i < 180; i++) {
      const k = formatDateKey(cursor);
      const st = getDayCompletionStats(k);
      if (st.workoutDone || st.pct >= 50) {
        streak++;
      } else if (i === 0) {
        // Today not checked yet — still allow checking yesterday
      } else {
        break;
      }
      cursor.setDate(cursor.getDate() - 1);
    }

    return {
      daysInMonth,
      overallPct: totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0,
      doneItems,
      totalItems,
      workoutDays,
      stretchDays,
      completeDays,
      streak
    };
  }

  // ---------- Rendering ----------
  function renderHeaderAndBanner() {
    const p = state.profile;
    const m = state.metrics;
    const levelCfg = DATA.levels[p.level];
    const durCfg = getDurationConfig();
    const phase = getCurrentPhase();

    headerSubtitle.textContent = `${levelCfg.label} · ${durCfg.label} · ${state.currentWeek}주차`;

    planBadges.innerHTML = `
      <span class="plan-pill level">${levelCfg.badge}</span>
      <span class="plan-pill">${durCfg.label} (${durCfg.short})</span>
      <span class="plan-pill">${GOAL_LABELS[m.effectiveGoal]}</span>
      <span class="plan-pill stretch">밴드 스트레칭 포함</span>
    `;
    phaseTitle.textContent = phase.name;
    phaseNote.textContent = phase.note;

    currentWeekLabel.textContent = `${state.currentWeek}주차`;
    totalWeeksLabel.textContent = `/ ${durCfg.weeks}주`;
    btnPrevWeek.disabled = state.currentWeek <= 1;
    btnNextWeek.disabled = state.currentWeek >= durCfg.weeks;

    dailyKcalPill.textContent = `하루 목표 ${m.targetKcal.toLocaleString('ko-KR')} kcal · 탄 ${m.macros.carbs}g / 단 ${m.macros.protein}g / 지 ${m.macros.fat}g`;

    const curMonthStats = computeMonthlyStats(todayDate.getFullYear(), todayDate.getMonth());
    miniMonthStat.textContent = `이번 달 달성률 ${curMonthStats.overallPct}% · 운동 ${curMonthStats.workoutDays}일`;
  }

  function renderDayTabs() {
    dayTabs.innerHTML = DATA.days
      .map((day, idx) => {
        const dayPlan = state.plan[idx];
        const dateKey = getDateKeyForCurrentWeekDay(idx);
        const isToday = dateKey === todayKey;
        const isActive = idx === state.selectedDay;
        const st = getDayCompletionStats(dateKey);

        return `
          <button type="button" class="day-tab ${isActive ? 'active' : ''}" data-day-index="${idx}" role="tab" aria-selected="${isActive}">
            <span class="day-tab-top">
              <span class="day-tab-label">${day.label}</span>
              ${isToday ? '<span class="today-dot">오늘</span>' : ''}
            </span>
            ${day.isWeekend ? '<span class="weekend-tag">점심+</span>' : `<span class="day-tab-sub">${escapeHtml(dayPlan.workout.category)}</span>`}
            <span class="day-tab-dots" aria-hidden="true">
              <span class="dot ${st.mealDone ? 'done' : ''}" title="식단"></span>
              <span class="dot ${st.stretchDone ? 'done' : ''}" title="밴드 스트레칭"></span>
              <span class="dot ${st.workoutDone ? 'done' : ''}" title="운동"></span>
            </span>
          </button>
        `;
      })
      .join('');
  }

  function renderBreakfastCard(dateKey, breakfast) {
    const log = getLogForDate(dateKey);
    const checked = !!log.breakfast;

    return `
      <article class="card meal-card breakfast ${checked ? 'is-done' : ''}">
        <div class="card-head-row">
          <span class="type-badge breakfast">☀️ 아침 (매일 고정 · ${breakfast.prepMin}분 컷)</span>
          <label class="check-pill no-print ${checked ? 'checked' : ''}">
            <input type="checkbox" data-log-date="${dateKey}" data-log-item="breakfast" ${checked ? 'checked' : ''} />
            <span>완료</span>
          </label>
        </div>

        <h4 class="meal-title">${escapeHtml(breakfast.name)}</h4>

        <select class="fixed-breakfast-select no-print" data-fixed-breakfast-select aria-label="매일 고정 아침 변경">
          ${DATA.quickBreakfasts
            .map(
              (b) =>
                `<option value="${b.id}" ${b.id === breakfast.id ? 'selected' : ''}>매일 아침 변경: ${escapeHtml(b.name)} (${b.kcal}kcal)</option>`
            )
            .join('')}
        </select>

        <div class="meta-chips">
          <span class="meta-chip kcal">${breakfast.kcal} kcal</span>
          <span class="meta-chip">단백질 ${breakfast.protein}g</span>
          <span class="meta-chip">탄수 ${breakfast.carbs}g</span>
          <span class="meta-chip">지방 ${breakfast.fat}g</span>
        </div>

        <ul class="meal-items-list">
          ${breakfast.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
        </ul>

        <div class="tip-box"><strong>직장인 TIP:</strong> ${escapeHtml(breakfast.tip)}</div>
      </article>
    `;
  }

  function renderDynamicMealCard(dayIndex, dateKey, mealType, meal) {
    const isLunch = mealType === 'lunch';
    const icon = isLunch ? '🍱' : '🌙';
    const label = isLunch ? '주말 점심 식단' : '저녁 식단';
    const log = getLogForDate(dateKey);
    const checked = !!log[mealType];

    return `
      <article class="card meal-card ${mealType} ${checked ? 'is-done' : ''}">
        <div class="card-head-row">
          <span class="type-badge ${mealType}">${icon} ${label}</span>
          <div class="card-mini-actions no-print">
            <button type="button" class="swap-btn" data-swap-meal="${mealType}" data-day-index="${dayIndex}">메뉴 교체</button>
            <label class="check-pill ${checked ? 'checked' : ''}">
              <input type="checkbox" data-log-date="${dateKey}" data-log-item="${mealType}" ${checked ? 'checked' : ''} />
              <span>완료</span>
            </label>
          </div>
        </div>

        <h4 class="meal-title">${escapeHtml(meal.name)}</h4>

        <div class="meta-chips">
          <span class="meta-chip kcal">${meal.kcal} kcal</span>
          <span class="meta-chip">단백질 ${meal.protein}g</span>
          <span class="meta-chip">탄수 ${meal.carbs}g</span>
          <span class="meta-chip">지방 ${meal.fat}g</span>
          <span class="meta-chip">준비 약 ${meal.prepMin}분</span>
        </div>

        <ul class="meal-items-list">
          ${meal.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
        </ul>

        <div class="tip-box"><strong>TIP:</strong> ${escapeHtml(meal.tip)}</div>
      </article>
    `;
  }

  function renderBandWarmupCard(dateKey, warmup) {
    const log = getLogForDate(dateKey);
    const checked = !!log.stretch;

    return `
      <article class="card stretch-card ${checked ? 'is-done' : ''}">
        <div class="card-head-row">
          <span class="type-badge stretch">🧘 STEP 1 · 운동 전 밴드 스트레칭 (약 ${warmup.durationMin}분)</span>
          <label class="check-pill stretch-pill no-print ${checked ? 'checked' : ''}">
            <input type="checkbox" data-log-date="${dateKey}" data-log-item="stretch" ${checked ? 'checked' : ''} />
            <span>스트레칭 완료</span>
          </label>
        </div>

        <div class="workout-title-row">
          <h4 class="workout-title">${escapeHtml(warmup.title)}</h4>
        </div>
        <p class="stretch-sub">${escapeHtml(warmup.bandTip)}</p>

        <div class="stretch-grid">
          ${warmup.exercises
            .map(
              (ex) => `
              <div class="stretch-item">
                <div>
                  <h5>${escapeHtml(ex.name)}</h5>
                  <div class="stretch-presc">${escapeHtml(ex.prescription)}</div>
                  <p class="stretch-tip">${escapeHtml(ex.tip)}</p>
                </div>
                <button type="button" class="timer-trigger-btn stretch-btn no-print" data-timer-sec="${ex.timerSec}" data-timer-name="${escapeHtml(ex.name)}">⏱ ${ex.timerSec}초</button>
              </div>
            `
            )
            .join('')}
        </div>
      </article>
    `;
  }

  function renderWorkoutCard(dayIndex, dateKey, workout) {
    const phase = getCurrentPhase();
    const log = getLogForDate(dateKey);
    const checked = !!log.workout;

    return `
      <article class="card workout-card ${checked ? 'is-done' : ''}">
        <div class="card-head-row">
          <span class="type-badge workout">💪 STEP 2 · 본 운동 (${escapeHtml(workout.category)})</span>
          <div class="card-mini-actions no-print">
            <button type="button" class="swap-btn" data-swap-workout="${dayIndex}">루틴 교체</button>
            <label class="check-pill ${checked ? 'checked' : ''}">
              <input type="checkbox" data-log-date="${dateKey}" data-log-item="workout" ${checked ? 'checked' : ''} />
              <span>운동 완료</span>
            </label>
          </div>
        </div>

        <div class="workout-title-row">
          <h4 class="workout-title">${escapeHtml(workout.title)}</h4>
          <div class="meta-chips">
            <span class="meta-chip kcal">${state.currentWeek}주차 적용</span>
            <span class="meta-chip">약 ${workout.durationMin}분</span>
            <span class="meta-chip">소모 약 ${workout.estKcal} kcal</span>
            <span class="meta-chip">${escapeHtml(workout.intensity)}</span>
          </div>
        </div>

        <div class="exercise-list">
          ${workout.exercises
            .map((ex, i) => {
              const presc = formatPrescription(ex, phase);
              const restText = ex.restSec > 0 ? `세트 간 휴식 ${ex.restSec}초` : '편안히 진행';
              const timerBtn = ex.timerSec
                ? `<button type="button" class="timer-trigger-btn no-print" data-timer-sec="${ex.timerSec}" data-timer-name="${escapeHtml(ex.name)}">⏱ ${ex.timerSec}초 타이머</button>`
                : ex.restSec > 0
                  ? `<button type="button" class="timer-trigger-btn no-print" data-timer-sec="${ex.restSec}" data-timer-name="${escapeHtml(ex.name)} 휴식">⏱ 휴식 ${ex.restSec}초</button>`
                  : '';

              return `
                <div class="exercise-item">
                  <div class="exercise-num">${i + 1}</div>
                  <div class="exercise-main">
                    <h4>${escapeHtml(ex.name)}</h4>
                    <div class="exercise-meta">
                      <span>${escapeHtml(presc)}</span>
                      <span class="target">· ${escapeHtml(ex.target)}</span>
                      <span class="rest">· ${restText}</span>
                    </div>
                    <p class="exercise-tip">${escapeHtml(ex.tip)}</p>
                  </div>
                  ${timerBtn}
                </div>
              `;
            })
            .join('')}
        </div>
      </article>
    `;
  }

  function renderDayDetail() {
    const idx = state.selectedDay;
    const day = DATA.days[idx];
    const dayPlan = state.plan[idx];
    const dateKey = getDateKeyForCurrentWeekDay(idx);
    const dObj = parseDateKey(dateKey);
    const breakfast = getSelectedBreakfast();
    const warmup = DATA.bandWarmups[dayPlan.workout.warmupKey] || DATA.bandWarmups.combo;

    const plannedKcal = breakfast.kcal + (dayPlan.lunch ? dayPlan.lunch.kcal : 0) + dayPlan.dinner.kcal;
    const remainKcal = Math.max(0, state.metrics.targetKcal - plannedKcal);
    const kcalSummary = day.isWeekend
      ? `아침+점심+저녁 합계 ${plannedKcal.toLocaleString('ko-KR')} kcal · 간식 여유 약 ${remainKcal} kcal`
      : `아침+저녁 합계 ${plannedKcal.toLocaleString('ko-KR')} kcal · 직장 점심/간식 권장 약 ${Math.max(400, remainKcal)} kcal`;

    dayDetailContent.innerHTML = `
      <div class="day-detail-header">
        <h3>
          ${day.full} 플랜
          <span class="day-date-tag">${dObj.getMonth() + 1}월 ${dObj.getDate()}일${dateKey === todayKey ? ' · 오늘' : ''}</span>
        </h3>
        <span class="day-kcal-summary">${kcalSummary}</span>
      </div>

      <div class="day-meals-grid ${day.isWeekend ? 'cols-3' : ''}">
        ${renderBreakfastCard(dateKey, breakfast)}
        ${day.isWeekend && dayPlan.lunch ? renderDynamicMealCard(idx, dateKey, 'lunch', dayPlan.lunch) : ''}
        ${renderDynamicMealCard(idx, dateKey, 'dinner', dayPlan.dinner)}
      </div>

      <div class="workout-stack">
        ${renderBandWarmupCard(dateKey, warmup)}
        ${renderWorkoutCard(idx, dateKey, dayPlan.workout)}
      </div>
    `;
  }

  function renderWeekOverview() {
    const breakfast = getSelectedBreakfast();
    const phase = getCurrentPhase();

    weekGrid.innerHTML = state.plan
      .map((dayPlan, idx) => {
        const day = DATA.days[idx];
        const dateKey = getDateKeyForCurrentWeekDay(idx);
        const log = getLogForDate(dateKey);
        const warmup = DATA.bandWarmups[dayPlan.workout.warmupKey] || DATA.bandWarmups.combo;
        const totalKcal = breakfast.kcal + (dayPlan.lunch ? dayPlan.lunch.kcal : 0) + dayPlan.dinner.kcal;

        return `
          <article class="card week-day-card">
            <div class="week-day-head">
              <h3>${day.full}${day.isWeekend ? ' (주말)' : ''}</h3>
              <span class="week-day-kcal">식단 ${totalKcal} kcal · 스트레칭+운동 ${warmup.durationMin + dayPlan.workout.durationMin}분</span>
            </div>

            <div class="week-row">
              <div class="week-row-top">
                <span class="type-badge breakfast">☀️ 아침 (매일 고정)</span>
                <label class="check-pill no-print ${log.breakfast ? 'checked' : ''}">
                  <input type="checkbox" data-log-date="${dateKey}" data-log-item="breakfast" ${log.breakfast ? 'checked' : ''} />
                  <span>완료</span>
                </label>
              </div>
              <div class="week-row-title">${escapeHtml(breakfast.name)} (${breakfast.kcal} kcal)</div>
            </div>

            ${
              day.isWeekend && dayPlan.lunch
                ? `
                <div class="week-row">
                  <div class="week-row-top">
                    <span class="type-badge lunch">🍱 주말 점심</span>
                    <label class="check-pill no-print ${log.lunch ? 'checked' : ''}">
                      <input type="checkbox" data-log-date="${dateKey}" data-log-item="lunch" ${log.lunch ? 'checked' : ''} />
                      <span>완료</span>
                    </label>
                  </div>
                  <div class="week-row-title">${escapeHtml(dayPlan.lunch.name)} (${dayPlan.lunch.kcal} kcal)</div>
                  <div class="week-row-sub">${escapeHtml(dayPlan.lunch.items.join(' · '))}</div>
                </div>
              `
                : ''
            }

            <div class="week-row">
              <div class="week-row-top">
                <span class="type-badge dinner">🌙 저녁</span>
                <label class="check-pill no-print ${log.dinner ? 'checked' : ''}">
                  <input type="checkbox" data-log-date="${dateKey}" data-log-item="dinner" ${log.dinner ? 'checked' : ''} />
                  <span>완료</span>
                </label>
              </div>
              <div class="week-row-title">${escapeHtml(dayPlan.dinner.name)} (${dayPlan.dinner.kcal} kcal)</div>
              <div class="week-row-sub">${escapeHtml(dayPlan.dinner.items.join(' · '))}</div>
            </div>

            <div class="week-row">
              <div class="week-row-top">
                <span class="type-badge stretch">🧘 밴드 스트레칭 (${warmup.durationMin}분)</span>
                <label class="check-pill stretch-pill no-print ${log.stretch ? 'checked' : ''}">
                  <input type="checkbox" data-log-date="${dateKey}" data-log-item="stretch" ${log.stretch ? 'checked' : ''} />
                  <span>완료</span>
                </label>
              </div>
              <div class="week-row-sub">${warmup.exercises.map((e) => escapeHtml(e.name)).join(' · ')}</div>
            </div>

            <div class="week-row">
              <div class="week-row-top">
                <span class="type-badge workout">💪 ${escapeHtml(dayPlan.workout.category)}</span>
                <label class="check-pill no-print ${log.workout ? 'checked' : ''}">
                  <input type="checkbox" data-log-date="${dateKey}" data-log-item="workout" ${log.workout ? 'checked' : ''} />
                  <span>완료</span>
                </label>
              </div>
              <div class="week-row-title">${escapeHtml(dayPlan.workout.title)}</div>
              <div class="week-row-sub">${dayPlan.workout.exercises.map((e) => `${escapeHtml(e.name)} (${escapeHtml(formatPrescription(e, phase))})`).join(' / ')}</div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderMonthView() {
    const year = state.calendarYear;
    const month = state.calendarMonth;
    const stats = computeMonthlyStats(year, month);

    monthKpiGrid.innerHTML = `
      <div class="card kpi-card">
        <span class="kpi-label">${month + 1}월 종합 달성률</span>
        <strong class="kpi-value">${stats.overallPct}%</strong>
        <div class="progress-track"><div class="progress-fill" style="width:${stats.overallPct}%"></div></div>
        <span class="kpi-sub">총 ${stats.doneItems} / ${stats.totalItems} 항목 완료</span>
      </div>
      <div class="card kpi-card">
        <span class="kpi-label">풀업·푸쉬업·복근 운동</span>
        <strong class="kpi-value">${stats.workoutDays}일</strong>
        <span class="kpi-sub">${stats.daysInMonth}일 중 운동 완료 일수</span>
      </div>
      <div class="card kpi-card">
        <span class="kpi-label">밴드 스트레칭</span>
        <strong class="kpi-value">${stats.stretchDays}일</strong>
        <span class="kpi-sub">부상 방지 워밍업 실천</span>
      </div>
      <div class="card kpi-card">
        <span class="kpi-label">연속 실천 스트릭</span>
        <strong class="kpi-value">🔥 ${stats.streak}일</strong>
        <span class="kpi-sub">100% 완벽 달성 ${stats.completeDays}일</span>
      </div>
    `;

    calendarMonthTitle.textContent = `${year}년 ${month + 1}월`;

    const firstDayOfMonth = new Date(year, month, 1);
    const startOffset = getMondayBasedDayIndex(firstDayOfMonth);
    const daysInMonth = stats.daysInMonth;

    const cells = [];
    for (let i = 0; i < startOffset; i++) {
      cells.push('<div class="cal-cell empty" aria-hidden="true"></div>');
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const key = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const st = getDayCompletionStats(key);
      const isWeekend = isWeekendDateKey(key);
      const isToday = key === todayKey;
      const isSelected = key === state.selectedDateKey;

      const classes = ['cal-cell'];
      if (isWeekend) classes.push('is-weekend');
      if (isToday) classes.push('today');
      if (isSelected) classes.push('selected');
      if (st.isComplete) classes.push('complete');
      else if (st.done > 0) classes.push('partial');

      cells.push(`
        <button type="button" class="${classes.join(' ')}" data-cal-date="${key}">
          <span class="cal-day-num">${d}</span>
          <span class="cal-pct">${st.done > 0 ? `${st.pct}%` : '-'}</span>
          <span class="cal-dots" aria-hidden="true">
            <span class="cal-dot meal ${st.mealDone ? 'on' : ''}"></span>
            <span class="cal-dot stretch ${st.stretchDone ? 'on' : ''}"></span>
            <span class="cal-dot workout ${st.workoutDone ? 'on' : ''}"></span>
          </span>
        </button>
      `);
    }

    calendarGrid.innerHTML = cells.join('');
    renderSelectedDateChecklist();
  }

  function renderSelectedDateChecklist() {
    const key = state.selectedDateKey;
    const dObj = parseDateKey(key);
    const dayIdx = getMondayBasedDayIndex(dObj);
    const dayInfo = DATA.days[dayIdx];
    const dayPlan = state.plan[dayIdx];
    const breakfast = getSelectedBreakfast();
    const log = getLogForDate(key);
    const st = getDayCompletionStats(key);

    const items = [
      { key: 'breakfast', icon: '☀️', title: '아침 식단 (매일 고정)', sub: breakfast.name },
      ...(dayInfo.isWeekend && dayPlan.lunch
        ? [{ key: 'lunch', icon: '🍱', title: '주말 점심 식단', sub: dayPlan.lunch.name }]
        : []),
      { key: 'dinner', icon: '🌙', title: '저녁 식단', sub: dayPlan.dinner.name },
      { key: 'stretch', icon: '🧘', title: '운동 전 밴드 스트레칭', sub: '어깨·견갑·손목 6분 워밍업' },
      { key: 'workout', icon: '💪', title: '풀업·푸쉬업·복근 운동', sub: dayPlan.workout.title }
    ];

    dateChecklistCard.innerHTML = `
      <div class="checklist-head">
        <div>
          <h4>${dObj.getMonth() + 1}월 ${dObj.getDate()}일 (${dayInfo.label}) 체크리스트</h4>
          <span class="kpi-sub">${st.done} / ${st.total} 완료 (${st.pct}%)</span>
        </div>
        <button type="button" class="btn btn-outline btn-sm" data-complete-all-date="${key}">
          ${st.isComplete ? '모두 해제' : '하루 모두 완료'}
        </button>
      </div>

      <div class="checklist-items">
        ${items
          .map((item) => {
            const checked = !!log[item.key];
            return `
              <label class="checklist-row ${checked ? 'checked' : ''}">
                <div class="checklist-row-left">
                  <input type="checkbox" data-log-date="${key}" data-log-item="${item.key}" ${checked ? 'checked' : ''} />
                  <div>
                    <div class="checklist-row-title">${item.icon} ${item.title}</div>
                    <div class="checklist-row-sub">${escapeHtml(item.sub)}</div>
                  </div>
                </div>
              </label>
            `;
          })
          .join('')}
      </div>
    `;
  }

  function syncViewModeUI() {
    mainTabs.forEach((btn) => {
      const active = btn.dataset.view === state.viewMode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    mobNavBtns.forEach((btn) => {
      const active = btn.dataset.mobView === state.viewMode;
      btn.classList.toggle('active', active);
    });

    dayViewContainer.hidden = state.viewMode !== 'day';
    weekViewContainer.hidden = state.viewMode !== 'week';
    monthViewContainer.hidden = state.viewMode !== 'month';
  }

  function renderAll() {
    if (!state.profile || !state.plan || !state.metrics) {
      onboardingSection.hidden = false;
      dashboardSection.hidden = true;
      headerActions.hidden = true;
      mobileBottomNav.hidden = true;
      headerSubtitle.textContent = '직장인 맞춤 식단 & 풀업·푸쉬업·복근 홈트 플래너';
      return;
    }

    onboardingSection.hidden = true;
    dashboardSection.hidden = false;
    headerActions.hidden = false;
    mobileBottomNav.hidden = false;

    renderHeaderAndBanner();
    renderDayTabs();
    renderDayDetail();
    renderWeekOverview();
    renderMonthView();
    syncViewModeUI();
  }

  // ---------- Profile Modal ("내 정보") ----------
  function openProfileModal() {
    if (!state.profile || !state.metrics) return;
    const p = state.profile;
    const m = state.metrics;

    profBmiValue.textContent = m.bmi.toFixed(1);
    profBmiBadge.textContent = m.bmiInfo.label;
    profBmiBadge.className = `status-pill ${m.bmiInfo.tone}`;
    profIdealWeight.textContent = `표준 ${m.minIdeal}~${m.maxIdeal}kg`;
    profBmiMarker.style.left = `${getBmiMarkerPercent(m.bmi)}%`;

    profGoalBadge.textContent = `${m.isAutoGoal ? '자동 · ' : ''}${GOAL_LABELS[m.effectiveGoal]}`;
    profKcalValue.textContent = m.targetKcal.toLocaleString('ko-KR');
    profMacroText.textContent = `기초대사량 ${m.bmr} kcal · 탄 ${m.macros.carbs}g / 단 ${m.macros.protein}g / 지 ${m.macros.fat}g`;

    pfHeight.value = p.height;
    pfWeight.value = p.weight;
    pfGender.value = p.gender || 'unspecified';
    pfAge.value = p.age || '';
    pfActivity.value = p.activity || 'sedentary';
    pfGoal.value = p.goal || 'auto';
    pfLevel.value = p.level || 'beginner';
    pfDuration.value = String(p.durationMonths || 1);
    populateQuickBreakfastSelect(pfQuickBreakfast, p.quickBreakfastId);

    pfError.hidden = true;
    profileModalBackdrop.hidden = false;
  }

  function closeProfileModal() {
    profileModalBackdrop.hidden = true;
  }

  // ---------- Export Plain Text ----------
  function buildPlainTextPlan() {
    const p = state.profile;
    const m = state.metrics;
    const levelCfg = DATA.levels[p.level];
    const durCfg = getDurationConfig();
    const phase = getCurrentPhase();
    const breakfast = getSelectedBreakfast();

    const lines = [
      `[FitPlan — ${levelCfg.label} · ${durCfg.label} (${state.currentWeek}주차)]`,
      `진행 단계: ${phase.name}`,
      `하루 목표: ${m.targetKcal} kcal (탄 ${m.macros.carbs}g / 단 ${m.macros.protein}g / 지 ${m.macros.fat}g)`,
      `매일 고정 아침: ${breakfast.name} (${breakfast.kcal} kcal)`,
      ''
    ];

    state.plan.forEach((d, i) => {
      const day = DATA.days[i];
      const warmup = DATA.bandWarmups[d.workout.warmupKey] || DATA.bandWarmups.combo;
      lines.push(`■ ${day.full}`);
      lines.push(`  - 아침(고정): ${breakfast.name} (${breakfast.kcal} kcal)`);
      if (day.isWeekend && d.lunch) {
        lines.push(`  - 주말 점심: ${d.lunch.name} (${d.lunch.kcal} kcal)`);
      }
      lines.push(`  - 저녁: ${d.dinner.name} (${d.dinner.kcal} kcal)`);
      lines.push(`  - 운동 전 밴드 스트레칭 (${warmup.durationMin}분): ${warmup.exercises.map((e) => e.name).join(', ')}`);
      lines.push(`  - 홈트 (${d.workout.title}):`);
      d.workout.exercises.forEach((ex) => {
        lines.push(`      · ${ex.name} (${formatPrescription(ex, phase)})`);
      });
      lines.push('');
    });

    return lines.join('\n');
  }

  async function copyPlanToClipboard() {
    if (!state.plan) return;
    const text = buildPlainTextPlan();
    try {
      await navigator.clipboard.writeText(text);
      showToast('주간 식단·홈트 계획이 복사되었습니다!');
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast('주간 식단·홈트 계획이 복사되었습니다!');
    }
  }

  // ---------- Timer ----------
  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function updateTimerUI() {
    timerExerciseName.textContent = timer.label;
    timerDisplay.textContent = formatTime(timer.remaining);
    timerToggleBtn.textContent = timer.running ? '일시정지' : (timer.remaining === 0 ? '다시 시작' : '시작');
  }

  function stopTimerInterval() {
    if (timer.intervalId) {
      clearInterval(timer.intervalId);
      timer.intervalId = null;
    }
    timer.running = false;
  }

  function openTimer(seconds, label, autoStart = false) {
    stopTimerInterval();
    timer.baseSeconds = seconds;
    timer.remaining = seconds;
    timer.label = label;
    timerDock.hidden = false;
    updateTimerUI();
    if (autoStart) startTimer();
  }

  function startTimer() {
    if (timer.running) return;
    if (timer.remaining <= 0) timer.remaining = timer.baseSeconds;
    timer.running = true;
    updateTimerUI();
    timer.intervalId = setInterval(() => {
      timer.remaining -= 1;
      if (timer.remaining <= 0) {
        timer.remaining = 0;
        stopTimerInterval();
        updateTimerUI();
        playBeep();
        showToast(`⏱ "${timer.label}" 타이머 완료!`);
        return;
      }
      updateTimerUI();
    }, 1000);
  }

  // ---------- Validation & Persistence ----------
  function validateBodyInputs(height, weight, age) {
    if (!Number.isFinite(height) || height < 110 || height > 230) {
      return '키는 110cm ~ 230cm 사이의 숫자로 입력해 주세요.';
    }
    if (!Number.isFinite(weight) || weight < 30 || weight > 200) {
      return '몸무게는 30kg ~ 200kg 사이의 숫자로 입력해 주세요.';
    }
    if (age !== null && (!Number.isFinite(age) || age < 14 || age > 90)) {
      return '나이는 14세 ~ 90세 사이로 입력하거나 비워 두세요.';
    }
    return null;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // ignore
    }
  }

  function loadState() {
    populateQuickBreakfastSelect(obQuickBreakfast, DATA.quickBreakfasts[0].id);

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        renderAll();
        return;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.profile || !parsed.plan || !parsed.metrics) {
        renderAll();
        return;
      }
      state = {
        ...state,
        ...parsed,
        calendarYear: parsed.calendarYear ?? todayDate.getFullYear(),
        calendarMonth: parsed.calendarMonth ?? todayDate.getMonth(),
        selectedDateKey: parsed.selectedDateKey || todayKey
      };
      renderAll();
    } catch (_) {
      renderAll();
    }
  }

  // ---------- Event Listeners ----------
  onboardingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    obError.hidden = true;

    const height = parseFloat(obHeight.value);
    const weight = parseFloat(obWeight.value);
    const age = obAge.value.trim() ? parseInt(obAge.value.trim(), 10) : null;
    const err = validateBodyInputs(height, weight, age);
    if (err) {
      obError.textContent = err;
      obError.hidden = false;
      return;
    }

    const goal = onboardingForm.querySelector('input[name="obGoal"]:checked')?.value || 'auto';
    const level = onboardingForm.querySelector('input[name="obLevel"]:checked')?.value || 'beginner';
    const durationMonths = Number(onboardingForm.querySelector('input[name="obDuration"]:checked')?.value || 1);

    const profile = {
      height,
      weight,
      age,
      gender: obGender.value,
      activity: obActivity.value,
      goal,
      level,
      durationMonths,
      quickBreakfastId: obQuickBreakfast.value
    };

    const metrics = calculateMetrics(profile);
    const plan = generateWeeklyPlan(profile, metrics);

    state.profile = profile;
    state.metrics = metrics;
    state.currentWeek = 1;
    state.plan = plan;
    state.selectedDay = getMondayBasedDayIndex(todayDate);
    state.viewMode = 'day';

    saveState();
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast('맞춤 플랜이 시작되었습니다! 신체 정보는 상단 [내 정보]에서 관리할 수 있어요.');
  });

  // Profile Modal Save
  profileForm.addEventListener('submit', (e) => {
    e.preventDefault();
    pfError.hidden = true;

    const height = parseFloat(pfHeight.value);
    const weight = parseFloat(pfWeight.value);
    const age = pfAge.value.trim() ? parseInt(pfAge.value.trim(), 10) : null;
    const err = validateBodyInputs(height, weight, age);
    if (err) {
      pfError.textContent = err;
      pfError.hidden = false;
      return;
    }

    const prevGoal = state.metrics?.effectiveGoal;
    const prevLevel = state.profile?.level;

    const newProfile = {
      height,
      weight,
      age,
      gender: pfGender.value,
      activity: pfActivity.value,
      goal: pfGoal.value,
      level: pfLevel.value,
      durationMonths: Number(pfDuration.value),
      quickBreakfastId: pfQuickBreakfast.value
    };

    const newMetrics = calculateMetrics(newProfile);
    const maxWeeks = DATA.durations[newProfile.durationMonths].weeks;

    state.profile = newProfile;
    state.metrics = newMetrics;
    state.currentWeek = Math.min(state.currentWeek, maxWeeks);

    // Regenerate weekly meals/workouts if goal or level changed
    if (prevGoal !== newMetrics.effectiveGoal || prevLevel !== newProfile.level) {
      state.plan = generateWeeklyPlan(newProfile, newMetrics);
    }

    saveState();
    renderAll();
    closeProfileModal();
    showToast('내 정보와 운동 플랜을 업데이트했습니다!');
  });

  btnOpenProfile.addEventListener('click', openProfileModal);
  btnCloseProfile.addEventListener('click', closeProfileModal);
  btnCancelProfile.addEventListener('click', closeProfileModal);
  profileModalBackdrop.addEventListener('click', (e) => {
    if (e.target === profileModalBackdrop) closeProfileModal();
  });

  btnResetAll.addEventListener('click', () => {
    if (!window.confirm('신체 정보와 월간 진행 기록을 모두 초기화하고 처음 설정으로 돌아갈까요?')) {
      return;
    }
    localStorage.removeItem(STORAGE_KEY);
    state = {
      profile: null,
      metrics: null,
      currentWeek: 1,
      plan: null,
      dailyLogs: {},
      selectedDay: getMondayBasedDayIndex(todayDate),
      viewMode: 'day',
      calendarYear: todayDate.getFullYear(),
      calendarMonth: todayDate.getMonth(),
      selectedDateKey: todayKey
    };
    closeProfileModal();
    onboardingForm.reset();
    populateQuickBreakfastSelect(obQuickBreakfast, DATA.quickBreakfasts[0].id);
    renderAll();
    showToast('모든 설정이 초기화되었습니다.');
  });

  // Week Stepper
  btnPrevWeek.addEventListener('click', () => {
    if (state.currentWeek > 1) {
      state.currentWeek -= 1;
      saveState();
      renderAll();
    }
  });

  btnNextWeek.addEventListener('click', () => {
    const maxWeeks = getDurationConfig().weeks;
    if (state.currentWeek < maxWeeks) {
      state.currentWeek += 1;
      saveState();
      renderAll();
    }
  });

  // Main View Tabs
  mainTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.viewMode = btn.dataset.view;
      saveState();
      syncViewModeUI();
      if (state.viewMode === 'month') renderMonthView();
    });
  });

  // Mobile Bottom Nav
  mobNavBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.viewMode = btn.dataset.mobView;
      saveState();
      syncViewModeUI();
      if (state.viewMode === 'month') renderMonthView();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  if (mobProfileBtn) {
    mobProfileBtn.addEventListener('click', openProfileModal);
  }

  // Day Tabs
  dayTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-day-index]');
    if (!btn) return;
    state.selectedDay = Number(btn.dataset.dayIndex);
    saveState();
    renderDayTabs();
    renderDayDetail();
  });

  // Shuffle Dinners & Weekend Lunches
  btnShuffleMeals.addEventListener('click', () => {
    if (!state.profile || !state.metrics) return;
    const fresh = generateWeeklyPlan(state.profile, state.metrics);
    state.plan = state.plan.map((cur, idx) => ({
      ...cur,
      lunch: fresh[idx].lunch,
      dinner: fresh[idx].dinner
    }));
    saveState();
    renderAll();
    showToast('저녁과 주말 점심 식단 조합을 새로 구성했어요!');
  });

  // Calendar Navigation
  btnPrevMonth.addEventListener('click', () => {
    state.calendarMonth -= 1;
    if (state.calendarMonth < 0) {
      state.calendarMonth = 11;
      state.calendarYear -= 1;
    }
    saveState();
    renderMonthView();
  });

  btnNextMonth.addEventListener('click', () => {
    state.calendarMonth += 1;
    if (state.calendarMonth > 11) {
      state.calendarMonth = 0;
      state.calendarYear += 1;
    }
    saveState();
    renderMonthView();
  });

  btnTodayMonth.addEventListener('click', () => {
    state.calendarYear = todayDate.getFullYear();
    state.calendarMonth = todayDate.getMonth();
    state.selectedDateKey = todayKey;
    saveState();
    renderMonthView();
  });

  // Dashboard Event Delegation (Click & Change)
  dashboardSection.addEventListener('click', (e) => {
    const swapMealBtn = e.target.closest('[data-swap-meal]');
    if (swapMealBtn) {
      swapMeal(Number(swapMealBtn.dataset.dayIndex), swapMealBtn.dataset.swapMeal);
      return;
    }

    const swapWorkoutBtn = e.target.closest('[data-swap-workout]');
    if (swapWorkoutBtn) {
      swapWorkout(Number(swapWorkoutBtn.dataset.swapWorkout));
      return;
    }

    const timerBtn = e.target.closest('[data-timer-sec]');
    if (timerBtn) {
      openTimer(Number(timerBtn.dataset.timerSec), timerBtn.dataset.timerName || '타이머', true);
      return;
    }

    const calCell = e.target.closest('[data-cal-date]');
    if (calCell) {
      state.selectedDateKey = calCell.dataset.calDate;
      saveState();
      renderMonthView();
      if (window.innerWidth <= 960) {
        dateChecklistCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      return;
    }

    const completeAllBtn = e.target.closest('[data-complete-all-date]');
    if (completeAllBtn) {
      const dateKey = completeAllBtn.dataset.completeAllDate;
      const st = getDayCompletionStats(dateKey);
      const nextVal = !st.isComplete;
      const keys = getChecklistKeysForDate(dateKey);
      if (!state.dailyLogs[dateKey]) state.dailyLogs[dateKey] = {};
      keys.forEach((k) => {
        state.dailyLogs[dateKey][k] = nextVal;
      });
      saveState();
      renderAll();
      showToast(nextVal ? '하루 체크리스트를 모두 완료했어요! 🎉' : '체크를 모두 해제했어요.');
    }
  });

  dashboardSection.addEventListener('change', (e) => {
    const checkbox = e.target.closest('input[data-log-date]');
    if (checkbox) {
      toggleDateLogItem(checkbox.dataset.logDate, checkbox.dataset.logItem, checkbox.checked);
      return;
    }

    const fixedSelect = e.target.closest('[data-fixed-breakfast-select]');
    if (fixedSelect && state.profile) {
      state.profile.quickBreakfastId = fixedSelect.value;
      saveState();
      renderAll();
      showToast('매일 고정 아침 메뉴를 변경했습니다!');
    }
  });

  // Header actions
  btnCopyPlan.addEventListener('click', copyPlanToClipboard);
  btnPrintPlan.addEventListener('click', () => window.print());

  // Timer controls
  timerToggleBtn.addEventListener('click', () => {
    if (timer.running) {
      stopTimerInterval();
      updateTimerUI();
    } else {
      startTimer();
    }
  });

  timerResetBtn.addEventListener('click', () => {
    stopTimerInterval();
    timer.remaining = timer.baseSeconds;
    updateTimerUI();
  });

  timerRestBtn.addEventListener('click', () => {
    openTimer(60, '세트 간 휴식', true);
  });

  timerCloseBtn.addEventListener('click', () => {
    stopTimerInterval();
    timerDock.hidden = true;
  });

  // Escape closes modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !profileModalBackdrop.hidden) {
      closeProfileModal();
    }
  });

  // Init
  loadState();

  // ---------- PWA & Remote Version Update System ----------
  function getCurrentInstalledVersion() {
    return localStorage.getItem(APPLIED_VERSION_KEY) || APP_VERSION;
  }

  function refreshVersionLabel() {
    if (appVersionText) {
      appVersionText.textContent = `현재 버전 v${getCurrentInstalledVersion()}`;
    }
  }

  function showUpdatePrompt(info) {
    if (updateDismissedThisSession && !info?.forceShow) return;
    if (info?.version) {
      pendingRemoteVersion = info.version;
    }

    const parts = [];
    if (info?.version) parts.push(`최신 버전 v${info.version}`);
    if (info?.notes) parts.push(info.notes);

    if (parts.length > 0) {
      updateModalMeta.textContent = parts.join(' · ');
      updateModalMeta.hidden = false;
    } else {
      updateModalMeta.hidden = true;
    }

    updateModalDesc.textContent =
      '깃허브에 새로운 파일이 올라왔습니다. 지금 업데이트해도 내 정보와 한 달 진행 기록은 안전하게 유지됩니다.';
    updateModalBackdrop.hidden = false;
  }

  function hideUpdatePrompt() {
    updateModalBackdrop.hidden = true;
  }

  async function applyAppUpdate() {
    if (isReloadingForUpdate) return;
    isReloadingForUpdate = true;

    btnApplyUpdate.disabled = true;
    btnApplyUpdate.textContent = '업데이트 적용 중...';

    const targetVer = pendingRemoteVersion || APP_VERSION;
    try {
      localStorage.setItem(APPLIED_VERSION_KEY, targetVer);
      sessionStorage.setItem(JUST_UPDATED_KEY, targetVer);
    } catch (_) {
      // ignore
    }

    // 1. Delete old caches so browser downloads fresh HTML/CSS/JS
    if ('caches' in window) {
      try {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      } catch (_) {
        // ignore
      }
    }

    // 2. Activate waiting Service Worker if present
    if (waitingWorker) {
      waitingWorker.postMessage({ type: 'SKIP_WAITING' });
      // Fallback reload in case controllerchange does not fire quickly
      setTimeout(() => {
        window.location.reload();
      }, 900);
      return;
    }

    if (swRegistration) {
      try {
        await swRegistration.update();
      } catch (_) {
        // ignore
      }
    }

    // 3. Reload cleanly with cache-busting query if needed
    window.location.reload();
  }

  async function checkForAppUpdate(isManual = false) {
    if (window.location.protocol === 'file:') {
      if (isManual) showToast('로컬 파일 모드에서는 자동 업데이트 확인이 지원되지 않습니다.');
      return;
    }

    if (isManual) {
      updateDismissedThisSession = false;
    }

    // Ensure baseline applied version is recorded on first visit
    try {
      if (!localStorage.getItem(APPLIED_VERSION_KEY)) {
        localStorage.setItem(APPLIED_VERSION_KEY, APP_VERSION);
      }
    } catch (_) {
      // ignore
    }

    let foundUpdate = false;

    // Layer 1: Service Worker update check
    if (swRegistration) {
      try {
        await swRegistration.update();
        if (swRegistration.waiting) {
          waitingWorker = swRegistration.waiting;
          foundUpdate = true;
        }
      } catch (_) {
        // ignore offline errors
      }
    }

    // Layer 2: Remote version.json check (works reliably even on iOS PWA)
    try {
      const res = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
      if (res.ok) {
        const remote = await res.json();
        const installed = getCurrentInstalledVersion();
        if (remote && remote.version && remote.version !== installed) {
          foundUpdate = true;
          showUpdatePrompt({
            version: remote.version,
            notes: remote.notes,
            forceShow: isManual
          });
          return;
        }
      }
    } catch (_) {
      // offline or version.json unreachable
    }

    if (foundUpdate) {
      showUpdatePrompt({ forceShow: isManual });
    } else if (isManual) {
      showToast(`현재 최신 버전(v${getCurrentInstalledVersion()})을 사용 중입니다!`);
    }
  }

  btnApplyUpdate.addEventListener('click', applyAppUpdate);
  btnDismissUpdate.addEventListener('click', () => {
    updateDismissedThisSession = true;
    hideUpdatePrompt();
  });

  if (btnCheckUpdate) {
    btnCheckUpdate.addEventListener('click', () => {
      closeProfileModal();
      checkForAppUpdate(true);
    });
  }

  // Show toast right after a completed update reload
  try {
    const justUpdated = sessionStorage.getItem(JUST_UPDATED_KEY);
    if (justUpdated) {
      sessionStorage.removeItem(JUST_UPDATED_KEY);
      showToast(`✨ v${justUpdated} 최신 버전으로 업데이트가 완료되었어요!`);
    }
  } catch (_) {
    // ignore
  }

  // Sync baseline version when browser has already loaded a newer app.js bundle
  try {
    const prevCodeVer = localStorage.getItem(CODE_VERSION_KEY);
    if (prevCodeVer !== APP_VERSION) {
      localStorage.setItem(CODE_VERSION_KEY, APP_VERSION);
      localStorage.setItem(APPLIED_VERSION_KEY, APP_VERSION);
    } else if (!localStorage.getItem(APPLIED_VERSION_KEY)) {
      localStorage.setItem(APPLIED_VERSION_KEY, APP_VERSION);
    }
  } catch (_) {
    // ignore
  }

  refreshVersionLabel();

  // Register Service Worker & wire lifecycle update listeners
  if (window.location.protocol !== 'file:') {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (isReloadingForUpdate) {
          window.location.reload();
        }
      });
    }

    window.addEventListener('load', async () => {
      if ('serviceWorker' in navigator) {
        try {
          swRegistration = await navigator.serviceWorker.register('./sw.js');

          if (swRegistration.waiting) {
            waitingWorker = swRegistration.waiting;
            showUpdatePrompt({});
          }

          swRegistration.addEventListener('updatefound', () => {
            const installing = swRegistration.installing;
            if (!installing) return;
            installing.addEventListener('statechange', () => {
              if (installing.state === 'installed' && navigator.serviceWorker.controller) {
                waitingWorker = installing;
                showUpdatePrompt({});
              }
            });
          });
        } catch (_) {
          // ignore registration errors
        }
      }

      // Check version.json right after load
      checkForAppUpdate(false);
    });

    // Re-check whenever user reopens the installed PWA from background (critical on iOS & Android)
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        checkForAppUpdate(false);
      }
    });

    window.addEventListener('pageshow', (event) => {
      if (event.persisted) {
        checkForAppUpdate(false);
      }
    });
  }
})();
