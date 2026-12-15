
const questions=[["1", "OFP", "クライエントにとって意味のある作業を特定できる。"], ["2", "OBP", "クライエントの作業に関する課題を解決するために、作業の難易度を段階づけることができる。"], ["3", "OCP", "クライエントの作業に影響する環境要因（道具・空間・人的支援など）を把握できる。"], ["4", "OFP", "クライエントの現在の作業に関する課題を明確にすることができる。"], ["5", "OBP", "クライエントに合う作業を見つけるため、実際の作業を体験する機会を提供できる。"], ["6", "OFP", "クライエントと協働し、作業に関する目標を設定できる。"], ["7", "OCP", "クライエントの健康・幸福のために、作業がなぜ必要か説明できる。"], ["8", "OFP", "クライエントの作業に対する主観的な経験（重要度、実行度など）を評価できる。"], ["9", "OBP", "クライエントが実際に行う作業を観察し、人・環境・作業の相互関係を分析できる。"], ["10", "OCP", "クライエントにとっての作業の意味や価値がなぜ重要か説明できる。"], ["11", "OFP", "クライエントの作業に関する課題と、役割や習慣の関係を評価し、介入計画を立案できる。"], ["12", "OBP", "クライエントが実際に行う作業の質（努力性・効率性・安全性・自立性）を観察評価できる。"], ["13", "OCP", "クライエントの作業を、過去・現在・未来という時系列のつながりとして捉えることができる。"], ["14", "OFP", "クライエントの作業に関する目標の達成度を継続的に評価することができる。"], ["15", "OBP", "クライエントが実際の作業を行う過程で、手本・介助・助言や問いかけを使い分け、最適な方法の習得を支援できる。"], ["16", "OCP", "クライエントが直面する課題を、身体機能や精神機能だけでなく、作業との関連で捉えることができる。"], ["17", "OFP", "クライエントに作業の意味や価値への気づきを促すことができる。"], ["18", "OBP", "クライエントが作業を通して、自分らしく生きているという実感がもてるよう支援できる。"], ["19", "OCP", "クライエントの作業が、所属する集団の慣習や社会的背景の影響を受けることを理解できる。"], ["20", "OFP", "クライエントの作業への参加のため、周囲の理解を促し、支援的な環境を整えるよう働きかけることができる。"], ["21", "OBP", "クライエントが役割や居場所を得られるよう、実際の作業を用いて支援できる。"], ["22", "OCP", "クライエントが生きるうえで、作業がなぜ必要か説明できる。"], ["23", "OBP", "クライエントの課題解決のため、なじみのある生活環境（自宅・地域など）で作業を用いた介入ができる。"], ["24", "OBP", "クライエントのなじみのある生活環境（自宅・地域など）で介入が困難な場合、類似した模擬的な環境で作業を用いた介入ができる。"], ["25", "OCP", "クライエントの作業に関する課題に対して、状況に応じた多様な専門的推論（リーズニング）を使い分けることができる。"]],legend=[["できない", "言葉を聞いたことがあっても、何をどう考え、説明・実践すればよいか分かりません。"], ["ほとんどできない", "目的や要点の一部は分かりますが、この項目の内容を具体的に説明・実践するのは難しいです。"], ["あまりできない", "必要性は理解しています。手順を一緒に確認したり、具体的な助言を受けたりすれば、説明・実践できます。"], ["ある程度できる", "自分で考えて説明・実践できますが、場面によって迷いや見落としがあります。"], ["ほとんどできる", "普段の場面では、必要な点を押さえ、自信をもって安定して説明・実践できます。"], ["できる", "根拠を示し、相手や状況が変わっても、その人に合わせて説明や実践を工夫できます。"]],sample=[6, 6, 4, 2, 3, 4, 4, 4, 6, 4, 3, 3, 4, 5, 4, 6, 4, 4, 4, 3, 4, 4, 3, 4, 4];
const $=id=>document.getElementById(id),app=$('app'),dlg=$('dialog');
const items=questions.slice();items.splice(15,0,['26','確認','この項目は、必ず「6. できる」を選んでください。これは回答の注意を確認するための設問です。']);
let keyboardMode=false;document.addEventListener("pointerdown",()=>keyboardMode=false);document.addEventListener("keydown",()=>keyboardMode=true);let answers={},profile={},consent='',current=0,auto=false,timer,page=0,previous=0;
function show(p,body){clearTimeout(timer);page=p;app.innerHTML=body;window.scrollTo(0,0);let title=app.querySelector('h1');title.setAttribute('tabindex','-1');title.focus({preventScroll:true})}
function nav(prev,next,txt='次へ'){return '<nav><button onclick="'+prev+'">戻る</button><button class="primary" onclick="'+next+'">'+txt+'</button></nav>'}
function start(){
show(0,`<h1>研究利用の同意</h1><div class="consent-box">
        <p>「OOOsをやってみる」ボタンを押していただきありがとうございます。<br>この画面では、研究利用に関するご確認をさせていただきます。</p>
        <p>今後の尺度改善のため、データを分析させていただけますと幸いです。<br>もちろん、「データを使ってほしくない」場合は「いいえ」を選んでいただいて構いません。その場合、回答データは送信されず、この端末で結果を確認できます。</p>
      </div>
      <p style="font-weight:bold; margin-bottom:20px;">
        回答データを、匿名性を保持した状態で統計的に処理し、研究に利用してもよろしいでしょうか？
      </p>
      
${['はい','いいえ'].map((v,i)=>`<label class="choice"><input type="radio" name="consent" value="${v}" ${consent===v?'checked':''} onchange="consent=this.value"><span><strong>${v}</strong>（${i?'データを使ってほしくないです':'研究や精度向上にデータを使ってもよいです。'}）</span></label>`).join('')}
<p id="err" class="err" role="alert"></p><nav><button class="primary" onclick="if(consent)detailsPage();else $('err').textContent='「はい」または「いいえ」を選択してください'">次へ</button></nav>`)
}
const specs=[["gender", "性別", [["", "選択してください"], ["男性", "男性"], ["女性", "女性"], ["その他", "その他"]]], ["age", "年齢", "歳"], ["degree", "取得学位", [["", "選択してください"], ["短期大学士", "短期大学士"], ["専門士", "専門士/高度専門士"], ["学士", "学士"], ["修士", "修士"], ["博士", "博士"], ["その他", "その他"]]], ["years", "国家資格取得後の年数", "年目"], ["specialty", "主な専門領域", [["", "選択してください"], ["身体障害", "身体障害"], ["精神障害", "精神障害"], ["発達障害", "発達障害"], ["老年期障害", "老年期障害"], ["その他", "その他"]]], ["ooo-experience", "OOOsチェックを行うのは今回が初めてですか？", [["", "選択してください"], ["first", "はい、初めてです"], ["repeat", "いいえ、以前にも行ったことがあります"], ["unknown", "わからない／覚えていない"]]]];
function detailsPage(){
show(1,`<h1>プロフィール</h1><p>以下を入力して「質問回答へ」進んでください。</p><div class="fields">${specs.map(([id,title,opts])=>`<div><label for="${id}">${title}</label>${Array.isArray(opts)?`<select id="${id}" onchange="profile[this.id]=this.value">${opts.map(([v,t])=>`<option value="${v}" ${v===profile[id]?'selected':''}>${t}</option>`).join('')}</select>`:`<div class="number"><input type="number" id="${id}" inputmode="numeric" min="${opts==='歳'?18:0}" max="${opts==='歳'?100:82}" value="${profile[id]??''}" placeholder="未入力" oninput="profile[this.id]=this.value"><span>${opts}</span><button onclick="wheel('${id}','${title}','${opts}')">↕　回して選ぶ</button></div>`}</div>`).join('')}</div><p id="err" role="alert" class="err"></p>${nav('start()','begin()','質問回答へ')}`)
}
function begin(){
for(let [id,title] of specs){const el=$(id);if(!el.value||!el.checkValidity()){$('err').textContent=title+'の入力を確認してください。';el.focus();return}}
before()
}
function modal(title,html){clearTimeout(timer);dlg.innerHTML='<h1 id="modalTitle">'+title+'</h1>'+html;dlg.showModal();dlg.scrollTop=0}
function wheel(id,title,unit){
 const input=$(id),lo=+input.min,hi=+input.max,val=input.value?+input.value:(lo?30:5);
 modal(title,'<div class="wheel" id="roll" tabindex="0" role="spinbutton" aria-label="'+title+'" aria-valuemin="'+lo+'" aria-valuemax="'+hi+'">'+Array.from({length:hi-lo+1},(_,i)=>'<button tabindex="-1">'+(i+lo)+unit+'</button>').join('')+'</div><nav><button onclick="dlg.close()">キャンセル</button><button id="set" class="primary">決定</button></nav>');
 const el=$('roll');let active;
 function paint(){let v=Math.round(el.scrollTop/48);active?.classList.remove('on');active=el.children[v];active?.classList.add('on');el.setAttribute('aria-valuenow',lo+v)}
 el.onscroll=paint;el.scrollTop=48*(val-lo);paint();
 el.onclick=e=>{if(e.target.tagName==='BUTTON'){el.scrollTop=48*Array.from(el.children).indexOf(e.target);paint()}};
 el.onkeydown=e=>{if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();el.scrollTop+=e.key==='ArrowDown'?48:-48;paint()}};
 $('set').onclick=()=>{profile[id]=input.value=String(lo+Math.round(el.scrollTop/48));dlg.close()}
}
function picker(){
 modal('回答一覧',`<p class="sub">番号を押すと、その質問に移動します。</p><div class="list">${items.map(([id],i)=>`<button class="${i===current?'current':''} ${answers[id]?'done':''}" onclick="dlg.close();current=${i};quiz()">${id==='26'?'確認':id}<br><small>${answers[id]?answers[id]+'点':'未'}</small></button>`).join('')}</div><button onclick="dlg.close()">閉じる</button>`)
}
function scales(){
 return `<p class="intro">今の自分に最も当てはまるものを、各項目で1つ選んでください。説明は選ぶときの参考例です。実施回数や指導歴だけで点数は決まりません。</p>
 <div class="scales">${legend.map(([name,desc],i)=>`<div class="scale"><span>${i+1}</span><div><b>${name}</b><p>${desc}</p></div></div>`).join('')}</div>`
}
function before(){
 show(5,`<div class="overline">自己評価・採点シート</div><h1>回答の目安</h1>${scales()}<p class="note">回答中も「回答の目安」から、この説明を確認できます。</p><nav><button onclick="detailsPage()">戻る</button><button class="primary" id="go" onclick="questionStartedAt ||= Date.now();quiz()">回答を始める</button></nav>`)
}

