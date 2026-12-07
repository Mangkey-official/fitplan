(() => {
  const DATA = window.FITPLAN_DATA;
  const STORAGE_KEY = 'fitplan_state_v1';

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
  const form = document.getElementById('planForm');
  const heightInput = document.getElementById('heightInput');
  const weightInput = document.getElementById('weightInput');
  const genderSelect = document.getElementById('genderSelect');
  const ageInput = document.getElementById('ageInput');
  const activitySelect = document.getElementById('activitySelect');
  const formError = document.getElementById('formError');

  const headerActions = document.getElementById('headerActions');
  const btnCopyPlan = document.getElementById('btnCopyPlan');
  const btnPrintPlan = document.getElementById('btnPrintPlan');

  const resultsSection = document.getElementById('resultsSection');
  const bmiBadge = document.getElementById('bmiBadge');
  const bmiValueEl = document.getElementById('bmiValue');
  const idealWeightText = document.getElementById('idealWeightText');
  const bmiMarker = document.getElementById('bmiMarker');
  const appliedGoalBadge = document.getElementById('appliedGoalBadge');
  const targetKcalValue = document.getElementById('targetKcalValue');
  const calorieBreakdownText = document.getElementById('calorieBreakdownText');
  const bmrHint = document.getElementById('bmrHint');
  const macroSummary = document.getElementById('macroSummary');
  const coachingNote = document.getElementById('coachingNote');

  const progressText = document.getElementById('progressText');
  const progressFill = document.getElementById('progressFill');
  const viewDayBtn = document.getElementById('viewDayBtn');
  const viewWeekBtn = document.getElementById('viewWeekBtn');
  const btnShuffleAll = document.getElementById('btnShuffleAll');

  const dayViewContainer = document.getElementById('dayViewContainer');
  const weekViewContainer = document.getElementById('weekViewContainer');
  const dayTabs = document.getElementById('dayTabs');
  const dayDetailContent = document.getElementById('dayDetailContent');
  const weekGrid = document.getElementById('weekGrid');

  // Timer DOM
  const timerDock = document.getElementById('timerDock');
  const timerExerciseName = document.getElementById('timerExerciseName');
  const timerDisplay = document.getElementById('timerDisplay');
  const timerToggleBtn = document.getElementById('timerToggleBtn');
  const timerResetBtn = document.getElementById('timerResetBtn');
  const timerRestBtn = document.getElementById('timerRestBtn');
  const timerCloseBtn = document.getElementById('timerCloseBtn');
  const toastEl = document.getElementById('toast');

  // App State
  let state = {
    inputs: null,
    metrics: null,
    plan: null, // array of 7 day plans: { breakfast, dinner, workout, isAltWorkout }
    checks: {}, // key: `${dayIdx}-${type}` => boolean
    selectedDay: 0,
    viewMode: 'day' // 'day' | 'week'
  };

  // Timer State
  let timer = {
    baseSeconds: 45,
    remaining: 45,
    running: false,
    intervalId: null,
    label: '플랭크'
  };

  let toastTimeout = null;

  // ---------- Utility Functions ----------
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  function shuffleArray(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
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
      // ignore audio restrictions
    }
  }

  // ---------- Health & Nutrition Calculations ----------
  function classifyBMI(bmi) {
    if (bmi < 18.5) return { label: '저체중', tone: 'under' };
    if (bmi < 23) return { label: '정상 체중', tone: 'normal' };
    if (bmi < 25) return { label: '과체중', tone: 'over' };
    if (bmi < 30) return { label: '비만 (1단계)', tone: 'obese' };
    return { label: '고도비만', tone: 'obese' };
  }

  function getBmiMarkerPercent(bmi) {
    // Visual segments: 0-22% (14..18.5), 22-50% (18.5..23), 50-68% (23..25), 68-100% (25..34)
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

  function calculateMetrics(inputs) {
    const heightM = inputs.height / 100;
    const bmi = inputs.weight / (heightM * heightM);
    const bmiInfo = classifyBMI(bmi);

    const minIdeal = +(18.5 * heightM * heightM).toFixed(1);
    const maxIdeal = +(22.9 * heightM * heightM).toFixed(1);

    const ageVal = inputs.age ? inputs.age : 30;
    let bmrBase = 10 * inputs.weight + 6.25 * inputs.height - 5 * ageVal;
    if (inputs.gender === 'male') bmrBase += 5;
    else if (inputs.gender === 'female') bmrBase -= 161;
    else bmrBase -= 78;

    const bmr = Math.round(Math.max(1050, bmrBase));
    const factor = ACTIVITY_FACTORS[inputs.activity] || 1.4;
    const tdee = Math.round(bmr * factor);

    // Determine effective goal
    let effectiveGoal = inputs.goal;
    let isAutoGoal = false;
    if (effectiveGoal === 'auto') {
      isAutoGoal = true;
      if (bmi < 18.5) effectiveGoal = 'bulk';
      else if (bmi >= 23) effectiveGoal = 'cut';
      else effectiveGoal = 'maintain';
    }

    const minKcalFloor = inputs.gender === 'male' ? 1500 : 1300;
    let targetKcal = tdee;
    if (effectiveGoal === 'cut') {
      targetKcal = Math.max(minKcalFloor, Math.round((tdee - 420) / 10) * 10);
    } else if (effectiveGoal === 'bulk') {
      targetKcal = Math.round((tdee + 350) / 10) * 10;
    } else {
      targetKcal = Math.round(tdee / 10) * 10;
    }

    // Protein / Fat / Carbs targets
    const proteinPerKg = effectiveGoal === 'bulk' ? 1.7 : effectiveGoal === 'cut' ? 1.6 : 1.3;
    const proteinG = Math.min(
      Math.round((targetKcal * 0.34) / 4),
      Math.max(55, Math.round(inputs.weight * proteinPerKg))
    );
    const fatG = Math.round((targetKcal * 0.25) / 9);
    const remainingKcal = Math.max(200, targetKcal - proteinG * 4 - fatG * 9);
    const carbsG = Math.round(remainingKcal / 4);

    // Low-impact workout selection for higher BMI during cut
    const useLowImpact = effectiveGoal === 'cut' && bmi >= 27;
    const workoutProfile = useLowImpact ? 'cut_low_impact' : effectiveGoal;

    // Coaching message
    let note = '';
    if (useLowImpact) {
      note = '무릎과 관절 부담을 줄이기 위해 점프 동작을 제외한 저충격·층간소음 Zero 홈트 루틴이 자동 배정되었습니다.';
    } else if (effectiveGoal === 'cut') {
      note = '근손실을 막기 위해 단백질 비중을 높였고, 유산소와 기초 근력을 번갈아 배치해 체지방 감량 효율을 높였습니다.';
    } else if (effectiveGoal === 'bulk') {
      note = '아침·저녁 모두 충분한 복합탄수화물과 고단백 식단으로 구성했고, 맨몸 근비대(느린 템포) 루틴을 중심으로 짰습니다.';
    } else {
      note = '현재 건강한 체중을 유지하면서 체력과 탄력을 끌어올릴 수 있도록 균형 잡힌 집밥형 식단과 전신 루틴을 구성했습니다.';
    }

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
      macros: { carbs: carbsG, protein: proteinG, fat: fatG },
      workoutProfile,
      useLowImpact,
      note
    };
  }

  // ---------- Weekly Plan Generation ----------
  function generateWeeklyPlan(metrics) {
    const mealPool = DATA.meals[metrics.effectiveGoal];
    const breakfasts = shuffleArray(mealPool.breakfast).slice(0, 7);
    const dinners = shuffleArray(mealPool.dinner).slice(0, 7);
    const workouts = DATA.workouts[metrics.workoutProfile];

    return DATA.days.map((day, idx) => ({
      dayIndex: idx,
      breakfast: breakfasts[idx],
      dinner: dinners[idx],
      workout: workouts[idx],
      altIndex: -1
    }));
  }

  function swapMeal(dayIndex, mealType) {
    if (!state.plan || !state.metrics) return;
    const pool = DATA.meals[state.metrics.effectiveGoal][mealType];
    const currentId = state.plan[dayIndex][mealType].id;
    const usedIds = new Set(state.plan.map((d) => d[mealType].id));

    // Prefer an unused meal in the current week, otherwise pick any other meal
    let candidates = pool.filter((m) => !usedIds.has(m.id));
    if (candidates.length === 0) {
      candidates = pool.filter((m) => m.id !== currentId);
    }
    const nextMeal = candidates[Math.floor(Math.random() * candidates.length)];
    if (!nextMeal) return;

    state.plan[dayIndex][mealType] = nextMeal;
    saveState();
    renderAll();
    showToast(`${DATA.days[dayIndex].full} ${mealType === 'breakfast' ? '아침' : '저녁'} 메뉴를 교체했어요.`);
  }

  function swapWorkout(dayIndex) {
    if (!state.plan || !state.metrics) return;
    const defaultWorkout = DATA.workouts[state.metrics.workoutProfile][dayIndex];
    const altPool = DATA.altWorkouts[state.metrics.effectiveGoal] || [];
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
    showToast(`${DATA.days[dayIndex].full} 홈트 루틴을 변경했어요.`);
  }

  // ---------- Rendering ----------
  function renderSummary() {
    const m = state.metrics;
    bmiValueEl.textContent = m.bmi.toFixed(1);
    bmiBadge.textContent = m.bmiInfo.label;
    bmiBadge.className = `status-pill ${m.bmiInfo.tone}`;
    idealWeightText.textContent = `표준 체중 ${m.minIdeal}~${m.maxIdeal}kg`;
    bmiMarker.style.left = `${getBmiMarkerPercent(m.bmi)}%`;

    const goalPrefix = m.isAutoGoal ? '자동 추천 · ' : '';
    appliedGoalBadge.textContent = `${goalPrefix}${GOAL_LABELS[m.effectiveGoal]}`;
    targetKcalValue.textContent = m.targetKcal.toLocaleString('ko-KR');

    // Average breakfast + dinner kcal across week
    const avgBD = Math.round(
      state.plan.reduce((sum, d) => sum + d.breakfast.kcal + d.dinner.kcal, 0) / 7
    );
    const avgLunchAllowance = Math.max(300, m.targetKcal - avgBD);
    let portionHint = '';
    if (avgLunchAllowance > 950) {
      portionHint = ' (활동량/체격이 커서 아침·저녁에 밥 반 공기나 간식을 보충해 주세요)';
    } else if (avgLunchAllowance < 420) {
      portionHint = ' (점심은 샐러드·단백질 위주로 가볍게 드시면 딱 맞아요)';
    }
    calorieBreakdownText.textContent =
      `아침·저녁 평균 약 ${avgBD.toLocaleString('ko-KR')} kcal · 점심 및 간식으로 약 ${avgLunchAllowance.toLocaleString('ko-KR')} kcal 권장${portionHint}`;

    bmrHint.textContent = `기초대사량 약 ${m.bmr.toLocaleString('ko-KR')} kcal`;
    macroSummary.innerHTML = `
      <div class="macro-chip"><span>탄수화물</span><strong>${m.macros.carbs}g</strong></div>
      <div class="macro-chip"><span>단백질</span><strong>${m.macros.protein}g</strong></div>
      <div class="macro-chip"><span>지방</span><strong>${m.macros.fat}g</strong></div>
    `;
    coachingNote.textContent = m.note;
  }

  function renderProgress() {
    const total = 21;
    let done = 0;
    for (let i = 0; i < 7; i++) {
      if (state.checks[`${i}-breakfast`]) done++;
      if (state.checks[`${i}-dinner`]) done++;
      if (state.checks[`${i}-workout`]) done++;
    }
    const pct = Math.round((done / total) * 100);
    progressText.textContent = `${done} / ${total} 완료 (${pct}%)`;
    progressFill.style.width = `${pct}%`;
  }

  function renderDayTabs() {
    dayTabs.innerHTML = DATA.days
      .map((day, idx) => {
        const plan = state.plan[idx];
        const isActive = idx === state.selectedDay;
        const bDone = !!state.checks[`${idx}-breakfast`];
        const dDone = !!state.checks[`${idx}-dinner`];
        const wDone = !!state.checks[`${idx}-workout`];
        return `
          <button type="button" class="day-tab ${isActive ? 'active' : ''}" data-day-index="${idx}" role="tab" aria-selected="${isActive}">
            <span class="day-tab-label">${day.label}</span>
            <span class="day-tab-sub">${escapeHtml(plan.workout.category)}</span>
            <span class="day-tab-dots" aria-hidden="true">
              <span class="dot ${bDone ? 'done' : ''}" title="아침"></span>
              <span class="dot ${dDone ? 'done' : ''}" title="저녁"></span>
              <span class="dot ${wDone ? 'done' : ''}" title="운동"></span>
            </span>
          </button>
        `;
      })
      .join('');
  }

  function renderMealCard(dayIndex, mealType, meal) {
    const isBreakfast = mealType === 'breakfast';
    const label = isBreakfast ? '아침 식단' : '저녁 식단';
    const icon = isBreakfast ? '☀️' : '🌙';
    const checkKey = `${dayIndex}-${mealType}`;
    const checked = !!state.checks[checkKey];

    return `
      <article class="card meal-card ${mealType} ${checked ? 'is-done' : ''}">
        <div class="card-head-row">
          <span class="type-badge ${mealType}">${icon} ${label}</span>
          <div class="card-mini-actions no-print">
            <button type="button" class="swap-btn" data-swap-meal="${mealType}" data-day-index="${dayIndex}">메뉴 교체</button>
            <label class="check-pill ${checked ? 'checked' : ''}">
              <input type="checkbox" data-check-key="${checkKey}" ${checked ? 'checked' : ''} />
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

        <div class="tip-box">
          <strong>TIP:</strong> ${escapeHtml(meal.tip)}
        </div>
      </article>
    `;
  }

  function renderWorkoutCard(dayIndex, workout) {
    const checkKey = `${dayIndex}-workout`;
    const checked = !!state.checks[checkKey];

    return `
      <article class="card workout-card ${checked ? 'is-done' : ''}">
        <div class="card-head-row">
          <span class="type-badge workout">🏋️ 집에서 하는 홈트레이닝 · ${escapeHtml(workout.category)}</span>
          <div class="card-mini-actions no-print">
            <button type="button" class="swap-btn" data-swap-workout="${dayIndex}">루틴 교체</button>
            <label class="check-pill ${checked ? 'checked' : ''}">
              <input type="checkbox" data-check-key="${checkKey}" ${checked ? 'checked' : ''} />
              <span>운동 완료</span>
            </label>
          </div>
        </div>

        <div class="workout-title-row">
          <h4 class="workout-title">${escapeHtml(workout.title)}</h4>
          <div class="meta-chips">
            <span class="meta-chip kcal">약 ${workout.durationMin}분</span>
            <span class="meta-chip">소모 약 ${workout.estKcal} kcal</span>
            <span class="meta-chip">강도 ${escapeHtml(workout.intensity)}</span>
          </div>
        </div>

        <div class="exercise-list">
          ${workout.exercises
            .map((ex, i) => {
              const restText = ex.restSec > 0 ? `세트 간 휴식 ${ex.restSec}초` : '연속 / 편안히 진행';
              const timerBtn = ex.timerSec
                ? `<button type="button" class="timer-trigger-btn no-print" data-timer-sec="${ex.timerSec}" data-timer-name="${escapeHtml(ex.name)}">⏱ ${ex.timerSec}초 타이머</button>`
                : ex.restSec > 0
                  ? `<button type="button" class="timer-trigger-btn no-print" data-timer-sec="${ex.restSec}" data-timer-name="${escapeHtml(ex.name)} (휴식)">⏱ 휴식 ${ex.restSec}초</button>`
                  : '';
              return `
                <div class="exercise-item">
                  <div class="exercise-num">${i + 1}</div>
                  <div class="exercise-main">
                    <h4>${escapeHtml(ex.name)}</h4>
                    <div class="exercise-meta">
                      <span>${escapeHtml(ex.prescription)}</span>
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
    const bdKcal = dayPlan.breakfast.kcal + dayPlan.dinner.kcal;
    const remainLunch = Math.max(250, state.metrics.targetKcal - bdKcal);

    dayDetailContent.innerHTML = `
      <div class="day-detail-header">
        <h3>${day.full} 맞춤 플랜</h3>
        <span class="day-kcal-summary">아침+저녁 ${bdKcal} kcal · 점심/간식 여유 약 ${remainLunch} kcal</span>
      </div>
      <div class="day-meals-grid">
        ${renderMealCard(idx, 'breakfast', dayPlan.breakfast)}
        ${renderMealCard(idx, 'dinner', dayPlan.dinner)}
      </div>
      ${renderWorkoutCard(idx, dayPlan.workout)}
    `;
  }

  function renderWeekOverview() {
    weekGrid.innerHTML = state.plan
      .map((dayPlan, idx) => {
        const day = DATA.days[idx];
        const bdKcal = dayPlan.breakfast.kcal + dayPlan.dinner.kcal;
        const bDone = !!state.checks[`${idx}-breakfast`];
        const dDone = !!state.checks[`${idx}-dinner`];
        const wDone = !!state.checks[`${idx}-workout`];
        return `
          <article class="card week-day-card">
            <div class="week-day-head">
              <h3>${day.full}</h3>
              <span class="week-day-kcal">아침+저녁 ${bdKcal} kcal · 홈트 ${dayPlan.workout.durationMin}분</span>
            </div>

            <div class="week-row">
              <div class="week-row-top">
                <span class="type-badge breakfast">☀️ 아침</span>
                <label class="check-pill no-print ${bDone ? 'checked' : ''}">
                  <input type="checkbox" data-check-key="${idx}-breakfast" ${bDone ? 'checked' : ''} />
                  <span>완료</span>
                </label>
              </div>
              <div class="week-row-title">${escapeHtml(dayPlan.breakfast.name)} (${dayPlan.breakfast.kcal} kcal)</div>
              <div class="week-row-sub">${escapeHtml(dayPlan.breakfast.items.join(' · '))}</div>
            </div>

            <div class="week-row">
              <div class="week-row-top">
                <span class="type-badge dinner">🌙 저녁</span>
                <label class="check-pill no-print ${dDone ? 'checked' : ''}">
                  <input type="checkbox" data-check-key="${idx}-dinner" ${dDone ? 'checked' : ''} />
                  <span>완료</span>
                </label>
              </div>
              <div class="week-row-title">${escapeHtml(dayPlan.dinner.name)} (${dayPlan.dinner.kcal} kcal)</div>
              <div class="week-row-sub">${escapeHtml(dayPlan.dinner.items.join(' · '))}</div>
            </div>

            <div class="week-row">
              <div class="week-row-top">
                <span class="type-badge workout">🏋️ 홈트 (${escapeHtml(dayPlan.workout.category)})</span>
                <label class="check-pill no-print ${wDone ? 'checked' : ''}">
                  <input type="checkbox" data-check-key="${idx}-workout" ${wDone ? 'checked' : ''} />
                  <span>완료</span>
                </label>
              </div>
              <div class="week-row-title">${escapeHtml(dayPlan.workout.title)}</div>
              <div class="week-row-sub">${dayPlan.workout.exercises.map((e) => `${escapeHtml(e.name)} (${escapeHtml(e.prescription)})`).join(' / ')}</div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function syncViewModeUI() {
    const isDay = state.viewMode === 'day';
    viewDayBtn.classList.toggle('active', isDay);
    viewDayBtn.setAttribute('aria-selected', String(isDay));
    viewWeekBtn.classList.toggle('active', !isDay);
    viewWeekBtn.setAttribute('aria-selected', String(!isDay));

    dayViewContainer.hidden = !isDay;
    weekViewContainer.hidden = isDay;
  }

  function renderAll() {
    if (!state.plan || !state.metrics) return;
    resultsSection.hidden = false;
    headerActions.hidden = false;

    renderSummary();
    renderProgress();
    renderDayTabs();
    renderDayDetail();
    renderWeekOverview();
    syncViewModeUI();
  }

  // ---------- Export Text ----------
  function buildPlainTextPlan() {
    const m = state.metrics;
    const inp = state.inputs;
    const lines = [
      `[FitPlan 일주일 맞춤 식단 & 홈트 스케줄]`,
      `신체 정보: ${inp.height}cm / ${inp.weight}kg (BMI ${m.bmi} · ${m.bmiInfo.label})`,
      `적용 목표: ${GOAL_LABELS[m.effectiveGoal]} | 하루 목표: ${m.targetKcal} kcal (탄 ${m.macros.carbs}g / 단 ${m.macros.protein}g / 지 ${m.macros.fat}g)`,
      ''
    ];

    state.plan.forEach((d, i) => {
      const day = DATA.days[i];
      lines.push(`■ ${day.full}`);
      lines.push(`  - 아침: ${d.breakfast.name} (${d.breakfast.kcal} kcal) — ${d.breakfast.items.join(', ')}`);
      lines.push(`  - 저녁: ${d.dinner.name} (${d.dinner.kcal} kcal) — ${d.dinner.items.join(', ')}`);
      lines.push(`  - 홈트 (${d.workout.durationMin}분 · ${d.workout.title}):`);
      d.workout.exercises.forEach((ex) => {
        lines.push(`      · ${ex.name} (${ex.prescription})`);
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
      showToast('일주일 식단·홈트 계획이 클립보드에 복사되었습니다!');
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast('일주일 식단·홈트 계획이 복사되었습니다!');
    }
  }

  // ---------- Workout Timer ----------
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
        showToast(`⏱ "${timer.label}" 타이머가 완료되었어요!`);
        return;
      }
      updateTimerUI();
    }, 1000);
  }

  // ---------- Persistence ----------
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // ignore storage quota errors
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.inputs || !parsed.plan || !parsed.metrics) return;

      state = {
        ...state,
        ...parsed
      };

      // Hydrate form inputs
      heightInput.value = state.inputs.height;
      weightInput.value = state.inputs.weight;
      genderSelect.value = state.inputs.gender || 'unspecified';
      ageInput.value = state.inputs.age || '';
      activitySelect.value = state.inputs.activity || 'light';

      const goalRadio = form.querySelector(`input[name="goal"][value="${state.inputs.goal || 'auto'}"]`);
      if (goalRadio) goalRadio.checked = true;

      renderAll();
    } catch (_) {
      // ignore invalid saved state
    }
  }

  // ---------- Event Listeners ----------
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    formError.hidden = true;

    const height = parseFloat(heightInput.value);
    const weight = parseFloat(weightInput.value);
    const ageRaw = ageInput.value.trim();
    const age = ageRaw ? parseInt(ageRaw, 10) : null;
    const gender = genderSelect.value;
    const activity = activitySelect.value;
    const goalRadio = form.querySelector('input[name="goal"]:checked');
    const goal = goalRadio ? goalRadio.value : 'auto';

    if (!Number.isFinite(height) || height < 110 || height > 230) {
      formError.textContent = '키는 110cm ~ 230cm 사이의 숫자로 입력해 주세요.';
      formError.hidden = false;
      heightInput.focus();
      return;
    }

    if (!Number.isFinite(weight) || weight < 30 || weight > 200) {
      formError.textContent = '몸무게는 30kg ~ 200kg 사이의 숫자로 입력해 주세요.';
      formError.hidden = false;
      weightInput.focus();
      return;
    }

    if (age !== null && (!Number.isFinite(age) || age < 14 || age > 90)) {
      formError.textContent = '나이는 14세 ~ 90세 사이로 입력하거나 비워 두세요.';
      formError.hidden = false;
      ageInput.focus();
      return;
    }

    const inputs = { height, weight, age, gender, activity, goal };
    const metrics = calculateMetrics(inputs);
    const plan = generateWeeklyPlan(metrics);

    state.inputs = inputs;
    state.metrics = metrics;
    state.plan = plan;
    state.checks = {};
    state.selectedDay = 0;

    saveState();
    renderAll();
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast('맞춤 일주일 식단표와 홈트 스케줄이 완성되었습니다!');
  });

  // Day tab click
  dayTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-day-index]');
    if (!btn) return;
    state.selectedDay = Number(btn.dataset.dayIndex);
    saveState();
    renderDayTabs();
    renderDayDetail();
  });

  // View toggle
  viewDayBtn.addEventListener('click', () => {
    state.viewMode = 'day';
    saveState();
    syncViewModeUI();
  });

  viewWeekBtn.addEventListener('click', () => {
    state.viewMode = 'week';
    saveState();
    syncViewModeUI();
  });

  // Shuffle week meals
  btnShuffleAll.addEventListener('click', () => {
    if (!state.metrics) return;
    state.plan = generateWeeklyPlan(state.metrics);
    saveState();
    renderAll();
    showToast('일주일 아침·저녁 식단 조합을 새롭게 구성했어요!');
  });

  // Delegation for checkboxes, meal swaps, workout swaps, and timers
  resultsSection.addEventListener('click', (e) => {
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
      const sec = Number(timerBtn.dataset.timerSec);
      const name = timerBtn.dataset.timerName || '홈트 타이머';
      openTimer(sec, name, true);
    }
  });

  resultsSection.addEventListener('change', (e) => {
    const checkbox = e.target.closest('input[data-check-key]');
    if (!checkbox) return;
    const key = checkbox.dataset.checkKey;
    state.checks[key] = checkbox.checked;
    saveState();
    renderProgress();
    renderDayTabs();
    renderDayDetail();
    renderWeekOverview();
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
    openTimer(30, '세트 간 휴식', true);
  });

  timerCloseBtn.addEventListener('click', () => {
    stopTimerInterval();
    timerDock.hidden = true;
  });

  // Init
  loadState();

  // Register Service Worker for PWA (only over http/https)
  if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // ignore registration errors on unsupported contexts
      });
    });
  }
})();
