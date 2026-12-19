const faq = [
  ['4対4の試合には本体が何台必要ですか？', '選手用に本体8台とソフト8本が必要です。1卓を交代で使えば、16人の大会でも同時にプレイするのは8人です。観戦用の本体とソフトは別に数えます。', 'equipment'],
  ['インターネット回線がない会場でも遊べますか？', '近くの本体同士でローカル通信を使えます。会場に行く前に、本体とソフトを更新し、当日の本体でソフトが起動できる状態にしてください。配信する場合は配信用のインターネット回線を別途準備します。', 'gear'],
  ['観戦画面をプロジェクターに映すには？', '有線LANプレイに切り替え、観戦用にもう1台用意します。その本体のドックから会場のプロジェクターにHDMIで出力し、音声も確認しましょう。選手が観戦画面を見られない配置にします。', 'gear'],
  ['出場料を集めてもいいですか？', '個人が主催する国内の非営利大会では、成人主催者が設営費の範囲で徴収できます。金額の上限、用途の明示、会計書類の公開などの条件を先に確認してください。', 'plan'],
  ['大会名にゲームのタイトルを入れられますか？', '個人向けガイドラインでは、ゲームタイトルやその略称は大会名に使えません。独自の大会名を決めて、使用ソフトの欄でタイトルを紹介しましょう。', 'announce'],
  ['途中で通信が切れたらどうしますか？', '発生時刻とスコアを記録し、次の対戦を始める前に運営に報告してもらいます。再試合の判断基準は募集時に共有し、結果を両代表と確認します。', 'rules']
];
const tools = [
  {id:'equipment', title:'機材計算', summary:'同時対戦卓数、観戦枠、モニター、ケーブル、本体の必要数'},
  {id:'checklist', title:'準備チェックリスト', summary:'準備の進捗を保存・印刷'},
  {id:'faq', title:'よくある質問', summary:'主催前の疑問と回答', body:faq.flat().join(' ')}
];
const pages = [...chapters, ...tools];
const num = i => String(i+1).padStart(2,'0');
const picture = page => `<svg class="spot" aria-hidden="true" viewBox="0 0 140 120"><use href="assets/steps.svg#${page.id}"/></svg>`;
$('#cards').innerHTML = chapters.map((page,i)=>`
<a class="card" href="#${page.id}">
  <span class="number">STEP ${num(i)}</span>
  ${picture(page)}
  <h3>${page.title}</h3><p>${page.summary}</p>
  <span class="forward">${icon('arrow')}</span>
</a>`).join('');

function calculator() {
  $('#content').innerHTML = `<p class="lead">4対4を有線LAN・TVモードで行う場合の目安です。観戦用の席も、各席に本体とモニターを1台ずつ用意する想定です。</p>
  <div class="options"><label>同時に試合をする卓数<select id="tables">${Array.from({length:25},(_,i)=>`<option value="${i+1}">${i+1} 卓</option>`).join('')}</select></label>
  <label>1卓あたりの観戦用本体<select id="viewers"><option value="0">なし</option><option value="1">1 台</option><option value="2">2 台</option></select></label></div>
  <div id="counts" aria-live="polite"></div>
  <p>このほかにルーター、必要数のスイッチングハブ、機器間のLANケーブル、モニター用電源、予備品を準備します。LAN端子のないドックには対応アダプターも必要です。機種ごとにドックや電源の対応を確認してください。</p>
  <a href="#gear">機材と通信環境のガイドを読む →</a>`;
  function update(){
    const tables = Number($('#tables').value);
    const viewers = Number($('#viewers').value) * tables;
    const seats = tables * 8 + viewers;
    $('#counts').innerHTML = `<aside>選手用 ${tables * 8} 席 ＋ 観戦用 ${viewers} 席 ＝ 合計 <b>${seats} 席</b></aside>
    <table><tbody>${[['本体・モニター','台'],['ソフト','本'],['コントローラー','個'],['対応ドック・本体用電源','個'],['HDMI・席用LANケーブル','本']].map(([name,unit])=>`<tr><th>${name}</th><td>${name.includes('・')?'各 ':''}${seats} ${unit}</td></tr>`).join('')}</tbody></table>`;
  }
  $('.options').onchange = update;
  update();
}