function guide(){
 const y=scrollY;dlg.classList.add('helper');
 dlg.onclose=()=>{dlg.classList.remove('helper');dlg.onclose=null;window.scrollTo(0,y)};
 modal('回答の目安',`<button class="closeHelp" onclick="dlg.close()">閉じる</button>${scales()}<button class="primary" style="width:100%" onclick="dlg.close()">回答に戻る</button>`)
}
const tips={"1": "言葉や表情、選び方を手がかりに、大切にしている作業を本人に確かめます。", "2": "実際の作業の工程・道具・時間を調整し、本人の反応を見ます。", "3": "道具・場所・人の支えのうち、作業を助けたものと妨げたものを一つずつ挙げます。", "4": "診断名だけでなく、「どの作業の何が困るか」を具体化します。", "5": "本人が試せる作業体験を用意し、合う・合わないの手がかりを聞きます。", "6": "目標を本人の言葉で言い換え、合意できているかを確かめます。", "7": "その人に作業が必要な理由を、健康や幸福とのつながりから一文にします。", "8": "本人が感じる重要度や実行度を聞き、観察との違いも残します。", "9": "実際の場面で条件を一つ変え、何が変わったかを観察します。", "10": "同じ料理でも、なぜその人にとって大切なのかを説明します。", "11": "その人の役割や普段の過ごし方が、計画にどう反映されたかを見ます。", "12": "できたかだけでなく、努力、効率、安全、自立の様子を残します。", "13": "過去の習慣、今の暮らし、これからの希望を一本の線で結びます。", "14": "前回と同じ作業目標について、経過と本人の捉え方を確かめます。", "15": "手本・介助・助言・問いかけを選び、本人の反応と理由を振り返ります。", "16": "機能の問題が、どの作業のどの場面に関わるのかを考えます。", "17": "作業後に本人が語る意味を待ち、専門職の価値を押しつけません。", "18": "本人が大切にする作業を実際に行い、自分らしさを感じた場面を尋ね、支援を考えます。", "19": "自分の「普通」をいったん置き、本人や家族の習慣を聞きます。", "20": "参加を難しくする条件について、協力者と一つの工夫を相談します。", "21": "実際の作業の中で、本人が担える役割や参加の機会を一緒に作ります。", "22": "その作業が日々の生活や生き方をどう支えているかを言葉にします。", "23": "自宅・地域の実際の作業場面で、課題と支援方法を確かめます。", "24": "現地で難しい場合は、道具や配置等を再現し、実際の作業を試します。", "25": "安全性を検討したときと、本人のこだわりを聞いたときで、どう考え方を切り替えたかを振り返ります。"},icons={"OCP": "ocp.png", "OFP": "ofp.png", "OBP": "obp.png"};
function getTips(data){
 const sorted=questions.map(([id,cat,text])=>({id:+id,cat,text,value:data[id]})).sort((a,b)=>a.value-b.value||a.id-b.id);
 const equal=sorted[0].value===sorted[24].value, chosen=[];
 for(let k=0;k<3;k++){
  const available=sorted.filter(row=>!chosen.includes(row));
  const best=available.find(row=>row.value===available[0].value&&!chosen.some(prev=>prev.cat===row.cat));
  chosen.push(best||available[0])
 }
 const more=sorted.filter(row=>!chosen.includes(row)&&row.value===chosen[2].value);
 return {chosen,more,equal}
}
function reflection(data){
 const {chosen,more,equal}=getTips(data);
 const message=equal?'今回はすべて同じ点数でした。各領域から一つずつ、実践のヒントを紹介します。':chosen[0].value>=5?'すべての項目で5点以上でした。今の実践を具体的に振り返るためのヒントを三つ選びました。':'今回の回答の中で、点数が低めだった3項目を選びました。';
 const card=({id,cat,text,value})=>`<article class="tip" data-item="${id}"><div class="tiphead"><img src="${icons[cat]}" alt=""><b>項目 ${id}　<span class="${cat}">${cat}</span></b><span>${value}点　${legend[value-1][0]}</span></div>
 <p class="stemtext">${text}</p><p class="tiptext">${tips[id]}</p></article>`;
 return `<div id="ideas"><h2>オーズくんからの提案</h2>
 <div class="talk"><img src="oz.png" alt="オーズくん"><div>${message}<br>最近の支援を一つ思い浮かべて、気になるところから振り返ってみませんか？</div></div>
 <div id="selectedTips">${chosen.map(card).join('')}</div>
 ${more.length?`<details class="others"><summary>同じ${chosen[2].value}点のヒントをもっと見る（${more.length}件）</summary>${more.map(card).join('')}</details>`:''}
 <p class="sub">実践のヒントは『OOOs実践ガイド案』第4章から抜粋。項目番号は紙版と共通です。同点のときは異なる領域を優先し、同じ条件なら項目番号順に紹介しています。</p></div>`
}
let mode='list';
function switchMode(){
 clearTimeout(timer);
 if(mode==='list'){
 const inView=Array.from(document.querySelectorAll('.sheetrow')).filter(el=>el.getBoundingClientRect().bottom>$('sticky').getBoundingClientRect().bottom+15&&el.getBoundingClientRect().top<innerHeight);
 const focus=inView.find(el=>!el.querySelector('input:checked'))||inView[0];if(focus)current=+focus.dataset.n
 }
 mode=mode==='list'?'one':'list';quiz()
}
function viewTabs(){return '<div class="tabs" aria-label="表示形式">'+['一覧式','1問ずつ'].map((t,i)=>'<button aria-pressed="'+(i===0?mode==='list':mode==='one')+'" onclick="if(this.getAttribute(\'aria-pressed\')===\'false\')switchMode()">'+t+'</button>').join('')+'</div>'}
function toRow(n){
 const row=$('row'+n);window.scrollTo(0,Math.max(0,row.getBoundingClientRect().top+scrollY-$('sticky').offsetHeight-10))
}
function quiz(){
 if(mode==='one'){single();return}
 show(2,`<h1 class="sheetTitle">自己評価・採点シート</h1>
 <p class="sub">各項目について現在の自分に最も当てはまるものを1つ選んでください。25項目と確認用の1問があります。</p>
 <div id="sticky">
 <div class="line">${viewTabs()}<button class="helpBtn" onclick="guide()">回答の目安</button><button class="link" onclick="picker()"><span id="cnt">${Object.keys(answers).length}</span> / 26</button><button class="link" onclick="missing()">未回答へ</button></div>
 <div class="track"><i id="progress" style="width:${Object.keys(answers).length/26*100}%"></i></div>
 <div class="key">${legend.map(([name],i)=>`<span><b>${i+1}</b>${name}</span>`).join('')}</div>
 <div class="tablehead"><span>項目</span><span>回答欄</span></div></div>
 <div id="rows">${items.map(([id,cat,txt],i)=>`<div class="sheetrow" id="row${i}" data-n="${i}">
 <div class="word" id="word${i}"><div class="lineno">${(cat==="確認"?"確認用":String(id).padStart(2,'0'))}　${cat==='確認'?'':cat}<span id="picked${i}">${answers[id]?legend[answers[id]-1][0]:''}</span></div>${txt}</div>
 <div class="nums" role="radiogroup" aria-labelledby="word${i}">${legend.map(([title],k)=>`<label><input type="radio" name="q${id}" value="${k+1}" aria-label="${k+1}　${title}" ${answers[id]===k+1?'checked':''} onchange="choose(${i},${k+1})"><span>${k+1}</span></label>`).join('')}</div></div>`).join('')}</div>
 <p class="err" id="err" role="alert"></p><nav><button onclick="before()">戻る</button><button class="primary" id="finish" onclick="finish()">結果を見る</button></nav>`)
 if(current>0)toRow(current)
}
function choose(i,v){current=i;answers[items[i][0]]=v;$('picked'+i).textContent=legend[v-1][0];$('row'+i).classList.remove('need');$('cnt').textContent=Object.keys(answers).length;$('progress').style.width=Object.keys(answers).length/26*100+'%';$('err').textContent=''}
function finish(){if(items.some(([id])=>!answers[id]))missing();else submitAnswers()}
function missing(){
 clearTimeout(timer);let i=items.findIndex(([id])=>!answers[id]);if(i<0){if(mode==='list'){$('finish').focus();$('finish').scrollIntoView({block:'center'})}else{current=25;quiz()}return}
 current=i;if(mode==='one'){quiz();return}
 document.querySelector('.need')?.classList.remove('need');$('row'+i).classList.add('need');toRow(i);$('row'+i).querySelector('input').focus({preventScroll:true})
}

