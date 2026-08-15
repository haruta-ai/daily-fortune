(() => {
  "use strict";

  const STORAGE = {
    profile: "mf_profile_v1",
    reflections: "mf_reflections_v1",
    favorites: "mf_favorites_v1",
    missions: "mf_missions_v1"
  };

  const templates = {
    themes: [
      "焦らず、確かな一歩を。",
      "整えるほど、良い流れが見えてくる。",
      "人とのつながりが、次の扉を開く。",
      "小さく始めるほど、未来は動きやすい。",
      "余白をつくると、本当に大切なものが見える。",
      "丁寧さが、今日の信頼を育てる。",
      "迷ったら、いちばん大切な一つから。"
    ],
    overall: [
      "今日は大きく動くより、目の前のことを一つずつ丁寧に進めるほど運気が整います。思い通りに進まない場面があっても、焦らず順番を整えることで午後から流れが良くなるでしょう。",
      "人との会話や何気ない出来事の中に、次につながるヒントが見つかりやすい日です。答えを急がず、気になったことを一つメモしておくと後で役立ちます。",
      "今日は『始める』より『一つ前へ進める』が吉。これまで積み重ねてきたことを少しだけ動かすことで、充実感と次の自信につながります。",
      "力を入れすぎるより、少し余裕を残して行動したほうが良い結果につながる日です。予定は7割程度にして、残りを自由に使えるようにしておくと小さな幸運に気づきやすくなります。"
    ],
    work: [
      "仕事は量より質。優先順位の高いものを一つ決め、確認を丁寧に行うと評価につながります。",
      "周囲との連携が成果を左右する日です。一人で抱え込まず、必要な場面では短く相談することで手戻りを減らせます。",
      "改善運が高め。『いつもこうしているから』を一度見直すと、仕事が少し楽になる方法が見つかりそうです。",
      "午後から集中力が上がりやすい日。重要な連絡や判断は、焦らず内容を整えてから動くと良いでしょう。"
    ],
    money: [
      "今日は『増やす』より『整える』金運。不要な支出を一つ見直すだけでも、お金の流れが軽くなります。",
      "安さより、長く使えるかどうかを基準に。学びや経験につながる支出は比較的満足度が高まりやすい日です。",
      "小さな出費が重なりやすい日。なんとなくの買い物は一度時間を置き、本当に必要か確認してから決めると安心です。",
      "財布やカード明細を軽く確認するのがおすすめ。今後の安心につながる小さな改善が見つかりそうです。"
    ],
    relationship: [
      "何気ない会話が良いヒントを運んできます。自分が話すより、相手の話を少し長く聞く意識が吉。",
      "『ありがとう』『お疲れさま』の一言が、今日の対人運を大きく整えます。小さな気遣いを言葉にしてみましょう。",
      "今日は自分から少し歩み寄ると良い日。久しぶりの人を思い出したら、短いメッセージを送るのも◎。",
      "意見が違っても、すぐに白黒をつけないこと。相手の考えを一度受け止めることで、関係が穏やかに進みます。"
    ],
    health: [
      "体調は安定しやすいものの、目・首・肩の疲れをためないこと。短い休憩と水分補給を意識しましょう。",
      "夏の疲れが出やすい日。『疲れてから休む』より『疲れる前に休む』くらいがちょうど良いでしょう。",
      "冷房による冷えと睡眠不足に注意。夜は少し早めに入浴し、スマートフォンを見る時間を短くすると◎。",
      "今日は激しい運動より、軽い散歩やストレッチが吉。無理に活動量を増やさず、体を整えることを優先してください。"
    ],
    goodFlow: [
      "今日の運気は『整理する → 一つ決める → 少し動く』の順番で強くなります。頭の中や身の回りを少し整えると、次に何をすべきか自然に見えてきます。",
      "人との会話から良い流れが生まれます。偶然聞いた言葉や何気ない雑談の中に、今後につながる小さなヒントがありそうです。",
      "一つ終わらせると、次の流れが急に軽くなります。後回しになっている小さな用事を一つ片付けるのがおすすめです。",
      "今日は予定外の出来事を味方につけられる日。急な変更があっても即座に否定せず、内容を確認してみると意外なチャンスにつながるかもしれません。"
    ],
    caution: [
      "『分かっているつもり』に注意。大切な連絡や数字は、一度だけでも確認してから進めましょう。",
      "全部を今日中に終わらせようとしないこと。重要な一つが前へ進めば、それで十分です。",
      "疲れているときの即答は避けましょう。少し時間を置いてから返すほうが、良い言葉を選びやすくなります。",
      "自分だけで抱え込みすぎないこと。頼めることは頼み、後日に回せるものは回す余裕を持ちましょう。"
    ],
    avoid: [
      "感情的な返信、勢いだけの高額な買い物、疲れているのに無理を続けること。",
      "予定の詰め込みすぎ、確認不足のまま送信・提出すること、夜遅くの重要な決断。",
      "相手の話を途中で決めつけること、なんとなくスマートフォンを見続けること、先延ばしを繰り返すこと。",
      "『せっかくだから』と無理を重ねること、ストレス発散だけを目的にした買い物、睡眠時間を削ること。"
    ],
    actions: [
      "机・バッグ・スマートフォンの中から、不要なものを3つだけ整理してください。小さな完了が頭の余白をつくります。",
      "今日いちばん大切なことを一つだけメモして、それを最初に10分進めてみましょう。",
      "身近な人一人に『ありがとう』を言葉で伝えてみてください。短い一言で十分です。",
      "夜に『今日できたこと』を3つ書き出してみましょう。できなかったことより、進められたことを見るのがポイントです。"
    ],
    missions: [
      "身近な人に『ありがとう』を一度、言葉で伝える。",
      "10分だけ散歩するか、ゆっくり体を伸ばす。",
      "今日いちばん大切なことを10分だけ進める。",
      "不要なものを3つ手放す。",
      "夜に『今日できたこと』を3つ書く。",
      "スマートフォンの不要な通知を3つ整理する。",
      "気になっていたことを5分だけ試してみる。"
    ],
    colors: ["ネイビーブルー", "フォレストグリーン", "ターコイズブルー", "アンバーゴールド", "スカイブルー", "ミントグリーン", "サンセットオレンジ"],
    words: [
      "全部を進めなくていい。大切な一つを前へ。",
      "良い縁は、人生の流れまで変えてくれる。",
      "答えは、考え続けた先ではなく、動いた先に見つかることがある。",
      "前へ進むために、何かを手放してもいい。",
      "人生を前へ進めるのは、頑張る時間だけではない。",
      "急がなくていい。確かな一歩は、速い一歩より遠くまで行ける。",
      "小さな誠実さは、やがて大きな信頼になる。"
    ]
  };

  const scoreLabels = {
    work: { label: "仕事運", icon: "💼" },
    money: { label: "金運", icon: "💰" },
    relationship: { label: "対人運", icon: "❤️" },
    health: { label: "健康運", icon: "💚" }
  };

  let selectedMood = null;
  let currentFortune = null;
  let currentDateKey = "";

  const $ = (id) => document.getElementById(id);

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function getProfile() {
    return loadJson(STORAGE.profile, null);
  }

  function hashString(value) {
    let hash = 2166136261;
    for (let i = 0; i < value.length; i++) {
      hash ^= value.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function mulberry32(seed) {
    return function() {
      let t = seed += 0x6D2B79F5;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function pick(arr, rnd) {
    return arr[Math.floor(rnd() * arr.length)];
  }

  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
  }

  function dateKey(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function japaneseDate(date = new Date()) {
    const weekdays = ["日", "月", "火", "水", "木", "金", "土"];
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日（${weekdays[date.getDay()]}）`;
  }

  function starString(score) {
    const full = clamp(Math.round(score / 20), 1, 5);
    return "★".repeat(full) + "☆".repeat(5 - full);
  }

  function buildFortune(profile, date = new Date()) {
    const key = dateKey(date);
    const seedText = `${profile.birthdate}|${profile.bloodType}|${profile.nickname}|${key}`;
    const rnd = mulberry32(hashString(seedText));

    const birthDay = Number(profile.birthdate.split("-")[2] || 1);
    const bloodBoost = { A: 1, B: 2, O: 3, AB: 4, UNKNOWN: 0 }[profile.bloodType] || 0;
    const dayBoost = (date.getDate() + birthDay + bloodBoost) % 7;

    const base = 72 + Math.floor(rnd() * 20) + Math.floor(dayBoost / 3);
    const scores = {
      work: clamp(base + Math.floor(rnd() * 13) - 6, 62, 98),
      money: clamp(base + Math.floor(rnd() * 13) - 7, 60, 97),
      relationship: clamp(base + Math.floor(rnd() * 15) - 5, 63, 99),
      health: clamp(base + Math.floor(rnd() * 12) - 8, 60, 96)
    };
    const overall = Math.round((scores.work + scores.money + scores.relationship + scores.health) / 4);

    const startHour = 9 + Math.floor(rnd() * 7);
    const startMin = [0, 10, 20, 30, 40, 50][Math.floor(rnd() * 6)];
    const endHour = startHour + 1;
    const endMin = (startMin + 20) % 60;
    const luckyTime = `${String(startHour).padStart(2,"0")}:${String(startMin).padStart(2,"0")}〜${String(endHour).padStart(2,"0")}:${String(endMin).padStart(2,"0")}`;

    return {
      key,
      theme: pick(templates.themes, rnd),
      overallScore: overall,
      overallText: pick(templates.overall, rnd),
      work: { score: scores.work, text: pick(templates.work, rnd) },
      money: { score: scores.money, text: pick(templates.money, rnd) },
      relationship: { score: scores.relationship, text: pick(templates.relationship, rnd) },
      health: { score: scores.health, text: pick(templates.health, rnd) },
      goodFlow: pick(templates.goodFlow, rnd),
      caution: pick(templates.caution, rnd),
      avoid: pick(templates.avoid, rnd),
      action: pick(templates.actions, rnd),
      mission: pick(templates.missions, rnd),
      luckyColor: pick(templates.colors, rnd),
      luckyTime,
      word: pick(templates.words, rnd)
    };
  }

  function renderProfileSummary(profile) {
    const blood = profile.bloodType === "UNKNOWN" ? "未設定" : `${profile.bloodType}型`;
    $("settingsProfileSummary").textContent = `${profile.nickname}さん｜${profile.birthdate}｜血液型：${blood}`;
  }

  function greetingForHour(hour) {
    if (hour < 11) return "おはようございます";
    if (hour < 18) return "こんにちは";
    return "こんばんは";
  }

  function renderFortune() {
    const profile = getProfile();
    if (!profile) {
      showProfile(true);
      $("todayView").hidden = true;
      return;
    }

    const now = new Date();
    currentDateKey = dateKey(now);
    currentFortune = buildFortune(profile, now);

    $("greeting").textContent = `${greetingForHour(now.getHours())}、${profile.nickname}さん`;
    $("heroTitle").textContent = currentFortune.theme;
    $("todayDate").textContent = japaneseDate(now);
    $("heroMessage").textContent = "今日を決めつけるためではなく、少し気持ちよく過ごすためのヒントとして使ってください。";

    $("overallScore").textContent = currentFortune.overallScore;
    $("overallStars").textContent = starString(currentFortune.overallScore);
    $("overallText").textContent = currentFortune.overallText;

    const fortuneCards = $("fortuneCards");
    fortuneCards.innerHTML = "";
    ["work", "money", "relationship", "health"].forEach((key) => {
      const item = currentFortune[key];
      const meta = scoreLabels[key];
      const card = document.createElement("article");
      card.className = "fortune-card";
      card.innerHTML = `
        <div class="fortune-card-top">
          <h3>${meta.icon} ${meta.label}</h3>
          <div class="fortune-score">${item.score}点</div>
        </div>
        <div class="mini-stars">${starString(item.score)}</div>
        <p>${item.text}</p>
      `;
      fortuneCards.appendChild(card);
    });

    $("goodFlow").textContent = currentFortune.goodFlow;
    $("cautionText").textContent = currentFortune.caution;
    $("avoidText").textContent = currentFortune.avoid;
    $("missionText").textContent = currentFortune.mission;
    $("actionText").textContent = currentFortune.action;
    $("luckyColor").textContent = currentFortune.luckyColor;
    $("luckyTime").textContent = currentFortune.luckyTime;
    $("todayWord").textContent = `「${currentFortune.word}」`;

    const missions = loadJson(STORAGE.missions, {});
    setMissionUI(Boolean(missions[currentDateKey]));

    const favorites = loadJson(STORAGE.favorites, []);
    setFavoriteUI(favorites.some((item) => item.key === currentDateKey));

    const reflections = loadJson(STORAGE.reflections, {});
    const saved = reflections[currentDateKey];
    selectedMood = saved?.mood ?? null;
    $("reflectionMemo").value = saved?.memo ?? "";
    document.querySelectorAll(".mood-button").forEach((button) => {
      button.classList.toggle("selected", Number(button.dataset.mood) === selectedMood);
    });

    renderProfileSummary(profile);
    $("todayView").hidden = false;
    showProfile(false);
  }

  function setMissionUI(done) {
    $("missionState").textContent = done ? "達成済み" : "未達成";
    $("missionState").classList.toggle("done", done);
    $("missionButton").textContent = done ? "達成を取り消す" : "できた！";
  }

  function setFavoriteUI(saved) {
    $("favoriteButton").textContent = saved ? "♥ お気に入り保存済み" : "♡ お気に入りに保存";
  }

  function showProfile(force = false) {
    const card = $("profileCard");
    const profile = getProfile();
    card.hidden = !force;
    if (force && profile) {
      $("nicknameInput").value = profile.nickname;
      $("birthdateInput").value = profile.birthdate;
      $("bloodTypeInput").value = profile.bloodType;
    }
    $("cancelProfileButton").hidden = !profile;
  }

  function saveProfile() {
    const nickname = $("nicknameInput").value.trim();
    const birthdate = $("birthdateInput").value;
    const bloodType = $("bloodTypeInput").value;

    if (!nickname || !birthdate || !bloodType) {
      $("profileMessage").textContent = "ニックネーム・生年月日・血液型をすべて入力してください。";
      return;
    }
    saveJson(STORAGE.profile, { nickname, birthdate, bloodType });
    $("profileMessage").textContent = "保存しました。";
    renderFortune();
  }

  function toggleMission() {
    const missions = loadJson(STORAGE.missions, {});
    missions[currentDateKey] = !missions[currentDateKey];
    if (!missions[currentDateKey]) delete missions[currentDateKey];
    saveJson(STORAGE.missions, missions);
    setMissionUI(Boolean(missions[currentDateKey]));
  }

  function toggleFavorite() {
    let favorites = loadJson(STORAGE.favorites, []);
    const exists = favorites.some((item) => item.key === currentDateKey);
    if (exists) {
      favorites = favorites.filter((item) => item.key !== currentDateKey);
    } else {
      favorites.unshift({
        key: currentDateKey,
        dateLabel: $("todayDate").textContent,
        word: currentFortune.word,
        score: currentFortune.overallScore
      });
    }
    saveJson(STORAGE.favorites, favorites);
    setFavoriteUI(!exists);
  }

  function saveReflection() {
    if (!selectedMood) {
      $("reflectionMessage").textContent = "今日の調子を選んでください。";
      return;
    }
    const reflections = loadJson(STORAGE.reflections, {});
    reflections[currentDateKey] = {
      mood: selectedMood,
      memo: $("reflectionMemo").value.trim(),
      score: currentFortune.overallScore,
      word: currentFortune.word,
      savedAt: new Date().toISOString()
    };
    saveJson(STORAGE.reflections, reflections);
    $("reflectionMessage").textContent = "今日の振り返りを保存しました。";
    renderHistory();
  }

  function renderHistory() {
    const list = $("historyList");
    const reflections = loadJson(STORAGE.reflections, {});
    const entries = Object.entries(reflections).sort((a,b) => b[0].localeCompare(a[0]));
    list.innerHTML = "";
    if (!entries.length) {
      list.innerHTML = '<div class="empty-state">まだ振り返りはありません。<br>今日の画面から保存すると、ここに残ります。</div>';
      return;
    }
    entries.forEach(([key, item]) => {
      const mood = item.mood === 3 ? "😊 良い" : item.mood === 2 ? "😐 普通" : "😔 いまひとつ";
      const card = document.createElement("article");
      card.className = "history-card";
      card.innerHTML = `
        <h3>${key}</h3>
        <p><strong>${mood}</strong>｜総合運 ${item.score}点</p>
        <p>「${item.word}」</p>
        ${item.memo ? `<p class="muted">${escapeHtml(item.memo)}</p>` : ""}
      `;
      list.appendChild(card);
    });
  }

  function renderFavorites() {
    const list = $("favoritesList");
    const favorites = loadJson(STORAGE.favorites, []);
    list.innerHTML = "";
    if (!favorites.length) {
      list.innerHTML = '<div class="empty-state">お気に入りはまだありません。<br>心に残った「今日の一言」を保存できます。</div>';
      return;
    }
    favorites.forEach((item) => {
      const card = document.createElement("article");
      card.className = "history-card";
      card.innerHTML = `
        <h3>${item.dateLabel}</h3>
        <p><strong>総合運 ${item.score}点</strong></p>
        <p>「${item.word}」</p>
      `;
      list.appendChild(card);
    });
  }

  function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[char]));
  }

  function switchView(view) {
    $("todayView").hidden = view !== "today";
    $("historyView").hidden = view !== "history";
    $("favoritesView").hidden = view !== "favorites";
    $("settingsView").hidden = view !== "settings";
    $("profileCard").hidden = true;

    document.querySelectorAll(".nav-button").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.view === view);
    });

    if (view === "history") renderHistory();
    if (view === "favorites") renderFavorites();
    if (view === "settings") {
      const profile = getProfile();
      if (profile) renderProfileSummary(profile);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetData() {
    const ok = window.confirm("プロフィール・履歴・お気に入り・ミッション達成記録を、この端末から削除します。よろしいですか？");
    if (!ok) return;
    Object.values(STORAGE).forEach((key) => localStorage.removeItem(key));
    selectedMood = null;
    switchView("today");
    showProfile(true);
    $("todayView").hidden = true;
  }

  function registerServiceWorker() {
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js").catch(() => {});
      });
    }
  }

  $("saveProfileButton").addEventListener("click", saveProfile);
  $("profileButton").addEventListener("click", () => showProfile(true));
  $("editProfileButton").addEventListener("click", () => {
    switchView("today");
    showProfile(true);
  });
  $("cancelProfileButton").addEventListener("click", () => showProfile(false));
  $("missionButton").addEventListener("click", toggleMission);
  $("favoriteButton").addEventListener("click", toggleFavorite);
  $("saveReflectionButton").addEventListener("click", saveReflection);
  $("resetDataButton").addEventListener("click", resetData);

  document.querySelectorAll(".mood-button").forEach((button) => {
    button.addEventListener("click", () => {
      selectedMood = Number(button.dataset.mood);
      document.querySelectorAll(".mood-button").forEach((item) => item.classList.toggle("selected", item === button));
    });
  });

  document.querySelectorAll(".nav-button").forEach((button) => {
    button.addEventListener("click", () => switchView(button.dataset.view));
  });

  const profile = getProfile();
  if (profile) {
    renderFortune();
  } else {
    showProfile(true);
  }

  registerServiceWorker();
})();