function checklist(){
  const key = 's3otwiki:tasks:v1';
  let saved = [], canSave = true;
  try { saved = JSON.parse(localStorage.getItem(key) || '[]'); } catch {canSave=false}
  $('#content').innerHTML = `<p class="lead" id="storage">チェックした項目はこのブラウザに自動保存されます。</p>
  <div class="progress"><b aria-live="polite"></b><progress aria-label="準備の進み具合"></progress></div>
  ${chapters.map((page,i)=>`<section><h2><a href="#${page.id}">${num(i)}　${page.title} →</a></h2>
  ${page.tasks.map((task,j)=>`<label class="task"><input type="checkbox" value="${page.id}-${j}"><span>${task}</span></label>`).join('')}</section>`).join('')}
  <div class="actions"><button class="btn primary" id="print">印刷する</button><button class="btn" id="reset">すべて外す</button></div>`;
  const boxes = [...document.querySelectorAll('.task input')];
  boxes.forEach(box=>box.checked = Array.isArray(saved) && saved.includes(box.value));
  function update(save){
    const values = boxes.filter(box=>box.checked).map(box=>box.value);
    if(save) try{localStorage.setItem(key,JSON.stringify(values))}catch{canSave=false}
    if(!canSave) $('#storage').textContent='このブラウザでは進捗を保存できません。ページを離れる前に印刷してください。';
    $('.progress b').textContent = `${values.length} / ${boxes.length} 完了`;
    $('progress').max = boxes.length;
    $('progress').value = values.length;
    $('#reset').disabled = !values.length;
  }
  $('#content').onchange = () => update(true);
  $('#reset').onclick = () => {
    if(confirm('すべてのチェックを外しますか？')){
      boxes.forEach(box=>box.checked=false);
      update(true);
    }
  };
  $('#print').onclick = () => window.print();
  update(false);
}

const title = document.title;
const dialog = $('dialog');
function closeMenu(){
  $('#open-menu').setAttribute('aria-expanded','false');
  $('#nav').classList.remove('open');
}
function render(){
  dialog.close();
  closeMenu();
  const id = location.hash.slice(1);
  const page = pages.find(entry=>entry.id===id);
  const index = chapters.indexOf(page);
  $('#home').hidden = !!page;
  $('#detail').hidden = !page;
  for(const link of document.querySelectorAll('nav a')){
    if(link.hash===(!page||index>=0?'#steps':'#'+id)) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  document.title = page ? page.title + '｜S3OT Wiki' : title;
  if(page){
    $('#detail').innerHTML = `<a class="back" href="#steps">← 開催ガイド一覧</a>
      <article>${index>=0?'<span class="number">STEP '+num(index)+'</span>':''}<h1 tabindex="-1">${page.title}</h1><div id="content"></div></article>`;
    if(index>=0){
      const next = chapters[index+1] || tools[1];
      $('#content').innerHTML = `<p class="lead">${page.lead}</p>${page.body}
      <div class="pager"><a href="${index?'#'+chapters[index-1].id:'#steps'}">← ${index?chapters[index-1].title:'一覧'}</a><a href="#${next.id}">${next.title} →</a></div>`;
    } else if(id==='equipment') calculator();
    else if(id==='checklist') checklist();
    else $('#content').innerHTML = faq.map(([q,a,dest])=>`<details><summary>${q}</summary><p>${a}</p><a href="#${dest}">${pages.find(p=>p.id===dest).title} →</a></details>`).join('');
    $('article h1').focus({preventScroll:true});
  } else $('#detail').replaceChildren();
  if(id==='steps') $('#steps').scrollIntoView();
  else window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);
$('#open-menu').onclick = () => $('#open-menu').setAttribute('aria-expanded',String($('#nav').classList.toggle('open')));
$('#nav').onclick = closeMenu;

const query = $('dialog input');
const normalize = text => text.normalize('NFKC').toLowerCase().trim();
function search(){
  const terms = normalize(query.value).split(/\s+/);
  const results = pages.filter(page=>{
    const text = normalize([page.title,page.summary,page.lead,page.body,...(page.tasks||[])].join(' ').replace(/<[^>]+>/g,''));
    return terms.every(term=>text.includes(term));
  });
  $('#results').innerHTML = results.map(page=>`<a href="#${page.id}">${page.title}${icon('arrow')}</a>`).join('') || '<p>該当する記事がありません。別の言葉でお試しください。</p>';
}
$('#open-search').onclick = () => {
  closeMenu();
  query.value='';
  search();
  dialog.showModal();
  query.focus();
};
query.oninput = search;
query.onkeydown = e => { if(e.key==='Enter') $('#results a')?.click() };
dialog.onclick = e => {
  if(e.target===dialog || e.target.closest('button,a')) dialog.close();
};
document.addEventListener('keydown', e=>{
  if(e.key==='Escape') closeMenu();
  if(e.key==='/' && !dialog.open && !e.ctrlKey && !e.metaKey && !e.altKey){
    e.preventDefault();
    $('#open-search').click();
  }
});
render();