function single(){
 const [id,cat,txt]=items[current];
 show(2,`<div class="line">${viewTabs()}<button class="helpBtn" onclick="guide()">回答の目安</button></div><div class="line"><b>${id==="26"?"確認用の質問":"項目 "+id+" / 25"}</b><button class="link" onclick="picker()">回答一覧（<span id="cnt">${Object.keys(answers).length}</span> / 26）</button></div>
 <div class="track"><i id="progress" style="width:${Object.keys(answers).length/26*100}%"></i></div>
 <div class="line"><span class="tag">${cat}</span></div>
 <h1 class="question" id="stem">${txt}</h1>
 <div class="options" role="radiogroup" aria-labelledby="stem">${legend.map(([name],i)=>`<label class="choice"><input type="radio" name="answer" value="${i+1}" ${answers[id]===i+1?'checked':''}><b>${i+1}</b>${name}</label>`).join('')}</div>
 <nav><button onclick="if(current){current--;quiz()}else before()">戻る</button><button class="primary" id="forward" onclick="advance()">${current===25?'結果を見る':'次へ'}</button></nav>
 <div class="line" style="margin-top:12px"><label class="switch"><input type="checkbox" ${auto?'checked':''} onchange="auto=this.checked;clearTimeout(timer)">選択後に自動で次へ</label><button class="link" onclick="missing()">未回答へ</button></div>
 <p id="err" class="err" role="alert"></p>`)
 app.querySelectorAll('.options input').forEach(el=>el.onclick=e=>{
 clearTimeout(timer);answers[id]=+el.value;$('cnt').textContent=Object.keys(answers).length;$('progress').style.width=Object.keys(answers).length/26*100+'%';$('err').textContent='';
 if(auto&&current<25&&!keyboardMode)timer=setTimeout(advance,480)
 })
}
function advance(){clearTimeout(timer);if(current===25){if(Object.keys(answers).length<26){missing();$('err').textContent='未回答の項目に移動しました。';return}submitAnswers();return}current++;quiz()}
function radar(scores){
 const coord=(k,n)=>[175+Math.sin(k*2*Math.PI/3)*n,133-Math.cos(k*2*Math.PI/3)*n].join(',');
 const poly=vs=>vs.map((v,k)=>coord(k,v*102)).join(' ');
 return `<svg viewBox="0 0 350 220" aria-hidden="true">${[.2,.4,.6,.8,1].map(n=>`<polygon points="${poly([n,n,n])}" stroke="#d4e4f3" fill="none"/>`).join('')}${scores.map((v,k)=>'<polyline points="175,133 '+coord(k,102)+'" stroke="#d4e4f3"/>').join('')}<polygon points="${poly(scores)}" fill="#418dd942" stroke="#235fae" stroke-width="2.5"/>${scores.map((v,k)=>`<circle cx="${coord(k,v*102).split(',')[0]}" cy="${coord(k,v*102).split(',')[1]}" r="4" fill="#205fab"/>`).join('')}<g font-size="14" fill="#173f73" text-anchor="middle"><text x="175" y="20">OCP（作業中心）</text><text x="280" y="209">OFP（作業焦点）</text><text x="70" y="209">OBP（作業基盤）</text></g></svg>`
}
const rankInfo=[["作業の視点への気づき", "クライエントの課題を，心身機能だけでなく作業との関連から捉えることについて，自己認識が見られ始める", "今日の練習は、その人のどんな作業につながっていましたか？"], ["作業の意味・作業に関する課題を捉える", "作業の意味や価値，作業に影響する要因の理解・把握について，自己認識が高まり始める", "その作業が大切な理由を、本人の言葉や様子からどう捉えましたか？"], ["作業を評価・目標・計画に結びつける", "クライエントにとって意味のある作業を特定し，作業に関する評価，目標設定，介入計画に結びつけることについて，自己認識が高まり始める", "本人の希望が、どの評価や目標、介入計画に表れていますか？"], ["OCP/OFP/OBPを統合して支援を展開する", "作業の意味，生活史，社会的背景，環境要因，実際の作業遂行を踏まえた支援や，状況に応じたリーズニングの活用など，OCP/OFP/OBPを統合した実践について，比較的高い自己認識を示す", "状況に合わせて支援を選び直した理由を、後輩にどう伝えますか？"]];
function result(data,r,date=new Date().toLocaleDateString("sv-SE")){
 const scores=['OCP','OFP','OBP'].map(c=>questions.reduce((s,[id,cat])=>s+(cat===c?data[id]:0),0));
 const total=scores.reduce((a,b)=>a+b);
 const rank=r.latent_rank,probs=r.rank_membership;
 const [title,statement,prompt]=rankInfo[rank-1];
 show(3,`<h1>OOOsの結果</h1>
 <div class="score">合計得点<br><strong>${total}</strong> / 150 <div class="three">${scores.map((v,k)=>`<div><span class="domain ${domains[k]}">${domains[k]}</span><br><b>`+v+'</b> / '+(k===2?54:48)+'</div>').join('')}</div></div>
 <a href="#ideas" onclick="event.preventDefault();document.getElementById('ideas').scrollIntoView()" class="resultNext">オーズくんの提案を見る<span>↓</span></a><h2>推定潜在ランク（参考）</h2><div class="rankhead"><b class="rank">Rank ${rank}</b><span>所属確率 <b>${(probs[rank-1]*100).toFixed(1)}%</b></span></div>
 <b class="leadtitle">${title}</b><p id="statement">${statement}</p>
 
 <p class="sub" style="margin-top:10px">出典　OOOs実践ガイド案（2026.12.13）第3章</p>
 <h2 id="reading">各ランクの所属確率と結果の読み方</h2>
 <p class="note">25項目の回答の組み合わせから、所属確率が最も高いランクを示しています。総合得点だけでランクは決まりません。</p>
 ${probs.map((v,k)=>`<div class="bar ${rank===k+1?'top':''}"><span>Rank ${k+1}</span><div class="track"><i style="width:${v*100}%"></i></div><b>${(v*100).toFixed(1)}%</b></div>`).join('')}
 <p class="sub">割合は各ランクへの推定所属確率です。達成率や正答率を示すものではありません。合否や能力の判定には使わず、振り返りの手がかりとしてください。</p>${reflection(data)}
 <h2>領域別の得点</h2>${radar(scores.map((v,k)=>v/(k===2?54:48)))}
 <details><summary>あなたの回答一覧（25項目）</summary>${questions.map(([id,cat,txt])=>`<div class="answer"><b>項目${id}　<span class="${cat}">${cat}</span>　${data[id]}点</b><br>${txt}</div>`).join('')}</details>

 ${saveArea}
 <div style="text-align:center"><a href="https://ooos-toppage.netlify.app/" style="display:inline-block;padding:12px;color:#415e7b;font-size:15px;text-underline-offset:4px">トップページに戻る</a></div>`)
 prepareReport(data,r,scores,total,date);
}

