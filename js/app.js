(() => {
  "use strict";
  const trip = window.TRIP_DATA;
  if (!trip) {
    document.body.innerHTML = "<p style='padding:24px'>行程資料載入失敗，請重新整理頁面。</p>";
    return;
  }

  const $ = (id) => document.getElementById(id);
  let toastTimer;
  function showToast(message) {
    const toast = $("toast");
    toast.textContent = message;
    toast.style.display = "block";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.style.display = "none"; }, 2400);
  }
  async function copyText(value, message) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const area = document.createElement("textarea");
        area.value = value;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        const copied = document.execCommand("copy");
        area.remove();
        if (!copied) throw new Error("copy failed");
      }
      showToast(message);
    } catch {
      showToast("複製未成功，請手動記下：" + value);
    }
  }

  $("agency-name").textContent = trip.agency;
  $("tour-title").textContent = trip.title;
  $("tour-subtitle").textContent = trip.subtitle;

  function updateCountdown() {
    const target = new Date(trip.meeting.datetime).getTime();
    const diff = target - Date.now();
    if (diff <= 0) {
      ["cd-days", "cd-hours", "cd-mins", "cd-secs"].forEach(id => $(id).textContent = "0");
      $("countdown-label").textContent = "集合時間已到，請依領隊現場通知";
      return;
    }
    const values = [
      Math.floor(diff / 86400000),
      Math.floor((diff % 86400000) / 3600000),
      Math.floor((diff % 3600000) / 60000),
      Math.floor((diff % 60000) / 1000)
    ];
    ["cd-days", "cd-hours", "cd-mins", "cd-secs"].forEach((id, i) => $(id).textContent = String(values[i]).padStart(2, "0"));
    $("countdown-label").textContent = "距離 " + trip.meeting.dateText + " 集合倒數";
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  document.querySelectorAll(".nav-btn").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".nav-btn").forEach(item => item.classList.toggle("active", item === button));
      document.querySelectorAll(".section").forEach(section => section.classList.toggle("active", section.id === "tab-" + button.dataset.tab));
      button.scrollIntoView({behavior:"smooth", block:"nearest", inline:"center"});
    });
  });

  function addInfoRow(container, label, value) {
    const row = document.createElement("div");
    row.className = "info-row";
    const heading = document.createElement("span");
    heading.className = "info-label";
    heading.textContent = label;
    const content = document.createElement("div");
    content.className = "info-val";
    content.textContent = value;
    row.append(heading, content);
    container.appendChild(row);
  }
  addInfoRow($("meeting-info"), "📅 集合日期與時間", trip.meeting.dateText);
  addInfoRow($("meeting-info"), "📍 集合地點", trip.meeting.place);
  addInfoRow($("meeting-info"), "🧑‍✈️ 專屬帶團領隊", trip.meeting.leaderName + " 領隊｜" + trip.meeting.leaderPhone);
  $("leader-call").href = "tel:" + trip.meeting.leaderPhoneIntl;
  $("copy-leader").addEventListener("click", () => copyText(trip.meeting.leaderPhone.replaceAll("-", ""), "已複製領隊手機號碼"));
  if (trip.reviewUrl && $("review-link")) $("review-link").href = trip.reviewUrl;
  $("meeting-map").href = trip.meeting.mapUrl;
  trip.flights.forEach(flight => {
    const row = document.createElement("div");
    row.className = "info-row";
    const heading = document.createElement("span");
    heading.className = "info-label";
    heading.textContent = flight.label;
    const detail = document.createElement("div");
    detail.className = "info-val";
    detail.innerHTML = flight.detail;
    row.append(heading, detail);
    $("flight-info").appendChild(row);
  });


  // 航班、行李額度、團體承諾及報名須知（依原始 HTML 搬移）
  const extraRoot = $("flight-extra");
  const baggageCard = document.createElement("article");
  baggageCard.className = "card";
  const baggageTitle = document.createElement("h2");
  baggageTitle.className = "card-title";
  baggageTitle.textContent = "🧳 行李託運與手提規定";
  const baggageValue = document.createElement("div");
  baggageValue.className = "info-val";
  baggageValue.textContent = trip.flightBaggage || "";
  baggageCard.append(baggageTitle, baggageValue);
  const promisesHeading = document.createElement("h3");
  promisesHeading.className = "info-label";
  promisesHeading.textContent = "✨ 六大承諾";
  baggageCard.appendChild(promisesHeading);
  const promisesGrid = document.createElement("div");
  promisesGrid.className = "promises-grid";
  (trip.promises || []).forEach(text => {
    const chip = document.createElement("span");
    chip.className = "promise-chip";
    chip.textContent = text;
    promisesGrid.appendChild(chip);
  });
  baggageCard.appendChild(promisesGrid);
  extraRoot.appendChild(baggageCard);

  const notesCard = document.createElement("article");
  notesCard.className = "card";
  const notesTitle = document.createElement("h2");
  notesTitle.className = "card-title";
  notesTitle.textContent = "📌 團費、簽證與報名須知";
  notesCard.appendChild(notesTitle);
  (trip.travelNotes || []).forEach(note => addInfoRow(notesCard, note.label, note.value));
  extraRoot.appendChild(notesCard);

  const checklistKey = "trip-guide-checklist-" + trip.title;
  let checked = {};
  try { checked = JSON.parse(localStorage.getItem(checklistKey) || "{}"); } catch { checked = {}; }
  function renderChecklist() {
    const container = $("checklist-container");
    container.replaceChildren();
    let total = 0, count = 0;
    trip.checklist.forEach(group => {
      const heading = document.createElement("div");
      heading.className = "check-group-title";
      heading.textContent = group.title;
      container.appendChild(heading);
      group.items.forEach(item => {
        total++;
        const isChecked = !!checked[item.id];
        if (isChecked) count++;
        const row = document.createElement("div");
        row.className = "check-item" + (isChecked ? " checked" : "");
        row.setAttribute("role", "checkbox");
        row.setAttribute("aria-checked", String(isChecked));
        row.tabIndex = 0;
        const box = document.createElement("span");
        box.className = "check-box";
        box.textContent = isChecked ? "✓" : "";
        const text = document.createElement("span");
        text.className = "check-text";
        text.textContent = item.text;
        const toggle = () => {
          checked[item.id] = !checked[item.id];
          localStorage.setItem(checklistKey, JSON.stringify(checked));
          renderChecklist();
        };
        row.addEventListener("click", toggle);
        row.addEventListener("keydown", event => {
          if (event.key === "Enter" || event.key === " ") { event.preventDefault(); toggle(); }
        });
        row.append(box, text);
        container.appendChild(row);
      });
    });
    $("progress-text").textContent = count + " / " + total + " 項已完成";
    $("progress-fill").style.width = (total ? Math.round(count / total * 100) : 0) + "%";
  }
  $("reset-checklist").addEventListener("click", () => {
    checked = {};
    localStorage.removeItem(checklistKey);
    renderChecklist();
    showToast("已清空這支手機的勾選紀錄");
  });
  renderChecklist();

  // 原始行前說明中的隨身／託運分類提醒
  (trip.baggageRules || []).forEach(group => {
    const ruleCard = document.createElement("article");
    ruleCard.className = "card";
    const heading = document.createElement("h2");
    heading.className = "card-title";
    heading.textContent = group.title;
    ruleCard.appendChild(heading);
    group.items.forEach(rule => addInfoRow(ruleCard, rule.label, rule.value));
    $("baggage-rules").appendChild(ruleCard);
  });

  function renderDay(dayNumber) {
    document.querySelectorAll(".day-btn").forEach(button => button.classList.toggle("active", Number(button.dataset.day) === dayNumber));
    const day = trip.itinerary[dayNumber];
    const card = $("day-detail-card");
    card.replaceChildren();
    const title = document.createElement("h2");
    title.className = "card-title";
    title.textContent = day.title;
    const weather = document.createElement("div");
    weather.className = "weather-pill";
    weather.textContent = day.weather;
    card.append(title, weather);
    const addText = (label, value, className = "info-row") => {
      const row = document.createElement("div");
      row.className = className;
      const head = document.createElement("span");
      head.className = "info-label";
      head.textContent = label;
      const body = document.createElement("div");
      body.className = "info-val";
      body.textContent = value;
      row.append(head, body);
      card.appendChild(row);
    };
    addText("⏰ 集合提醒", day.meeting);
    const listRow = document.createElement("div");
    listRow.className = "info-row";
    const listTitle = document.createElement("span");
    listTitle.className = "info-label";
    listTitle.textContent = "✨ 當日行程亮點";
    const list = document.createElement("ul");
    list.style.paddingLeft = "22px";
    day.highlights.forEach(item => {
      const li = document.createElement("li");
      li.style.marginBottom = "10px";
      li.textContent = item;
      list.appendChild(li);
    });
    listRow.append(listTitle, list);
    card.appendChild(listRow);
    addText("🍽️ 餐食與住宿", day.meals + "\n" + day.hotel, "meal-box");
    addText("⚠️ 注意事項", day.note, "option-note");
    addText("👕 穿著建議", day.dress);
  }
  Object.keys(trip.itinerary).forEach(key => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "day-btn";
    button.dataset.day = key;
    button.textContent = "Day " + key;
    button.addEventListener("click", () => renderDay(Number(key)));
    $("day-tabs").appendChild(button);
  });
  renderDay(1);

  $("currency-title").textContent = "💱 " + trip.currency.name + "（" + trip.currency.code + "）↔ 台幣換算";
  const rateKey = "trip-guide-rate-" + trip.title;
  const savedRate = Number(localStorage.getItem(rateKey));
  let currentRate = Number.isFinite(savedRate) && savedRate > 0 ? savedRate : Number(trip.currency.rateToTwd);
  if (!Number.isFinite(currentRate) || currentRate < 0) currentRate = 0;
  const hasRate = currentRate > 0;
  $("rate-caption").textContent = hasRate
    ? "目前設定匯率：1 " + trip.currency.code + " = " + currentRate + " TWD（" + trip.currency.rateDate + "）"
    : "尚未設定匯率，請先輸入當日實際換匯匯率。";
  $("custom-rate").value = hasRate ? currentRate : "";
  $("custom-rate").placeholder = "請輸入實際匯率";
  $("foreign-label").textContent = "輸入" + trip.currency.name + "金額（" + trip.currency.code + "）";
  const foreignInput = $("input-foreign"), twdInput = $("input-twd");
  function foreignToTwd() {
    const amount = Number(foreignInput.value);
    twdInput.value = foreignInput.value === "" || !Number.isFinite(amount) || currentRate <= 0 ? "" : Math.round(amount * currentRate * 100) / 100;
    if (currentRate <= 0) $("rate-caption").textContent = "請先設定大於 0 的有效匯率。";
  }
  function twdToForeign() {
    const amount = Number(twdInput.value);
    foreignInput.value = twdInput.value === "" || !Number.isFinite(amount) || currentRate <= 0 ? "" : Math.round(amount / currentRate * 100) / 100;
    if (currentRate <= 0) $("rate-caption").textContent = "請先設定大於 0 的有效匯率。";
  }
  foreignInput.addEventListener("input", foreignToTwd);
  twdInput.addEventListener("input", twdToForeign);
  $("custom-rate").addEventListener("input", () => {
    const nextRate = Number($("custom-rate").value);
    if ($("custom-rate").value !== "" && Number.isFinite(nextRate) && nextRate > 0) {
      currentRate = nextRate;
      localStorage.setItem(rateKey, String(currentRate));
      $("rate-caption").textContent = "目前設定匯率：1 " + trip.currency.code + " = " + currentRate + " TWD（" + trip.currency.rateDate + "）";
      if (foreignInput.value !== "") foreignToTwd();
      else if (twdInput.value !== "") twdToForeign();
    } else if ($("custom-rate").value === "") {
      currentRate = 0;
      localStorage.removeItem(rateKey);
      $("rate-caption").textContent = "尚未設定匯率，請先輸入當日實際換匯匯率。";
      twdInput.value = "";
      foreignInput.value = "";
    }
  });
  trip.currency.quickAmounts.forEach(amount => {
    const button = document.createElement("button");
    button.className = "quick-btn";
    button.type = "button";
    button.textContent = amount + " " + trip.currency.name;
    button.addEventListener("click", () => { foreignInput.value = amount; foreignToTwd(); });
    $("quick-amounts").appendChild(button);
  });

  trip.emergency.forEach(item => {
    const row = document.createElement("div");
    row.className = "info-row";
    const heading = document.createElement("span");
    heading.className = "info-label";
    heading.textContent = item.label;
    const value = document.createElement("div");
    value.className = "info-val";
    value.textContent = item.value;
    row.append(heading, value);
    if (item.phone) {
      const link = document.createElement("a");
      link.className = "btn-large btn-green";
      link.href = "tel:" + item.phone;
      link.textContent = "📞 撥打電話";
      row.appendChild(link);
    }
    $("emergency-info").appendChild(row);
  });

  function speakPhrase(text, language, languageName) {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      showToast("此裝置或瀏覽器不支援語音朗讀，請參考文字內容");
      return;
    }
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(item => item.lang.toLowerCase() === language.toLowerCase())
      || voices.find(item => item.lang.toLowerCase().startsWith(language.slice(0, 2).toLowerCase() + "-"));
    if (!voice) {
      showToast("此裝置未提供" + languageName + "語音，請參考" + languageName + "文字");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    utterance.voice = voice;
    utterance.rate = language === "th-TH" ? 0.82 : 0.9;
    utterance.onerror = () => showToast(languageName + "語音播放失敗，請參考文字內容");
    window.speechSynthesis.speak(utterance);
    showToast("正在播放" + languageName + "語音…");
  }

  trip.phrases.forEach(phrase => {
    const card = document.createElement("div");
    card.className = "phrase-card";
    const zh = document.createElement("div");
    zh.className = "phrase-zh";
    zh.textContent = "中文｜" + phrase.zh;
    card.appendChild(zh);

    [
      {label:"English",text:phrase.en,lang:"en-US",name:"英文"},
      {label:"ภาษาไทย",text:phrase.th,lang:"th-TH",name:"泰文"}
    ].forEach(item => {
      const line = document.createElement("div");
      line.className = "phrase-en";
      line.textContent = item.label + "｜" + item.text;
      card.appendChild(line);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "btn-speak";
      button.textContent = "🔊 播放" + item.name;
      button.setAttribute("aria-label", "播放" + item.name + "：" + item.text);
      button.addEventListener("click", () => {
        const audioPath = item.lang === "en-US" ? phrase.audioEn : item.lang === "th-TH" ? phrase.audioTh : null;
        if (audioPath) {
          const player = new Audio(audioPath);
          player.play().catch(() => showToast("音檔播放失敗，請檢查網路連線或重新整理頁面"));
        } else {
          speakPhrase(item.text, item.lang, item.name);
        }
      });
      card.appendChild(button);
    });
    $("phrases-container").appendChild(card);
  });

  const answers = {};
  function renderQuiz() {
    const container = $("quiz-container");
    container.replaceChildren();
    trip.quiz.forEach((question, qIndex) => {
      const item = document.createElement("div");
      item.className = "quiz-item";
      const title = document.createElement("div");
      title.className = "quiz-question";
      title.textContent = question.q;
      item.appendChild(title);
      question.options.forEach((option, oIndex) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "quiz-option";
        button.textContent = option;
        button.disabled = answers[qIndex] !== undefined;
        if (answers[qIndex] !== undefined && oIndex === question.answer) button.classList.add("correct");
        if (answers[qIndex] === oIndex && oIndex !== question.answer) button.classList.add("wrong");
        button.addEventListener("click", () => { answers[qIndex] = oIndex; renderQuiz(); });
        item.appendChild(button);
      });
      if (answers[qIndex] !== undefined) {
        const explain = document.createElement("div");
        explain.className = "quiz-explain";
        explain.textContent = (answers[qIndex] === question.answer ? "答對了！" : "再記住正確答案。") + question.explain;
        item.appendChild(explain);
      }
      container.appendChild(item);
    });
    if (Object.keys(answers).length === trip.quiz.length) {
      const score = trip.quiz.reduce((sum, question, index) => sum + (answers[index] === question.answer ? 1 : 0), 0);
      const summary = document.createElement("div");
      summary.className = "quiz-summary";
      summary.textContent = "🎉 測驗完成：答對 " + score + " / " + trip.quiz.length + " 題！";
      container.appendChild(summary);
    }
  }
  renderQuiz();
})();