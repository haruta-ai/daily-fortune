(() => {
"use strict";
const KEY="daily_fortune_profile_v3";
const $=id=>document.getElementById(id);

const DATA={
themes:[
"焦って答えを出さず、整えてから動く。",
"人とのつながりが、次の扉を開く。",
"全部を進めなくていい。大切な一つを前へ。",
"余白をつくるほど、本当に必要なものが見えてくる。",
"流れが変わる瞬間を見逃さない。",
"小さな一歩が、今日の流れを変えていく。",
"丁寧に進めるほど、良い結果につながる。"
],
overall:[
"今日は、勢いで押し切るより状況を一度整理することで、本来の力を発揮しやすい一日です。午前中に考えや予定を整えておくと、午後から物事がスムーズに動きやすくなるでしょう。思いどおりに進まないことがあっても、そこで今日一日を決めつけないことが大切です。",
"今日は穏やかな運気ですが、内側ではしっかり流れが動いています。全部を完璧にこなす必要はありません。今日いちばん大切なことを一つ決めるだけで、気持ちも行動も軽くなりそうです。小さな達成を一つ作ることが、次の良い流れにつながります。",
"今日は、人との会話や何気ない出来事の中から次につながるヒントを受け取りやすい日です。気になったことはすぐ結論を出さず、一度メモしておくと後で役立つかもしれません。午後は少し柔軟に予定を組み替えることで、思わぬ追い風をつかめそうです。",
"今日は大きく動くより、今まで積み重ねてきたことを一つ前へ進めることに運があります。結果を急がず、目の前のことを丁寧に進めてください。夕方には『やっておいて良かった』と思える場面がありそうです。"
],
work:[
"仕事では量より質を意識したい日です。優先順位の高いものを一つ決め、最後の確認まで丁寧に行うことで信頼につながります。忙しいほど『すぐ返す』より『良い返事をする』ことを意識すると、余計な手戻りを防げるでしょう。",
"周囲との連携が成果を左右します。一人で抱え込まず、必要な場面では短く相談することで仕事が進みやすくなります。午後からは提案や相談にも良い流れがあり、自分の考えを押し通すより相手の意見を聞きながら進めると味方が増えそうです。",
"改善運が高まっています。『昔からこうしているから』という作業を一つ見直すと、思った以上に楽になる方法が見つかりそうです。後回しになっていた小さな仕事を一つ終わらせると、頭の中も軽くなるでしょう。",
"今日は集中力を活かしやすい日です。重要な仕事ほど急いで終わらせるより、一つずつ確認しながら仕上げること。メール・数字・予定など、普段なら流してしまう小さな部分を丁寧に見ることが仕事運を安定させます。"
],
money:[
"金運は、増やすことより整えることに向いています。毎月の支出や使っていないサービスを一つ確認してみましょう。一方で、学びや経験、日常を少し快適にするものへの支出は比較的良い流れです。使うなら『あとに残るもの』を意識すると満足度が高まります。",
"今日は『安いから買う』より『長く使えるか』を基準にすると、満足度の高いお金の使い方ができそうです。高額な買い物は勢いで決めず、少し時間を置いて判断すると安心です。買わない選択をしたときの満足感も大切にしてください。",
"小さな出費が重なりやすい日です。なんとなく買う前に、一度だけ本当に必要かを考えてみてください。財布やカード明細を軽く見直すのもおすすめです。『何に使ったか分からないお金』を一つ減らすだけでも流れが整います。",
"今日は守りの金運です。無理に増やそうとせず、不要な支出を一つ減らすことが将来の安心につながります。迷ったときは『3か月後も使っているか』を基準にすると、今日の運気と相性の良い判断ができます。"
],
relation:[
"対人運は、人の話を丁寧に聞くことで良い流れが生まれます。何気ない会話の中に、今後につながるヒントが隠れているかもしれません。自分が話すより相手の話を少し長く聞く意識を持つことで、普段とは違う一面が見えてくるでしょう。",
"今日は『ありがとう』『お疲れさま』の一言が、人間関係を穏やかに整えてくれる日です。特別なことをしなくても、身近な人との何気ない時間が心を整えてくれます。短い言葉でも、感謝は言葉にして伝えるほうが良い流れを呼びます。",
"自分から少し歩み寄ることで、良いご縁が動きやすくなります。久しぶりの人を思い出したら、短い連絡をしてみるのも良いでしょう。相談を受けたときはすぐ答えを出すより、まず最後まで聞くことが信頼につながります。",
"意見が違っても、すぐ白黒を決めないこと。相手の考えを一度受け止めると、関係が良い方向へ進みやすくなります。言葉が強くなりそうなときは、一呼吸置いてから伝えてください。"
],
health:[
"健康運は安定していますが、夏の疲れをため込まないことが大切です。『疲れてから休む』より『疲れる前に休む』くらいがちょうど良いでしょう。短い休憩と水分補給を意識し、体の小さなサインを無視しないでください。",
"今日は目・首・肩などの小さな疲れを放置しないこと。集中していると休憩を忘れやすいので、1〜2分でも体を動かす時間を入れると一日の調子を保ちやすくなります。夜まで元気を残すつもりで動くのがポイントです。",
"冷房による冷えと睡眠不足に注意したい日です。夜は少し早めに入浴し、スマートフォンを見る時間を短くすると、睡眠の質を整えやすくなります。無理に夜更かしをせず、翌朝に疲れを残さないことを優先してください。",
"今日は激しい運動より、軽い散歩やストレッチが吉。無理に活動量を増やさず、コンディションを整えることを優先してください。『まだ大丈夫』の少し手前で休むのが、今日の健康運を守るポイントです。"
],
good:[
"今日の運気は『整理する → 一つ決める → 少し動く』の順番で強くなります。頭の中や身の回りを少し整えると、次に何をすべきか自然に見えてきます。最初の一歩は小さくて構いません。",
"今日の良い流れは、人との会話から生まれます。偶然聞いた言葉や何気ない雑談の中に、今後につながる小さなヒントがありそうです。気になった言葉は、その場で答えを出さず心に留めておいてください。",
"一つ終わらせると、次の流れが急に軽くなります。後回しになっている小さな用事を一つ片付けるのがおすすめです。『終わった』という感覚が、午後の集中力を後押ししてくれるでしょう。",
"予定外の出来事を味方につけられる日です。急な変更があっても即座に否定せず、内容を確認してみると意外なチャンスにつながるかもしれません。"
],
caution:[
"『分かっているつもり』に注意してください。大切な連絡や数字は、一度だけでも確認してから進めましょう。小さな確認が、余計なやり直しを防いでくれます。",
"全部を今日中に終わらせようとしないこと。重要な一つが前へ進めば、それで十分です。やることを増やすより、優先順位を絞るほうが良い一日になります。",
"疲れているときの即答は避けましょう。少し時間を置いてから返すほうが、良い言葉を選びやすくなります。特に大切な相手への連絡ほど、一呼吸置いてください。",
"自分だけで抱え込みすぎないこと。頼めることは頼み、後日に回せるものは回す余裕を持ちましょう。全部を自分で処理することが正解とは限りません。"
],
avoid:[
"感情的な返信、勢いだけの高額な買い物、疲れているのに無理を続けることは避けたいところです。特に夜になってからの大きな判断は、明日に回しても構いません。",
"予定の詰め込みすぎ、確認不足のまま送信・提出すること、夜遅くの重要な決断は控えめに。余白を残しておくことが、結果的に良い判断につながります。",
"相手の話を途中で決めつけること、目的なくスマートフォンを見続けること、先延ばしを繰り返すことは避けましょう。気づいたら一度画面を閉じ、頭を休ませてください。",
"『せっかくだから』と無理を重ねること、ストレス発散だけを目的にした買い物、睡眠時間を削ることはおすすめしません。"
],
action:[
"机・バッグ・スマートフォンの中から不要なものを3つだけ整理してみてください。小さな『完了』が頭の余白をつくり、次にやるべきことが見えやすくなります。",
"今日いちばん大切なことを一つだけメモして、それを最初に10分進めてみましょう。全部終わらなくても、始められたら十分です。その10分が今日の流れをつくります。",
"身近な人一人に『ありがとう』を言葉で伝えてみてください。大げさでなくて構いません。短い一言が、相手との関係だけでなく自分の気持ちも整えてくれます。",
"夜に『今日できたこと』を3つ書き出してみましょう。できなかったことより、進められたことを見るのがポイントです。"
],
words:[
"全部を進めなくていい。大切な一つを前へ。",
"良い縁は、人生の流れまで変えてくれる。",
"答えは、考え続けた先ではなく、動いた先に見つかることがある。",
"前へ進むために、何かを手放してもいい。",
"人生を前へ進めるのは、頑張る時間だけではない。",
"急がなくていい。確かな一歩は、速い一歩より遠くまで行ける。",
"小さな誠実さは、やがて大きな信頼になる。"
]
};

function getProfile(){try{return JSON.parse(localStorage.getItem(KEY))}catch{return null}}
function hash(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function random(seed){return()=>{let t=seed+=0x6D2B79F5;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
function pick(a,r){return a[Math.floor(r()*a.length)]}
function dateKey(d=new Date()){return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`}
function jpDate(d=new Date()){return `${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日（${["日","月","火","水","木","金","土"][d.getDay()]}）`}
function greeting(h){return h<11?"おはようございます":h<18?"こんにちは":"こんばんは"}

function buildFortune(p,d=new Date()){
  const r=random(hash(`${p.year}-${p.month}-${p.day}|${p.blood}|${dateKey(d)}`));
  const h=9+Math.floor(r()*7);
  const m=[0,10,20,30,40,50][Math.floor(r()*6)];
  return {
    theme:pick(DATA.themes,r),
    overall:pick(DATA.overall,r),
    work:pick(DATA.work,r),
    money:pick(DATA.money,r),
    relation:pick(DATA.relation,r),
    health:pick(DATA.health,r),
    good:pick(DATA.good,r),
    caution:pick(DATA.caution,r),
    avoid:pick(DATA.avoid,r),
    action:pick(DATA.action,r),
    luckyTime:`${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}〜${String(h+1).padStart(2,"0")}:${String((m+20)%60).padStart(2,"0")}`,
    todayWord:pick(DATA.words,r)
  };
}

function updateDays(){
  const y=Number($("year").value)||2000;
  const m=Number($("month").value)||1;
  const max=new Date(y,m,0).getDate();
  const current=$("day").value;
  $("day").innerHTML='<option value="">日</option>';
  for(let d=1;d<=max;d++) $("day").insertAdjacentHTML("beforeend",`<option value="${d}">${d}</option>`);
  if(Number(current)<=max) $("day").value=current;
}

function initBirth(){
  const now=new Date().getFullYear();
  $("year").innerHTML='<option value="">年</option>';
  for(let y=now;y>=1930;y--) $("year").insertAdjacentHTML("beforeend",`<option value="${y}">${y}</option>`);
  $("month").innerHTML='<option value="">月</option>';
  for(let m=1;m<=12;m++) $("month").insertAdjacentHTML("beforeend",`<option value="${m}">${m}</option>`);
  updateDays();
}

function openProfile(){
  const p=getProfile();
  if(p){
    $("year").value=p.year;
    $("month").value=p.month;
    updateDays();
    $("day").value=p.day;
    $("blood").value=p.blood;
  }
  $("profile").hidden=false;
  $("fortune").hidden=Boolean(!p);
  $("close").hidden=!p;
  window.scrollTo({top:0,behavior:"smooth"});
}

function render(){
  const p=getProfile();
  if(!p){
    $("fortune").hidden=true;
    openProfile();
    return;
  }
  const now=new Date();
  const f=buildFortune(p,now);
  $("greeting").textContent=greeting(now.getHours());
  $("date").textContent=jpDate(now);
  $("theme").textContent=f.theme;
  $("overall").textContent=f.overall;
  $("work").textContent=f.work;
  $("money").textContent=f.money;
  $("relation").textContent=f.relation;
  $("health").textContent=f.health;
  $("good").textContent=f.good;
  $("caution").textContent=f.caution;
  $("avoid").textContent=f.avoid;
  $("action").textContent=f.action;
  $("luckyTime").textContent=f.luckyTime;
  $("todayWord").textContent=`「${f.todayWord}」`;
  $("profile").hidden=true;
  $("fortune").hidden=false;
}

$("year").addEventListener("change",updateDays);
$("month").addEventListener("change",updateDays);
$("settings").addEventListener("click",openProfile);
$("close").addEventListener("click",render);
$("save").addEventListener("click",()=>{
  const p={
    year:$("year").value,
    month:$("month").value,
    day:$("day").value,
    blood:$("blood").value
  };
  if(!p.year||!p.month||!p.day||!p.blood){
    $("msg").textContent="生年月日と血液型を入力してください。";
    return;
  }
  localStorage.setItem(KEY,JSON.stringify(p));
  $("msg").textContent="";
  render();
});

initBirth();
render();

if("serviceWorker" in navigator){
  window.addEventListener("load",()=>{
    navigator.serviceWorker.register("./service-worker.js").catch(()=>{});
  });
}
})();