let questionStartedAt, sending=false;
async function submitAnswers(){
 if(sending || !consent || !questionStartedAt) return;
 if(items.some(([id])=>!answers[id])) return missing();
 sending=true;
 const btn=$('finish')||$('forward');
 const original=btn.textContent;
 app.inert=true;
 btn.textContent='集計中…';
 try{
    const attentionCheckDisplayNo=16;
    const oooQuestions=items.map(([id,cat])=>({id,cat:id==='26'?'CHECK':cat}));
    const allAnswered=true;
    const orderedResponses=Object.fromEntries(Object.entries(answers).map(([id,v])=>['q'+id,Number(v)]));
    const data={...profile,...orderedResponses,yearsLicensed:profile.years,oooExperience:profile['ooo-experience'],consent:consent==='はい'?'yes':'no'};
    const GAS_URL = "https://script.google.com/macros/s/AKfycbzGUrcy1N6Ljn-8FZbCfYEm9uyazGtxYXUVsM-B486papg2AZrlFtBQHZRykW0oZ5sT9w/exec";

    let ocp=0, ofp=0, obp=0;
    oooQuestions.forEach(q => {
      if (q.cat === "CHECK") return;

      const v = Number(data[`q${q.id}`]);
      if(q.cat==="OCP") ocp+=v; else if(q.cat==="OFP") ofp+=v; else if(q.cat==="OBP") obp+=v;
    });

    const scoredValues = oooQuestions
      .filter(q => q.cat !== "CHECK")
      .map(q => Number(data[`q${q.id}`]));
    const responseMean = scoredValues.reduce((sum, value) => sum + value, 0) / scoredValues.length;
    const responseVariance = scoredValues.reduce((sum, value) => sum + Math.pow(value - responseMean, 2), 0) / scoredValues.length;
    const responseStdDev = Math.sqrt(responseVariance);
    const completionSeconds = questionStartedAt ? Math.round((Date.now() - questionStartedAt) / 1000) : null;
    const age = Number(data.age);
    const yearsLicensed = Number(data.yearsLicensed);
    const flagAttentionCheckFailed = Number(data.q26) !== 6;
    const flagTooFast = completionSeconds !== null && completionSeconds < 90;
    const flagStraightLining = new Set(scoredValues).size === 1;
    const flagLowVariance = responseStdDev < 0.5;
    const flagProfileInconsistent =
      !Number.isFinite(age) ||
      !Number.isFinite(yearsLicensed) ||
      age < 18 ||
      age > 100 ||
      yearsLicensed < 0 ||
      yearsLicensed > Math.max(age - 18, 0);
    const flagMissingResponse = !allAnswered;
    const qualityFlags = {
      flag_attention_check_failed: flagAttentionCheckFailed,
      flag_missing_response: flagMissingResponse,
      flag_too_fast: flagTooFast,
      flag_straight_lining: flagStraightLining,
      flag_low_variance: flagLowVariance,
      flag_profile_inconsistent: flagProfileInconsistent
    };
    const qualityFlagNames = Object.entries(qualityFlags)
      .filter(([, value]) => value)
      .map(([key]) => key);
    const qualityCheckPassed = qualityFlagNames.length === 0;
    const modelUseCandidate = data.consent === 'yes' && data.oooExperience === 'first' && qualityCheckPassed;

    const latentRankResult=await OOOS_LRT.estimate(orderedResponses);
    const payload = {
      survey_version: "2026-12-13-v3-25-plus-attention",
      consent: data.consent === 'yes',
      ooo_experience: data.oooExperience,
      is_first_ooo: data.oooExperience === 'first',
      gender: data.gender,
      age: age,
      degree: data.degree,
      years_licensed: yearsLicensed,
      specialty: data.specialty,
      ocp_score: ocp,
      ofp_score: ofp,
      obp_score: obp,
      total_score: ocp+ofp+obp,
      attention_check_q26: Number(data.q26),
      attention_check_display_no: attentionCheckDisplayNo,
      completion_seconds: completionSeconds,
      response_std_dev: Number(responseStdDev.toFixed(3)),
      ...qualityFlags,
      quality_flags_count: qualityFlagNames.length,
      quality_flags: qualityFlagNames.join(','),
      quality_check_passed: qualityCheckPassed,
      model_use_candidate: modelUseCandidate,
      lrt_model_version: latentRankResult.model_version,
      latent_rank: latentRankResult.latent_rank,
      rank_membership_rank1: latentRankResult.rank_membership_rank1,
      rank_membership_rank2: latentRankResult.rank_membership_rank2,
      rank_membership_rank3: latentRankResult.rank_membership_rank3,
      rank_membership_rank4: latentRankResult.rank_membership_rank4,
      rank_membership_profile: latentRankResult.rank_membership_profile,
      responses: orderedResponses
    };


    if(payload.consent){
      btn.textContent='送信中…';
      await fetch(GAS_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });

    }
    try{
      sessionStorage.setItem('ooo_result',JSON.stringify({...payload,localDate:new Date().toLocaleDateString('sv-SE')}));
      location.replace('result.html');
    }catch{
      result(answers,latentRankResult);
    }
 }catch(error){
    $('err').textContent='集計または送信に失敗しました。通信環境を確認し、再度お試しください。';
    btn.textContent=original;
    sending=false;
 }finally{app.inert=false}
}
async function loadResult(){
 try{
   const stored=JSON.parse(sessionStorage.getItem('ooo_result'));
   const data=Object.fromEntries(items.map(([id])=>[id,Number(stored.responses['q'+id])]));
   if(!Object.values(data).every(v=>Number.isInteger(v)&&v>=1&&v<=6)) throw Error();
   result(data,await OOOS_LRT.estimate(stored.responses),stored.localDate);
 }catch{
   show(3,'<h1>結果を表示できません</h1><p>同じタブで再読み込みしてください。回答がない場合は、チェックを開始してください。</p><a href="index.html">OOOs チェックへ</a>')
 }
}

const domains=['OCP','OFP','OBP'];
const saveArea=`<div class="saveArea"><button class="primary" type="button" onclick="saveReport()">↓　結果をPDFで保存</button>
<small>印刷画面で「PDFに保存」を選択してください。<br>iPhoneでは印刷プレビューを広げ、共有から「ファイルに保存」を選びます。</small></div>`;
let reportReady;
function prepareReport(values,r,scores,total,date){
 const k=r.latent_rank,info=rankInfo[k-1],cats=domains;
 const iso=/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(date)?date:new Date().toLocaleDateString('sv-SE');
 const day=iso.replace('-','年').replace('-','月')+'日';
 document.title='OOOs_自己評価結果_'+iso;
 document.getElementById('paper')?.remove();
 const paper=document.createElement('div');
 paper.id='paper';
 paper.setAttribute('aria-hidden','true');
 document.body.append(paper);
 const root=paper.attachShadow({mode:'open'});
const pageTop=(n,title)=>`<section><header><div><img src="logo.webp">日本語版　／　25項目</div><b>自己評価記録</b></header><div class=head><h1>${title}</h1><div>実施日　${day}</div></div><footer><span>OOOs　作業中心・作業焦点・作業基盤実践自己評価尺度</span><b>0${n}　/　02</b></footer>`;
root.innerHTML=`<style>*{box-sizing:border-box}:host{margin:0;color:#17365b;font:500 14px/1.55 "Zen Maru Gothic",sans-serif}section{height:296.8mm;width:210mm;padding:12mm 14mm;position:relative;break-after:page}section:last-child{break-after:auto}
header,footer,.row,.bar,.note,.head{display:flex;align-items:center}header,footer,.row{justify-content:space-between}
header,footer,.muted{font-size:12px;color:#426384}header img{width:84px;vertical-align:middle;margin-right:18px}h1,h2,p{margin:0}h1{font-size:28px;letter-spacing:1px}h2{font-size:19px}h1,h2{color:#143969}b,strong{color:#1559a8}
.head{margin:14px 0;justify-content:space-between;border-image:linear-gradient(90deg,#164caa,#79cfff) 1;border-bottom:4px solid;padding-bottom:10px}
footer{position:absolute;bottom:9mm;left:14mm;right:14mm;border-top:1px solid #bdd6ed;padding-top:8px}
.summary{display:grid;grid-template-columns:1fr 275px;gap:24px;align-items:center}
.summary .row{border-bottom:1px solid #d5e4f1;padding:4px 0;font-size:15px}strong{font-size:33px;line-height:1.15}svg{width:100%;display:block}
.box{margin:18px 0;padding:15px 19px;background:#eff7ff;border-radius:13px}
.box h2{margin:4px 0 6px;font-size:20px}.box h2 b{margin-right:18px;font-size:25px}.bars{margin:12px 0;display:grid;grid-template-columns:1fr 1fr;gap:5px 25px}.bar{font-size:13px;gap:10px}.track{flex:1;background:#d8e6f3;border-radius:8px}.track i{display:block;height:9px;border-radius:8px;background:#83aed7}.bar span{width:54px;text-align:right}
.note{gap:16px}.note img{width:74px}.note div{background:#e5f3ff;border-radius:14px;padding:10px 16px;position:relative;flex:1}.note div:before{content:"";position:absolute;left:-10px;top:32px;border-right:12px solid #e5f3ff;border-top:8px solid transparent;border-bottom:8px solid transparent}
.tip{display:grid;grid-template-columns:125px 1fr;gap:9px;padding:9px 0;border-bottom:1px solid #d6e2ef}.tip b{font-size:13px}.tip p{font-size:13px;color:#476383}.tip strong{font-size:14px;line-height:1.6}
.write{margin-top:18px}.rule{height:32px;border-bottom:1px solid #9bbbd7}
table{border-collapse:collapse;width:100%;font-size:12.6px;line-height:1.35}td,th{padding:3.6px 4px;text-align:left;border-bottom:1px solid #d5e4f1}th{background:#eaf4ff;color:#174987}td:first-child,td:nth-child(2),td:last-child,th:not(:nth-child(3)){text-align:center}td:last-child{font-weight:bold;color:#174987;font-size:15px}td:first-child{color:#546d88}td:nth-child(2){font-weight:bold}.OCP{color:#163f85}.OFP{color:#1c62b3}.OBP{color:#0578a6}.legend{display:flex;justify-content:space-between;font-size:12px;margin:10px 0}svg text:nth-child(1){fill:#163f85}svg text:nth-child(2){fill:#1c62b3}svg text:nth-child(3){fill:#0578a6} section{print-color-adjust:exact;-webkit-print-color-adjust:exact}.inner{transform-origin:top left}</style>`+pageTop(1,'自己評価の結果')+`
<div class=summary><div><div class=row><h2>合計得点（粗点）</h2><div><strong>${total}</strong> / 150 点</div></div>
${cats.map((c,i)=>`<div class=row><span><b class="${c}">${c}</b>　${['作業中心','作業焦点','作業基盤'][i]}</span><span><b>${scores[i]}</b> / ${i===2?54:48} 点</span></div>`).join('')}</div><div>${radar(scores.map((v,i)=>v/(i===2?54:48)))}<center class=muted>各領域の満点に対する得点の割合</center></div></div>
<div class=box><div class=row><b>推定潜在ランク</b><b>所属確率　${(100*r.rank_membership[k-1]).toFixed(1)}%</b></div><h2><b>Rank ${k}</b>${info[0]}</h2>${info[1].replaceAll('，','、')}。
<div class=bars>${r.rank_membership.map((v,i)=>`<div class=bar>Rank ${i+1}<div class=track><i style="width:${v*100}%;${i+1===k?'background:#1458aa':''}"></i></div><span>${(100*v).toFixed(1)}%</span></div>`).join('')}</div>
<div class=muted>25項目の回答の組み合わせから、所属確率が最も高いランクを示しています。割合は達成率や正答率を示すものではありません。実践を振り返る手がかりとしてご活用ください。</div></div>
<div class=note><img src="oz.png"><div><h2>オーズくんからの提案</h2>最近の支援を一つ思い浮かべて、気になる項目から振り返ってみませんか？</div></div>
${getTips(values).chosen.map(t=>`<div class=tip><b>項目 ${t.id}　<span class="${t.cat}">${t.cat}</span>　${t.value}点</b><div><p>${t.text}</p><strong>${tips[t.id]}</strong></div></div>`).join('')}
<h2 class=write>次の実践で試してみたいこと</h2><div class=rule></div><div class=rule></div><div class=rule></div></section>`
+pageTop(2,'25項目の回答一覧')+`<div class=legend>${legend.map(([l],i)=>`<span><b>${i+1}</b> ${l}</span>`).join('')}</div>
<table><thead><tr><th width=36>番号</th><th width=50>領域</th><th>自己評価項目</th><th width=46>得点</th></tr></thead><tbody>${questions.map(([id,c,t])=>`<tr><td>${id}</td><td class="${c}">${c}</td><td>${t}</td><td>${values[id]}</td></tr>`).join('')}</tbody></table></section>`
 // Fit longer Can-Do statements and tips without cutting off the writing space.
 const panels=[...root.querySelectorAll('section')].map(section=>{
   const inner=document.createElement('div');
   inner.className='inner';
   const footer=section.querySelector('footer');
   inner.append(...[...section.children].filter(el=>el!==footer));
   section.prepend(inner);
   return {inner,footer};
 });
 function fit(){
   for(const {inner,footer} of panels){
     const h=footer.getBoundingClientRect().top-inner.getBoundingClientRect().top-12;
     inner.style.transform='scale('+Math.min(1,h/inner.offsetHeight)+')';
     inner.style.transformOrigin='top center';
   }
 }
 paper.offsetHeight;
 reportReady=Promise.all([document.fonts.ready,...[...root.images||root.querySelectorAll('img')].map(img=>img.decode().catch(()=>{}))]).then(fit);
 window.onbeforeprint=fit;
}
async function saveReport(){
 await reportReady;
 window.print();
}

if(location.pathname.endsWith('/result.html')) loadResult();
else start();
