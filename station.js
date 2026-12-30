const groups=[["A","用地",["位置図・登記事項証明書（謄本）｜PDF","候補地・現地・電柱の写真｜JPEG、PDF、Excel","最寄りの変電所の位置・候補地からの距離｜JPEG、PDF、Excel のいずれか","Google マップのリンク｜候補地と最寄りの変電所を示す地図の URL｜url","面積・日照・境界・系統の調査メモ、測量依頼書｜XLSX または PDF。保管先のリンクでも可","資料の保管先｜用地調査・測量資料の保管先 URL｜url","地権者との交渉記録・合意書｜PDF。用地確保に関する意向を含む"]],["B","接続検討",["接続検討申込書・発電設備仕様書｜PDF","単線結線図・配置図・付近図｜PDF","受付控え・検討料請求書・振込控え｜PDF","接続検討回答書・工事費負担金の請求書・別紙｜原本の PDF。概算額と接続検討の受付番号を含む"]],["B","本申込み（電力会社）",["系統連系の本申込書・添付資料｜PDF","受付控え・受付番号通知｜PDF","事業性の事前評価・案件の立ち上げ｜事前評価資料と事業化の承認記録","用地取得・拡張に関する契約書｜当初の用地契約と追加取得分の契約書","工事費負担金の残額（95％の場合）｜該当する場合のみ。契約に基づく残額の支払関係書類"]],["B","開発許可（行政手続き）",["法令関係書類・伐採届・農地転用関係書類など｜開発前に必要な行政手続きの書類。詳細は別表で管理","発電所売買契約書・電力受給契約書・PPA｜署名済みの契約書の PDF"]],["C","発電所の設計・施工",["電力会社との工程調整｜希望工期、東京電力との協議内容、確定工期","電力設備の変更（東京電力）｜変更内容、連絡日、確認事項、対応期限","保安管理契約（経済産業省）","工程管理表","設計図書一式｜確定配置図、単線結線図、土木設計図など。関連法令を確認","機器仕様書・見積書・注文書・納品書・請求書｜PDF。架台、パネル、PCS、ケーブル、キュービクル、集電箱（低圧用）、副資材、監視システム","施工会社選定の決裁記録｜土木・電気工事の決裁記録。PDF または飛書のリンク","決裁記録のリンク｜施工会社選定に関する飛書の決裁記録の URL｜url","工事請負契約書・見積書｜締結前は見積書、締結後は署名済み契約書の PDF","連系工事の依頼書・受付控え｜指定様式または PDF","残額の支払記録・振込控え・入金確認書｜該当する場合は PDF"]],["C","工事監督",["境界測量｜測量士による測量記録","伐採・整地の完了報告書と写真｜工事会社が提出。写真は JPEG","地質調査（SSW）・載荷試験・架台の再確認｜測量会社による調査・試験記録","キュービクルの設置完了報告書｜工事会社","耐圧試験｜工事会社による試験記録","本工事の施工記録｜杭打ち、架台の組立て、パネルの設置、電気工事、パワコンの設置、幹線の引込み","各種電気測定｜工事会社による測定記録","使用前自己確認（経済産業省）｜主任技術者","竣工検査記録・是正完了報告書・引渡書・保証書｜PDF"]],["D","連系試験・売電開始・精算",["連系試験成績書・連系完了通知・売電開始確認書｜PDF","工事費負担金の追加請求書・返金証憑｜該当する場合は PDF"]],["D","譲渡・名義変更",["譲渡契約書・委任状｜署名済みの書類の PDF","名義変更申請書・完了通知｜電力会社や認定制度に関する名義変更の申請書と完了通知。原本の PDF"]],["D","運用・保守",["保守契約書・点検計画書・除草作業報告書・電気点検報告書｜PDF","発電実績・性能評価・改善記録｜CSV、XLSX、PDF のいずれか"]]], layout=[["ダッシュボード","案件検索","発電所名、案件番号、所在地、担当者、電力会社の受付番号","キーワード検索、段階で絞り込む、条件をクリア","検索条件に合わせて集計と一覧が更新されます。発電所名から詳細を開けます。"],["ダッシュボード","DC・AC容量と今月の支払い","案件数、DC容量、AC容量、今月の支払済額と未払額、段階別の内訳","案件台帳を開く、支払明細を開く、容量と件数を切り替える","絞り込んだ条件を引き継いで、集計の内訳を確認できます。"],["ダッシュボード","直近の対応状況と重要な日程","系統連系の進捗を8区分で集計。申請・回答・支払い・工事の期限を表示","状況別に案件を表示、種類や期間で絞り込む、詳細を開く","案件情報の編集で連系状況を変更できます。期限を選ぶと、手続きや支払いを記録できます。"],["案件台帳","案件一覧","案件番号、発電所名、所在地、進捗段階、担当者、連系状況、DC容量・AC容量、次の期限、未払額","案件を追加、絞り込む、詳細を開く","発電所ごとに1行で表示し、変更しない案件番号で各記録を関連付けます。"],["案件台帳","案件詳細","基本情報、進捗、申請・工事の日程、支払予定と実績、関連資料","案件を編集、段階を変更、予定を追加、支払予定を追加、資料を確認","進捗段階を変更しても、過去の資料と当初の期限は残ります。"],["申請管理","申請一覧","接続検討、本申込み、開発許可、設備変更、名義変更などの提出先、担当者、提出予定日、受付番号","申請を追加、申請名で絞り込む、期限超過を確認","新しい申請の提出予定日をマイルストーン一覧とホーム画面に反映します。"],["申請管理","提出・回答の記録","提出日、回答予定日、回答日、回答内容、連系状況","提出を記録、回答を記録、詳細を表示","提出後は回答予定日を次の期限として表示します。回答済みの申請は履歴として残ります。"],["用地調査","候補地・調査記録","面積、最寄りの変電所と距離、地権者との交渉状況、現地の確認事項","調査を追加、調査結果を編集、用地資料を開く","案件ごとに複数の調査を登録できます。関連する図面や写真は段階Aの資料で管理します。"],["用地調査","調査日程","現地測量や地権者との面談の日程、担当者、完了報告","期限を変更、完了を記録","調査予定をマイルストーン一覧に反映します。"],["工程管理","工事の進捗","開始予定日、完了予定日、担当者、進捗率、完了日","工程を追加、進捗を更新、完了を記録","完了予定日をマイルストーン一覧と同期します。設計・施工の資料は段階Cから確認できます。"],["工程管理","工程表","4週間の工事予定と本日の位置","前の4週間、今日、次の4週間、工程一覧","予定期間を横棒で表示します。工程を選択すると進捗を更新できます。"],["マイルストーン一覧","施工・系統連系","着工、機器搬入、耐圧試験、使用前自己確認、竣工検査、連系、売電開始、保守点検","予定を追加、日程を変更、完了を記録","完了日を登録し、延期した場合は理由と担当者を記録します。"],["マイルストーン一覧","期限一覧","申請・支払い・工事を期限順に表示し、担当者と残り日数を確認","種類で絞り込む、期限超過のみ、7日後まで、案件を開く","支払期限は支払計画と連動します。変更は支払計画で行います。"],["支払管理","支払計画","案件、費目、支払先、支払回、期限、予定額、未払額、支払状況","支払予定を追加、予定を編集、明細を表示","分割払いは支払回ごとに予定を作成し、金額の確定後に集計します。"],["支払管理","支払履歴","支払日、支払額、証憑、社内申請番号、登録者、対応する支払予定","支払いを記録、証憑を添付、履歴を表示","複数回に分けて記録できます。全額の支払いが済むと未完了の一覧から外れます。送金は行いません。"],["工事資料","案件別の資料","発電所を選び、A～D の各段階で必要な資料と提出形式を確認","案件を選択、段階を切り替える、分類を開く、未登録のみ","資料の表示を切り替えても、案件の進捗段階は変わりません。"],["工事資料","添付ファイルとリンク","添付ファイル41項目、リンク3項目。署名や原本の要否と形式を表示","ファイルを添付、プレビュー、リンクを登録、リンクを開く、対象外にする","既存の項目を引き継ぎます。代替資料はどれか1点で可とし、適用条件を確認してから不足を判定します。"]], phases=[["A","用地調査","1 分類・7 項目","候補地の選定、権利関係の確認、現地調査・測量、地権者の意向確認","測量費・用地調査費など（契約に応じて計上）"],["B","申請・許認可","3 分類・11 項目","接続検討の申込みと回答、本申込みと承諾、用地契約、行政手続き","検討料、保証金、土地の手付金、工事費負担金の残額"],["C","設計・施工","2 分類・20 項目","工程と設計の確定、調達、施工、試験、竣工検査","機器代金、工事の出来高払い、連系工事の残金"],["D","連系・運用","3 分類・6 項目","系統連系、売電開始、精算、譲渡、運用・保守点検","追加請求額、返金額、運用保守費"]];

const $=id=>document.getElementById(id), esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const icons=['M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z','M3 4h18v16H3zM3 9h18M3 14h18M9 9v11','M3 5h18v16H3zM7 3v4M17 3v4M3 10h18M7 14h2M14 14h2M7 17h2','M3 6h18v14H3zM3 6l14-3v3M21 11h-6v4h6','M2 6h8l2 2h10l-2 12H2zM2 6V4h8l2 2h8v2','M8 3h8v5H8zM3 16h7v5H3zM14 16h7v5h-7zM12 8v4M6 16v-4h12v4','M14 2L4 14h7l-1 8 10-13h-7z','M5 3h10l4 4v14H5zM14 3v5h5M8 14l3 3 5-6']
icons.push('M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15','M3 3v18h18M7 6h8v3H7zM11 13h10v3H11z')
const menuIcons=[0,1,2,7,3,4,8,9,5],menuOrder=[0,1,2,6,3,7,4,5,8]
const ico=i=>`<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${icons[i]}"/></svg>`
const nav=['ダッシュボード','案件台帳','マイルストーン一覧','申請管理','支払管理','工事資料','用地調査','工程管理','画面構成図'],colors=['#5a81b9','#168d86','#db9233','#8471be'],ABC='ABCD'
// Screen IDs follow the original Japanese prototype. Role switching is local to this preview.
const roles = {
  project: {title:'プロジェクト責任者', views:[...menuOrder]},
  sales: {title:'営業担当', views:[1,2,6]},
  application: {title:'申請担当', views:[1,2,3,4]},
  payment: {title:'支払担当', views:[1,2,3,4,7]},
  construction: {title:'施工担当', views:[1,2,7,5]},
  viewer: {title:'閲覧者', views:[0]},
  admin: {title:'システム管理者', views:[...menuOrder,9]}
}
nav.push('システム管理')
icons.push('M4 5h16v5H4zM4 14h16v5H4zM7 7.5h2M7 16.5h2')
menuIcons.push(icons.length-1)
let role='project'
const can = page => roles[role].views.includes(page)
const tabPages = [1,2,4,5,3,6,7]
const taskPages = {'用地調査':6,'申請':3,'工事':7,'支払い':4}
const permittedTask = type => can(taskPages[type])
const jump = (page,label=nav[page]) => can(page) ? button(label,`navTo(${page})`) : ''

function switchRole(key){
  if(!Object.hasOwn(roles,key)) return
  role=key
  $('modal').close()
  $('modal').replaceChildren()
  $('toast').textContent=''
  term=scope=$('query').value=$('stage').value=''
  docId=null
  ds='A'
  tab=chart=0
  missing=false
  navTo(roles[role].views[0])
}

const today=new Date(Date.now()+32400000).toISOString().slice(0,10),date=n=>new Date(Date.parse(today)+86400000*n).toISOString().slice(0,10),days=d=>Math.round((Date.parse(d)-Date.parse(today))/86400000)
const jpDate=v=>v?new Date(v+'T00:00:00Z').toLocaleDateString('ja-JP',{timeZone:'Asia/Tokyo',year:'numeric',month:'short',day:'numeric'}):'—'
const fmt=n=>n.toLocaleString('ja-JP',{maximumFractionDigits:4}),yen=n=>fmt(n/10000),num=(a,f)=>a.reduce((s,r)=>s+f(r),0)
const statusTypes=[
 ['工事費負担金支払済み','系統連系を推進中','#08786b'],
 ['契約締結済み','残金支払待ち・保留','#217caa'],
 ['本申込手続き中','契約未締結','#4966ae'],
 ['接続検討回答済み・本申込前','評価待ち・高額','#8561aa'],
 ['接続検討審査中','','#b16a16'],
 ['準備・検討中','未申請','#4b8190'],
 ['高額のため中止・成立困難','','#b4433e'],
 ['旧記録','移管済み・再検討','#6b7789']
]
const statusName=i=>statusTypes[i][0]+(statusTypes[i][1]?'（'+statusTypes[i][1]+'）':'')
const statusOptions=statusTypes.map((_,i)=>[i,statusName(i)])
// The preview starts without sample records. Refreshing clears edits.
const stations = [], nodes = [], pays = []
const station=id=>stations.find(p=>p.id===Number(id)),code=id=>'PV-'+String(id).padStart(3,'0')
const landType='用地調査',workType='工事'
let workFilter='',workMode=0,windowStart=-7
function resetWork(){workFilter='';workMode=0;windowStart=-7}
let ledgerStatus='',scheduleKind='',scheduleMonth=false
let applicationState='',applicationName=''
let view=0,focusId=0,tab=0,scope='',term='',chart=0,when='',kind='',payFilter='',docId=null,ds='A',missing=false,files={},timer
const paid=p=>num(p.log,r=>r.amount),left=p=>p.total-paid(p)
function matches(){return stations.filter(p=>(!scope||scope===p.s)&&[p.name,p.area,p.owner,code(p.id),...nodes.filter(n=>n.pid===p.id && can(3)).map(n=>n.ref)].join(' ').toLowerCase().includes(term.toLowerCase().trim()))}
const forList=(rows,ps)=>rows.filter(x=>ps.some(p=>x.pid===p.id))
function tasks(ps){
return [...forList(nodes,ps).map(n=>({...n,deadline:n.sent?n.reply:n.due,action:n.done?'完了':n.sent?'回答待ち':n.type==='申請'?'未提出':'未完了'})),...forList(pays,ps).map(p=>({...p,type:'支払い',deadline:p.due,done:left(p)===0,action:left(p)? '未払額 '+yen(left(p))+' 万円':'支払済み'}))].filter(t=>can(0)||permittedTask(t.type)).sort((a,b)=>Number(!!a.done)-Number(!!b.done)||a.deadline.localeCompare(b.deadline))
}
function dueTag(t){let n=days(t.deadline);return t.done?'<span class="pill green">完了</span>':`<span class="pill ${n<0?'red':n<=7?'orange':''}">${n<0?'期限超過 '+(-n)+'日':n===0?'本日':n+'日後'}</span>`}
function navTo(i){if(!can(i))return;resetWork();applicationState=applicationName='';ledgerStatus='';scheduleKind='';scheduleMonth=false;view=i;focusId=0;when=kind=payFilter='';if(i===5){docId=matches()[0]?.id;ds=station(docId)?.s||'A';missing=false}render();window.scrollTo(0,0)}
function resetScope(){resetWork();applicationState=applicationName='';ledgerStatus=scheduleKind='';scheduleMonth=false;term=scope='';$('query').value='';$('stage').value='';when=kind=payFilter='';focusId=0;render()}
function search(){if(!can(1)||view===9)return;resetWork();applicationState=applicationName='';ledgerStatus='';term=$('query').value;scope=$('stage').value;focusId=0;if(view===8)view=1;render()}
function goProject(id,t=0){if(!can(1)||!can(tabPages[t]))return;if(t===5||t===6)resetWork();if(t===4){applicationState=applicationName=''}focusId=id;tab=t;if(t===3){docId=id;ds=station(id).s;missing=false}render();window.scrollTo(0,0)}
function showStatus(i){if(!can(1))return;view=1;focusId=0;ledgerStatus=String(i);render();window.scrollTo(0,0)}
function selectStage(s){scope=s;$('stage').value=s;navTo(1)}
function showTasks(f=''){navTo(2);when=f;render()}
function openPay(f=''){navTo(4);payFilter=f;render()}
function notify(msg){$('toast').textContent=msg;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',3000)}
const stageBadge=s=>`<span class="stage" style="color:${colors[ABC.indexOf(s)]};background:${colors[ABC.indexOf(s)]}18">${s}</span>${phases[ABC.indexOf(s)][1]}`
const button=(txt,act,cls='')=>`<button type="button" class="${cls}" onclick="${act}">${txt}</button>`
const plink=p=>button(esc(p.name),`goProject(${p.id})`,'link')+`<small>${code(p.id)} ・ ${esc(p.area)}</small>`
const head=(title,sub='',right='')=>`<div class="heading"><div><h1>${title}</h1><p>${sub}</p></div><div class="actions">${right}</div></div>`
const empty=(txt='該当する案件はありません')=>`<div class="empty"><strong>${txt}</strong>${button('条件をクリア','resetScope()','link')}</div>`
const table=(h,rows)=>`<div class="grid"><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('') || `<tr><td class="emptyRow" colspan="${h.length}">${stations.length?'条件に一致する記録はありません。':'案件はまだ登録されていません。'}</td></tr>`}</tbody></table></div>`
const tabs=(arr,val,fn)=>`<div class="tabs pad">${arr.map(([v,t])=>button(t,`${fn}('${v}')`,v===val?'active':'')).join('')}</div>`
const tile=(label,value,unit,caption,icoId,act,cls='')=>`<button class="tile ${cls}" onclick="${act}"><span class="pair">${label}${ico(icoId)}</span><div class="value">${value}<small>${unit}</small></div><small>${caption}</small></button>`
const inMonth=d=>d.slice(0,7)===today.slice(0,7)
function monthly(ps){
 const a=forList(pays,ps),history=a.flatMap(p=>p.log.filter(r=>inMonth(r.when)).map(r=>({p,...r}))).sort((x,y)=>y.when.localeCompare(x.when))
 const pending=a.filter(p=>inMonth(p.due)&&left(p)>0).sort((x,y)=>x.due.localeCompare(y.due))
 return {history,pending,actual:num(history,r=>r.amount),rest:num(pending,left)}
}
function capacity(ps){
 const sumKW=key=>num(ps,p=>Math.round(p[key]*1000))/1000
 return {cap:sumKW('kw'),dc:sumKW('dc')}
}
function stats(ps){let list=forList(pays,ps),total=num(list,x=>x.total),actual=num(list,paid),open=tasks(ps).filter(t=>!t.done);return{total,actual,rest:total-actual,ratio:total?actual/total*100:0,...capacity(ps),open,soon:open.filter(t=>days(t.deadline)<=7),late:open.filter(t=>days(t.deadline)<0).length}}
function statusOverview(ps){
 return `<section class="panel progressPanel"><div class="pair"><h2>直近の対応状況</h2>${button('全'+ps.length+'件を見る　→','navTo(1)','link')}</div>
 <div class="statusLine labels"><span>系統連系の進捗</span><span>案件数</span><span>DC容量<em>（kW）</em></span><span>AC容量<em>（kW）</em></span></div>
 ${statusTypes.map(([label,note,color],i)=>{
   const a=ps.filter(p=>p.status===i),c=capacity(a)
   return `<button class="statusLine statusRow" onclick="showStatus(${i})" style="--c:${color}" aria-label="${statusName(i)}　${a.length}件　DC容量 ${fmt(c.dc)} kW　AC容量 ${fmt(c.cap)} kW"><span><b>${label}</b>${note?`<small>（${note}）</small>`:''}</span><strong>${a.length}</strong><span>${fmt(c.dc)}</span><span>${fmt(c.cap)}</span><i>›</i></button>`
 }).join('')}</section>`
}
function fullSchedule(){const k=scheduleKind,m=scheduleMonth;navTo(2);kind=k;when=m?'month':'';render()}
function schedulePanel(open){
 const rows=open.filter(t=>(!scheduleMonth||inMonth(t.deadline))&&(!scheduleKind||t.type===scheduleKind))
 return `<section class="panel schedule"><div class="pair"><h2>重要な日程 <small>未完了 ${rows.length}件</small></h2>${button('マイルストーン一覧　→','fullSchedule()','link')}</div>
 <div class="pair tools"><div class="tabs sm">${['','用地調査','申請','支払い','工事'].map(k=>button(k||'すべて',`scheduleKind='${k}';render()`,scheduleKind===k?'active':'')).join('')}</div><label><input type="checkbox" ${scheduleMonth?'checked':''} onchange="scheduleMonth=this.checked;render()"> 今月のみ</label></div>
 <div class="agenda">${rows.map(t=>`<button class="event" onclick="${taskAction(t)}"><time datetime="${t.deadline}">${t.deadline.slice(0,4)!==today.slice(0,4)?t.deadline.slice(0,4)+'/':''}${t.deadline.slice(5).replace('-','/')}</time><span class="tag ${t.type==='申請'?'blue':t.type==='工事'?'green':t.type===landType?'landTag':'orange'}">${t.type==='申請'&&t.sent?'回答':t.type}</span><span class="eventBody">${esc(t.name)}<small>${esc(station(t.pid).name)}${t.type==='支払い'?' ・ '+t.action:t.sent?' ・ 回答予定日':''}</small></span>${dueTag(t)}</button>`).join('')||'<div class="empty">該当する未完了の予定はありません。</div>'}</div></section>`
}
function overview(ps){
const s=stats(ps),m=monthly(ps),v=phases.map(([l])=>{let a=ps.filter(p=>p.s===l);return chart===2?a.length:capacity(a)[chart===1?'cap':'dc']}),max=Math.max(1,...v)
return head('ダッシュボード',`日本時間 ${jpDate(today)}　·　プレビュー版です。再読み込みで変更がリセットされます。`,button('画面構成と操作　↗','navTo(8)'))+
`<div class="tiles homeTiles">${tile('合計DC容量',fmt(s.dc),'kW',ps.length+'件 ・ 直流側の容量 →',6,'navTo(1)','dark')}${tile('合計AC容量',fmt(s.cap),'kW',ps.length+'件 ・ 交流側の容量 →',6,'navTo(1)','dark acTile')}${tile('今月の支払済額',yen(m.actual),'万円','支払日基準 ・ '+m.history.length+' 件 →',3,"openPay('monthPaid')",'paidTile')}${tile('今月の未払額',yen(m.rest),'万円','今月が支払期限 ・ '+m.pending.length+' 件 →',3,"openPay('monthOpen')",'pendingTile')}${tile('直近の期限',s.soon.length,'件',`<span class="${s.late?'alert':''}">期限超過 ${s.late}件</span> ・ 本日から7日後まで ${s.soon.length-s.late}件`,2,"showTasks('soon')")}</div>
<div class="split recent">${statusOverview(ps)}${schedulePanel(s.open)}</div>
<div class="split"><section class="panel"><div class="pair"><h2>段階別の内訳</h2><div class="tabs sm">${['DC容量','AC容量','案件数'].map((n,i)=>button(n,`chart=${i};render()`,chart===i?'active':'')).join('')}</div></div>
<div class="pad">${phases.map(([l],i)=>`<button class="barrow" onclick="selectStage('${l}')"><span>${stageBadge(l)}</span><span class="rail"><i style="width:${100*v[i]/max}%;background:${colors[i]}"></i></span><strong>${fmt(v[i])} ${chart===2?'件':'kW'}</strong></button>`).join('')}</div><small>${can(1)?'グラフの棒を選ぶと、該当する案件を確認できます。':'段階別に容量と案件数を確認できます。'}</small></section>
<section class="panel"><div class="pair"><h2>支払状況 <small>全期間</small></h2>${button('支払明細　→','openPay()','link')}</div><div class="moneybox"><div class="ring" style="background:conic-gradient(#10887b ${s.ratio}%,#e0ecee 0)"><div><b>${s.total?s.ratio.toFixed(1)+'%':'—'}</b><small>支払率</small></div></div><div class="legend">${[['支払予定総額',s.total,'#64808d'],['支払済額',s.actual,'#10887b'],['未払額',s.rest,'#d5e6e9']].map(([n,x,c])=>`<div class="pair"><span><i class="dot" style="background:${c}"></i>${n}</span><b>${yen(x)}</b></div>`).join('')}<small>単位は万円</small></div></div></section></div>`+(can(1)?`<section class="panel"><div class="pair"><h2>${term?'検索結果':'案件一覧'} ・ ${ps.length}件</h2>${button('台帳を開く　→','navTo(1)','link')}</div>${projects(ps)}</section>`:'')
}
function ledger(ps){
 const filtered=ps.filter(p=>ledgerStatus===''||p.status===+ledgerStatus),c=capacity(filtered)
 return head('案件台帳','発電所名を選ぶと、案件の詳細や過去の予定を確認できます。',jump(0,'ダッシュボードに戻る'))+
 `<section class="panel"><div class="pair"><h2>案件一覧 ・ ${filtered.length}件　<small>合計DC容量 ${fmt(c.dc)} kW　合計AC容量 ${fmt(c.cap)} kW</small></h2>${select('statusFilter',[['','すべての連系状況'],...statusOptions],ledgerStatus,'ledgerStatus=this.value;render()')}</div>${projects(filtered)}</section>`
}
function projects(ps){return table(['発電所名・案件番号','進捗段階・連系状況','担当者','DC容量（kW）','AC容量（kW）',...(can(4)?['未払額（万円）']:[]),'次の予定'],ps.map(p=>{let s=stats([p]),t=s.open[0];return [plink(p),stageBadge(p.s)+'<small>'+statusName(p.status)+'</small>',esc(p.owner),'<b>'+fmt(p.dc)+'</b>',fmt(p.kw),...(can(4)?[yen(s.rest)]:[]),t?`${button(esc(t.name),taskAction(t),'link')}<small>${jpDate(t.deadline)}　${dueTag(t)}</small>`:'—']}))}
function taskAction(t){return t.type==='支払い'?`payInfo(${t.id})`:`nodeInfo(${t.id})`}
function taskTable(a){return table(['期限','種類','予定・手続き','対象案件','担当者','状況','操作'],a.map(t=>[`${jpDate(t.deadline)}<small>${dueTag(t)}</small>`,`<span class="tag ${t.type==='申請'?'blue':t.type==='工事'?'green':t.type===landType?'landTag':'orange'}">${t.type}</span>`,`${esc(t.name)}${t.ref?`<small>${esc(t.ref)}</small>`:''}`,plink(station(t.pid)),esc(t.owner),t.action,button(t.done?'詳細':t.type==='支払い'?'支払いを記録':t.sent?'回答を記録':t.type==='申請'?'提出を記録':'完了を記録',taskAction(t),'link')]))}
function nodePage(ps){
let a=tasks(ps).filter(t=>!kind||t.type===kind).filter(t=>when==='done'?t.done:when==='all'?true:!t.done&&(when==='month'?inMonth(t.deadline):when==='late'?days(t.deadline)<0:when==='soon'?days(t.deadline)<=7:when==='week'?days(t.deadline)>=0&&days(t.deadline)<=7:true))
return head('マイルストーン一覧','担当業務の予定と期限を確認できます。',jump(6)+jump(3)+jump(7)+button('＋ 予定を追加','nodeForm()','primary'))+
`<section class="panel"><div class="pair"><div class="tabs">${['',...Object.keys(taskPages).filter(permittedTask)].map(k=>button(k||'すべて',`kind='${k}';render()`,kind===k?'active':'')).join('')}</div>${select('when',[['','未完了'],['month','今月の未完了'],['late','期限超過のみ'],['week','本日から7日後まで'],['soon','期限超過・7日後まで'],['done','完了'],['all','すべての予定']],when,'when=this.value;render()')}</div>${taskTable(a)}</section>`
}
const applicationTypes=['接続検討の申込み','本申込み（電力会社）','開発許可申請','電力設備の変更申請','名義変更申請','連系工事の申込み']
const applicationStates=[
 ['draft','未提出','提出予定日を確認','orange',t=>!t.sent&&!t.done],
 ['waiting','回答待ち','回答予定日を確認','blue',t=>t.sent&&!t.done],
 ['done','回答済み','回答内容を確認','green',t=>t.done],
 ['late','期限超過','未提出・回答待ちの内数','red',t=>!t.done&&t.deadline<today]
]
function applicationPage(ps,embedded=false){
 const all=tasks(ps).filter(t=>t.type==='申請')
 const names=[...new Set(all.map(t=>t.name))]
 const subset=all.filter(t=>!applicationName||t.name===applicationName)
 const filter=applicationStates.find(a=>a[0]===applicationState)
 const rows=filter?subset.filter(filter[4]):subset
 const add=button('＋ 申請を追加',embedded?`applicationForm(${ps[0].id})`:'applicationForm()','primary')
 const lead=embedded?'':head('申請管理','申請ごとに提出日と回答日を記録します。次の期限はダッシュボードとマイルストーン一覧にも反映されます。',add)
 const cards=applicationStates.map(([key,label,help,color,include])=>`<button class="tile appCard" aria-pressed="${key===applicationState}" onclick="applicationState=applicationState==='${key}'?'':'${key}';render()"><span class="pair"><span class="pill ${color}">${label}</span>${ico(key==='late'?2:7)}</span><div class="value">${subset.filter(include).length}<small>件</small></div><small>${help}</small></button>`).join('')
 const filters=button('すべて表示',"applicationState=applicationName='';render()",'sm')+select('applicationName',[['','すべての申請名'],...names.map(n=>[n,n])],applicationName,"applicationName=this.value;render()")
 const data=rows.map(t=>{
  const [,label,,color]=applicationStates.find(a=>a[4](t))
  const next=t.done?'回答日':t.sent?'回答予定日':'提出予定日'
  const dates=`<small>${next}</small><b>${jpDate(t.done||t.deadline)}</b>${t.done?'':`<small>${dueTag(t)}</small>`}`
  const info=`<b>${esc(t.name)}</b><small>${esc(t.destination||'提出先未登録')}</small>`
  return [...(embedded?[]:[plink(station(t.pid))]),info,esc(t.owner),`<span class="pill ${color}">${label}</span>`,t.sent?jpDate(t.sent)+`<small>${esc(t.ref)}</small>`:'—',dates,button(t.done?'詳細を表示':t.sent?'回答を記録':'提出を記録',taskAction(t),'link')]
 })
 const content=data.length?table([...(embedded?[]:['発電所名・案件番号']),'申請名・提出先','担当者','状況','提出日・受付番号','次の期限・回答日','操作'],data):`<div class="empty">${all.length?'条件に一致する申請はありません。':'この案件には申請が登録されていません。'}</div>`
 return lead+`<div class="tiles">${cards}</div><section class="panel appList"><div class="pair"><h2>申請一覧 <small>${filter?filter[1]:'すべて'} ・ ${rows.length}件</small></h2><div class="actions">${filters}${embedded?add:''}</div></div>${content}</section>`
}
function applicationForm(pid){
 if(!can(3)) return
 if(!requireProject()) return

 const p=station(pid)||matches()[0]
 const choice=pid?`<div class="wide"><small>対象案件</small><h3>${esc(p.name)}</h3></div>`:`<label class="wide">対象案件${select('pid',pOpts(matches()),p.id,"this.form.elements.owner.value=station(this.value).owner")}</label>`
 const name=field('name','申請名',applicationName,'text','list="appTypes" maxlength="80" placeholder="一覧から選択、または申請名を入力"',true)+`<datalist id="appTypes">${applicationTypes.map(v=>`<option value="${v}"></option>`).join('')}</datalist>`
 form('申請を追加',choice+name+field('destination','提出先','','text','maxlength="80" placeholder="電力会社・自治体など"',true)+field('owner','担当者',p.owner)+field('due','提出予定日',today,'date'),d=>{
  nodes.push({...d,pid:pid||+d.pid,type:'申請',id:nodes.length+1,sent:'',reply:'',done:'',ref:''})
  applicationState=applicationName=''
 },'申請を登録','<p class="muted">未提出の申請として登録します。提出先への送信は行いません。</p>')
}
function payTable(a){return table(['案件','支払内容・支払先','支払期限','予定額','支払済額','未払額','操作'],a.map(p=>[plink(station(p.pid)),`${esc(p.name)}<small>${esc(p.payee)}</small>`,jpDate(p.due)+'<small>'+dueTag({done:!left(p),deadline:p.due})+'</small>',yen(p.total),yen(paid(p)),`<b>${yen(left(p))}</b>`,button(left(p)?'支払いを記録':'履歴を表示',`payInfo(${p.id})`,'link')]))}
function monthDetails(m){
 if(payFilter==='monthOpen')return `<div class="notice">今月が支払期限の未払額　<b>${yen(m.rest)} 万円</b>（${m.pending.length}件）</div>`+payTable(m.pending)
 if(payFilter==='monthPaid')return `<div class="notice">今月の支払済額　<b>${yen(m.actual)} 万円</b>（${m.history.length}件）　支払日を基準に、一部支払いも含めて集計しています。</div>`+table(['支払日','案件','支払内容','取引番号・証憑番号','支払額（万円）','操作'],m.history.map(r=>[jpDate(r.when),plink(station(r.p.pid)),esc(r.p.name),esc(r.note),yen(r.amount),button('履歴を表示',`payInfo(${r.p.id})`,'link')]))
}
function payPage(ps){let a=forList(pays,ps),s=stats(ps),list=a.filter(p=>payFilter==='open'?left(p):payFilter==='late'?left(p)&&days(p.due)<0:payFilter==='done'?!left(p):true).sort((x,y)=>x.due.localeCompare(y.due))
return head('支払管理','一覧の金額は万円単位です。支払いの記録はデモ用の台帳にのみ反映されます。',button('＋ 支払予定を追加','payForm()','primary'))+`<div class="tiles">${[['支払予定総額',s.total,''],['支払完了分の総額',num(a.filter(p=>!left(p)),x=>x.total),'done'],['未払残高',s.rest,'open'],['支払期限超過',num(a.filter(p=>days(p.due)<0),left),'late']].map(([n,v,f])=>tile(n,yen(v),'万円','支払予定を表示 →',3,`openPay('${f}')`,f===payFilter?'dark':'')).join('')}</div><section class="panel"><div class="pair"><h2>支払計画・履歴</h2><small>全期間の支払済額 ${yen(s.actual)} 万円（一部支払いを含む）</small></div>${tabs([['','すべて'],['open','未払いあり'],['late','支払期限超過'],['done','支払済み'],['monthPaid','今月の支払済額'],['monthOpen','今月の未払額']],payFilter,'openPay')}${monthDetails(monthly(ps))??payTable(list)}</section>`}


function select(id,opts,val,handler=''){return `<select id="${id}" name="${id}" aria-label="${({applicationName:'申請名で絞り込む',statusFilter:'連系状況で絞り込む',status:'連系状況',when:'期限・対応状況',doc:'発電所を選択',pid:'案件',s:'進捗段階',type:'予定の種類'})[id]||'選択'}" ${handler?`onchange="${handler}"`:''} required>${opts.map(([x,t])=>`<option value="${esc(x)}" ${String(val)===String(x)?'selected':''}>${esc(t)}</option>`).join('')}</select>`}
const pOpts=ps=>ps.map(p=>[p.id,code(p.id)+' ・ '+p.name])
const pendingLate=n=>!n.done&&n.due<today
function selectWork(key){workFilter=workFilter===key?'':key;render()}
function workMetrics(all,land){
 const metrics=[
  ['','すべて',land?'登録した調査':'登録した工程','blue',()=>true],
  ['open',land?'調査中・予定':'作業中',land?'完了前の調査':'進捗率 1〜99%','orange',n=>!n.done&&(land||n.progress>0)],
  ['done','完了','完了報告を確認','green',n=>n.done],
  ['late','期限超過',land?'調査期限を過ぎたもの':'完了予定日を過ぎたもの','red',pendingLate]
 ]
 const cards=metrics.map(([key,label,caption,style,match])=>`<button class="tile appCard" aria-pressed="${workFilter===key}" onclick="selectWork('${key}')"><span class="pair"><span class="pill ${style}">${label}</span>${ico(land?8:9)}</span><div class="value">${all.filter(match).length}<small>件</small></div><small>${caption}</small></button>`).join('')
 const rows=all.filter(metrics.find(m=>m[0]===workFilter)?.[4]||(()=>true))
 return {rows,cards:'<div class="tiles">'+cards+'</div>'}
}
const sortedNodes=(ps,type)=>forList(nodes,ps).filter(n=>n.type===type).sort((a,b)=>Number(!!a.done)-Number(!!b.done)||a.due.localeCompare(b.due))
function workTarget(pid){
 const p=station(pid)||matches()[0]
 return pid?`<div class="wide"><small>対象案件</small><h3>${esc(p.name)}</h3></div>`:`<label class="wide">対象案件${select('pid',pOpts(matches()),p.id,"this.form.elements.owner.value=station(this.value).owner")}</label>`
}
function stageFiles(id,s){if(!can(5))return;focusId=id;tab=3;docId=id;ds=s;missing=false;render();window.scrollTo(0,0)}
function fileLink(id,s){
 if(!can(5))return ""
 const count=groups.reduce((v,[phase,,a],i)=>v+(phase===s?a.filter((_,j)=>files[id+'-'+i+'-'+j]&&files[id+'-'+i+'-'+j]!=='対象外').length:0),0)
 return button((s==='A'?'用地資料':'施工資料')+'（'+count+'）',`stageFiles(${id},'${s}')`,'link')
}
function workOptions(n,land){
 return `<div class="workButtons">${button(n.done?'完了報告':'完了を記録',`nodeInfo(${n.id})`,'link')}${!n.done||land?button(land?'編集':'進捗を更新',`${land?'landForm':'workForm'}(${n.pid},${n.id})`,'sm'):''}</div>`
}
function workBlank(land){return `<div class="empty">${workFilter?'条件に一致する記録はありません。'+button('すべて表示',"selectWork('')",'link'):(land?'調査の記録がありません。「調査を追加」から登録できます。':'工程の記録がありません。「工程を追加」から登録できます。')}</div>`}
function landInfo(n){
 return `<b>${n.areaM?fmt(+n.areaM)+' m²':'面積未確認'}</b><small>${esc(n.sub||'変電所未確認')}${n.km!==''&&n.km!=null?' ・ '+fmt(+n.km)+' km':''}</small>`
}
function landPage(ps,embedded=false){
 const {cards,rows}=workMetrics(sortedNodes(ps,landType),true)
 const add=button('＋ 調査を追加',embedded?`landForm(${ps[0].id})`:'landForm()','primary')
 const lead=embedded?'':head('用地調査','候補地の条件と地権者との交渉状況を記録します。調査期限はマイルストーン一覧に反映されます。',add)
 const records=rows.map(n=>[
  ...(embedded?[]:[plink(station(n.pid))]),
  `<b>${esc(n.name)}</b><small>${esc(n.memo||'')}</small>`,
  landInfo(n),`<span class="pill ${n.consent==='合意済み'?'green':n.consent==='交渉中'?'orange':''}">${esc(n.consent||'未確認')}</span>`,
  esc(n.owner),jpDate(n.done||n.due)+'<small>'+dueTag({...n,deadline:n.due})+'</small>',...(can(5)?[fileLink(n.pid,'A')]:[]),workOptions(n,true)
 ])
 return lead+cards+`<section class="panel records"><div class="pair"><h2>調査一覧 <small>${rows.length}件</small></h2>${embedded?fileLink(ps[0].id,'A')+add:can(5)?'<small>用地資料には段階Aの図面・写真・交渉記録などを登録できます。</small>':''}</div>${records.length?table([...(embedded?[]:['発電所名・案件番号']),'調査項目・メモ','面積・最寄りの変電所','地権者との交渉','担当者','期限・完了日',...(can(5)?['関連資料']:[]),'操作'],records):workBlank(true)}</section>`
}
const optionalField=(...args)=>field(...args).replace(' required>','>')
function landForm(pid,id){
 if(!can(6)) return
 if(!requireProject()) return

 const n=nodes.find(r=>r.id===id)||{},owner=n.owner||station(pid)?.owner||matches()[0]?.owner
 const fields=workTarget(pid)+field('name','調査項目',n.name,'text','maxlength="70" placeholder="現地測量・境界確認など"',true)
 +field('owner','担当者',owner)+field('due','調査期限',n.due||today,'date',n.done?'readonly':'')
 +optionalField('areaM','用地面積（m²・任意）',n.areaM,'number','min="0.001" step="0.001"')
 +optionField('consent','地権者との交渉',['未確認','意向確認済み','交渉中','合意済み','保留','交渉終了'].map(k=>[k,k]),n.consent||'未確認')
 +optionalField('sub','最寄りの変電所（任意）',n.sub,'text','maxlength="60"')
 +optionalField('km','変電所までの距離（km・任意）',n.km,'number','min="0" step="0.001"')
 +optionalField('memo','調査メモ（任意）',n.memo,'text','maxlength="250" placeholder="日照、境界、接道、系統の確認事項など"',true)
 form(id?'用地調査を編集':'用地調査を追加',fields,d=>{
  if(id)Object.assign(n,d)
  else nodes.push({...d,pid:pid||+d.pid,id:nodes.length+1,type:landType,done:''})
  workFilter=''
 },id?'変更を保存':'調査を登録')
}
function workForm(pid,id){
 if(!can(7)) return
 if(!requireProject()) return

 const n=nodes.find(r=>r.id===id)||{},owner=n.owner||station(pid)?.owner||matches()[0]?.owner
 const fields=workTarget(pid)+field('name','工程名',n.name,'text','maxlength="70" placeholder="基礎工事・配線工事など"',true)
 +field('start','開始予定日',n.start||n.due||today,'date')+field('due','完了予定日',n.due||date(7),'date')
 +field('owner','担当者',owner)+field('progress','進捗率（%）',n.progress||0,'number','min="0" max="99" step="1"')
 +optionalField('memo','作業メモ・日程変更の理由（任意）',n.memo,'text','maxlength="250"',true)
 form(id?'工程・進捗を更新':'工程を追加',fields,d=>{
  if(d.due<d.start)return '完了予定日は開始予定日以降の日付を指定してください。'
  d.progress=+d.progress
  if(id){if(!n.originalDue)n.originalDue=n.due;Object.assign(n,d)}
  else nodes.push({...d,pid:pid||+d.pid,id:nodes.length+1,type:workType,done:''})
  workFilter='';if(workMode&&(days(d.start)>windowStart+27||days(d.due)<windowStart))windowStart=days(d.start)
 },id?'変更を保存':'工程を登録','<p class="muted">完了時は一覧の「完了を記録」から完了日と報告を登録すると、進捗率が100%になります。</p>')
}
function workProgress(n){
 const pct=n.done?100:n.progress||0
 return `<div class="pct"><div class="pair"><small>${n.done?'完了':pct?'作業中':'未着手'}</small><b>${pct}%</b></div><div class="rail"><i style="width:${pct}%;background:${pendingLate(n)?'#c95d48':'#10887b'}"></i></div></div>`
}
function workChart(rows){
 const w=windowStart,short=x=>date(x).slice(5).replace('-','/'),visible=rows.filter(n=>days(n.start||n.due)<w+28&&days(n.due)>=w)
 const controls=`<div class="pair pad"><b>${jpDate(date(w))} 〜 ${jpDate(date(w+27))}</b><div class="actions">${button('← 前の4週間','windowStart-=28;render()','sm')}${button('今日','windowStart=-7;render()','sm')}${button('次の4週間 →','windowStart+=28;render()','sm')}</div></div>`
 const weeks=[0,7,14,21].map(i=>`<span>${short(w+i)} 〜 ${short(w+i+6)}</span>`).join('')
 const bars=visible.map(n=>{
  const first=Math.max(0,days(n.start||n.due)-w),last=Math.min(27,days(n.due)-w)
  const info=jpDate(n.start||n.due)+' 〜 '+jpDate(n.due)
  return `<div class="track"><div>${button(esc(n.name),n.done?`nodeInfo(${n.id})`:`workForm(${n.pid},${n.id})`,'link')}<small>${esc(station(n.pid).name)} ・ ${esc(n.owner)}</small></div><div class="weeks" title="${info}"><span class="period" style="left:${100*first/28}%;width:${100*(last-first+1)/28}%;background:${n.done?'#16877c':pendingLate(n)?'#c75540':n.progress?'#5081bd':'#a8bac6'}"></span>${w<=0&&w+28>0?`<i style="left:${100*(0.5-w)/28}%"></i>`:''}</div>${workProgress(n)}${workOptions(n,false)}</div>`
 }).join('')
 return controls+`<div class="graph"><div class="track"><b>工程名・案件</b><div class="weekDates">${weeks}</div><b>進捗率</b><b>操作</b></div>${bars}</div>`+(visible.length?'':'<div class="empty">この期間に該当する工程はありません。</div>')+`<small>横棒は予定期間、縦線は本日を示します。　${[['未着手','#a8bac6'],['作業中','#5081bd'],['期限超過','#c75540'],['完了','#16877c']].map(([n,c])=>`<i class="dot" style="background:${c}"></i>${n}`).join('　')}</small>`
}
function workPage(ps,embedded=false){
 const {cards,rows}=workMetrics(sortedNodes(ps,workType),false)
 const add=button('＋ 工程を追加',embedded?`workForm(${ps[0].id})`:'workForm()','primary')
 const lead=embedded?'':head('工程管理','工事の予定期間と進捗率を管理します。完了予定日はマイルストーン一覧に反映されます。',add)
 const switcher=`<div class="tabs">${['工程一覧','工程表'].map((v,i)=>button(v,'workMode='+i+';render()',workMode===i?'active':'')).join('')}</div>`
 const records=rows.map(n=>[...(embedded?[]:[plink(station(n.pid))]),`<b>${esc(n.name)}</b><small>${esc(n.memo||'')}</small>`,esc(n.owner),jpDate(n.start||n.due),jpDate(n.due)+'<small>'+dueTag({...n,deadline:n.due})+'</small>'+(n.done?`<small>完了日 ${jpDate(n.done)}</small>`:''),workProgress(n),...(can(5)?[fileLink(n.pid,'C')]:[]),workOptions(n,false)])
 const list=table([...(embedded?[]:['発電所名・案件番号']),'工程名','担当者','開始予定日','完了予定日','進捗率',...(can(5)?['関連資料']:[]),'操作'],records)
 return lead+cards+`<section class="panel records"><div class="pair"><div class="row">${switcher}<small>${rows.length}件</small></div><div class="row">${embedded?fileLink(ps[0].id,'C')+add:'<small>工程表では4週間ごとに予定を確認できます。</small>'}</div></div>${!rows.length?workBlank(false):workMode?workChart(rows):list}</section>`
}
function detail(p){
let st=stats([p]),n=st.open[0]
return button('← '+nav[view]+'に戻る',`focusId=0;render()`,'link')+`<div style="height:10px"></div>`+head(esc(p.name),`${code(p.id)}　·　${esc(p.area)}　·　担当者 ${esc(p.owner)}`,button('案件情報・進捗を編集',`projectForm(${p.id})`))+
`<section class="panel"><div class="pair"><h2>DC容量 ${fmt(p.dc)} kW　<small>AC容量 ${fmt(p.kw)} kW</small></h2>${can(4)?`<span>支払済額 <b>${yen(st.actual)}</b> 万円　未払額 <b>${yen(st.rest)}</b> 万円</span>`:''}</div><div class="pad"><span class="pill blue">連系状況</span>　${statusName(p.status)}</div><div class="flow">${phases.map(([s,t])=>`<div class="${s===p.s?'current':''}">${stageBadge(s)} ${s===p.s?'（現在）':''}</div>`).join('')}</div>${n?`<div class="row">${dueTag(n)} <span>${jpDate(n.deadline)}　${n.type}</span>${button(esc(n.name),taskAction(n),'link')}<small>${esc(n.owner)}</small></div>`:'<small>未完了の予定はありません</small>'}</section><div class="tabs pad">${['案件概要','予定','支払い','工事資料','申請管理','用地調査','工程管理'].map((t,i)=>can(tabPages[i])?button(t,`goProject(${p.id},${i})`,tab===i?'active':''):'').join('')}</div>`+
(tab===5?landPage([p],true):tab===6?workPage([p],true):tab===4?applicationPage([p],true):tab===3?docs([p],true):tab===2?`<section class="panel"><div class="pair"><h2>支払計画 <small>万円</small></h2>${button('＋ 支払予定を追加',`payForm(${p.id})`,'primary')}</div>${payTable(forList(pays,[p]))}</section>`:tab===1?`<section class="panel"><div class="pair"><h2>予定一覧</h2>${button('＋ 予定を追加',`nodeForm(${p.id})`,'primary')}</div>${taskTable(tasks([p]))}</section>`:`<section class="panel"><div class="pair"><h2>未完了の予定 ・ ${st.open.length}</h2><div class="actions">${button('＋ 予定を追加',`nodeForm(${p.id})`)}${can(4)?button('＋ 支払予定を追加',`payForm(${p.id})`):''}</div></div>${taskTable(st.open)}</section>`+(can(5)?`<section class="panel"><h2>段階別の資料</h2><div class="flow">${phases.map(([s,n,c])=>`<div>${button(s+' '+n,`docId=${p.id};tab=3;ds='${s}';missing=false;render()`,'link')}<br><small>${c}</small></div>`).join('')}</div></section>` : ''))
}
function changeDoc(d){docId=+d;ds=station(docId).s;render()}
function changePhase(v){ds=v;render()}
function docs(ps,embedded=false){
if(ps.length && !ps.some(p=>p.id===docId)){docId=ps[0].id;ds=ps[0].s}
const p=ps.length ? station(docId) : null
return (embedded?'':head('工事資料','案件ごとに各段階の資料を確認できます。表示を切り替えても案件の進捗は変わりません。',p ? select('doc',pOpts(ps),docId,'changeDoc(this.value)') : ''))+
`<div class="pair"><div class="tabs pad">${phases.map(([s,n])=>button(s+' '+n,`changePhase('${s}')`,s===ds?'active':'')).join('')}</div>${button(missing?'すべて表示':'未登録のみ',`missing=!missing;render()`,missing?'active':'')}</div><div class="notice">${p ? `${esc(p.name)}　·　現在の段階 ${p.s}　·　表示中の資料 ${ds}　｜　ファイル名とリンクのみを記録します。` : '資料一覧のプレビューです。登録するには対象案件を選択してください。'}</div>`+
groups.map(([s,n,rows],i)=>{
if(s!==ds)return ''
let items=rows.map((r,j)=>{let key=docId+'-'+i+'-'+j,[title,hint,type]=r.split('｜'),f=p && files[key];if(missing&&f)return ''
return `<div class="doc"><span class="tag ${type?'blue':'green'}">${type?'リンク':'添付'}</span><div><p>${title}</p><small>${hint||'形式の指定なし'}</small>${f?`<small style="color:#00796e">${esc(f)}</small>`:''}</div><div class="actions">${!p ? '' : button(f?'編集':type?'リンクを登録':'ファイル名を登録',`fileForm(${i},${j})`,'sm')}${!f?button('対象外',`files['${key}']='対象外';render()`,'sm'):button('登録を取り消す',`delete files['${key}'];render()`,'sm')}</div></div>`}).join('')
return `<details open><summary>${n}<small>${rows.length}項目</small></summary>${items||'<div class="empty">この分類はすべて対応済みです</div>'}</details>`}).join('')
}
function mapPage(){return head('画面構成と操作','本番版で予定しているメニュー、画面、操作をまとめました。各メニュー名を選ぶと、主な機能を試せます。',button('ダッシュボードに戻る','navTo(0)','primary'))+
`<div class="notice">案件番号を使って既存の発電所資料と、申請・工事日程、支払計画、支払履歴の各台帳を関連付けます。デモ版では通知の送信、ファイルのアップロード、送金は行いません。</div><div class="designGrid">${menuOrder.slice(0,-1).map((i,order)=>`<section class="panel"><div class="pair"><h2>${ico(menuIcons[i])}　${button('0'+(order+1)+'　'+nav[i]+' ↗',`navTo(${i})`,'link')}</h2><small>${['経営層・全社員','案件責任者','開発・工事担当','申請担当・案件責任者','経理担当・案件責任者','案件担当者','用地開発担当','施工管理担当'][i]}</small></div><div class="branch">${layout.filter(r=>r[0]===nav[i]).map(([,name,desc,bts,out])=>`<article><h3>${name}</h3><p>${desc}</p>${bts.split('、').map(t=>`<span class="tag">${t}</span>`).join('')}<p>${out}</p></article>`).join('')}</div></section>`).join('')}</div><section class="panel pad"><h2>工事資料の構成　<small>4段階・9分類・44項目</small></h2>${table(['段階','元の台帳の分類','主な予定・手続き','確認が必要な費用'],phases.map(([s,n,k,a,b])=>[s+' '+n+`<small>${k}</small>`,groups.filter(x=>x[0]===s).map(x=>`${x[1]}（${x[2].length}）`).join('<br>'),a,b]))}</section>`}
function requireProject(){
  if(matches().length) return true
  if(stations.length) notify('検索条件をクリアして対象案件を選択してください。')
  else projectForm()
  return false
}
const modelChoices = {'社内 AI':['標準モデル','軽量モデル'],'外部 AI':['文書モデル','推論モデル']}
const modelRules = ['案件要約','申請書の下書き','資料の不足チェック'].map(scene=>({
  scene, provider:'社内 AI', model:'標準モデル'
}))

function adminPage(){
  const pages = [...menuOrder,9]
  const matrix = table(['ロール',...pages.map(i=>nav[i])], Object.values(roles).map(r=>[
    esc(r.title), ...pages.map(i=>r.views.includes(i)
      ? '<span class="allowed" aria-label="表示可能">✓</span>'
      : '<span class="denied" aria-label="表示不可">—</span>')
  ]))
  const rules = modelRules.map(({scene,provider,model},i)=>`
    <div class="modelRule">
      <strong>${scene}</strong>
      <select aria-label="${scene}のプロバイダー" data-provider="${i}">
        ${Object.keys(modelChoices).map(k=>`<option ${k===provider?'selected':''}>${k}</option>`).join('')}
      </select>
      <select aria-label="${scene}のモデル" data-model="${i}">
        ${modelChoices[provider].map(m=>`<option ${m===model?'selected':''}>${m}</option>`).join('')}
      </select>
    </div>`).join('')
  return head('システム管理','システム管理者専用のプレビューです。実際のサーバー設定は変更されません。')+
    `<section class="panel adminRoles"><h2>ロール別の表示権限</h2>
      <small>✓ 表示可能　　— 表示不可</small>${matrix}</section>
    <section class="panel"><h2>業務別の AI モデル設定</h2>
      <p class="muted">テスト用のプロバイダーです。データは外部に送信されません。</p>
      ${rules}
      <small>選択内容は再読み込みまで保持されます。</small>
    </section>
    <section class="panel"><h2>バックエンド</h2>
      <div class="pad row"><span class="pill orange">未接続</span>認証・ユーザー管理、監査ログ、バックグラウンド処理は開発予定です。</div>
    </section>`
}

function render(){
  if(!can(view)) return
  if(focusId && (!can(1)||!can(tabPages[tab]))) focusId=0
  const readonly=role==='viewer'
  document.querySelector('.wrap header').hidden=readonly||view===9
  $('new').hidden=!can(1)
  $('nav').innerHTML=roles[role].views.map(i=>button(ico(menuIcons[i])+nav[i],`navTo(${i})`,`${i===8?'design ':''}${view===i?'active':''}`)).join('')
  const page=$('page')
  page.classList.toggle('readonly',readonly)
  const pages=[overview,ledger,nodePage,applicationPage,payPage,docs,landPage,workPage,mapPage,adminPage]
  page.innerHTML=focusId?detail(station(focusId)):pages[view](matches())
  if(readonly){
    // Keep the dashboard filters, but remove all navigation and record actions.
    page.querySelectorAll('.heading button,.link,.statusRow i').forEach(el=>el.remove())
    page.querySelectorAll('.tile,.statusRow,.event,.barrow').forEach(el=>{
      el.removeAttribute('onclick')
      el.disabled=true
    })
    page.querySelectorAll('.tile small').forEach(el=>{
      if(!el.children.length) el.textContent=el.textContent.replace(' →','')
    })
  }
}

$('page').addEventListener('change',({target})=>{
  if(view!==9 || !can(9)) return
  const {provider,model}=target.dataset
  if(provider!==undefined){
    const rule=modelRules[provider]
    rule.provider=target.value
    rule.model=modelChoices[target.value][0]
    render()
    $('page').querySelector(`[data-provider="${provider}"]`).focus()
  }else if(model!==undefined){
    modelRules[model].model=target.value
  }
})
const field=(name,label,v='',type='text',more='',wide=false)=>`<label ${wide?'class="wide"':''}>${label}<input name="${name}" type="${type}" value="${esc(v)}" ${more} required></label>`
const optionField=(id,label,arr,val,wide=false)=>`<label ${wide?'class="wide"':''}>${label}${select(id,arr,val)}</label>`
const pick=pid=>optionField('pid','対象案件',pOpts(matches()),pid||matches()[0]?.id,true)
function validateJapanese(form){
 for(const el of form.elements){
  if(!el.willValidate||el.validity.valid)continue
  const v=el.validity
  let msg='入力内容を確認してください。'
  if(v.badInput)msg=el.type==='date'?'正しい日付を入力してください。':'数値を入力してください。'
  else if(v.valueMissing)msg='この項目を入力してください。'
  else if(v.rangeOverflow)msg=el.type==='date'?'本日以前の日付を選んでください。':Number(el.max).toLocaleString('ja-JP')+' 以下の値を入力してください。'
  else if(v.rangeUnderflow)msg=el.min+' 以上の値を入力してください。'
  else if(v.typeMismatch)msg='正しい URL を入力してください。'
  else if(v.stepMismatch)msg=el.step==='1'?'整数で入力してください。':'小数点以下は3桁まで入力できます。'
  $('err').textContent=msg;el.focus();return false
 }
 return true
}
function form(title,content,save,label='保存',intro=''){
let m=$('modal')
m.innerHTML=`<div class="pair"><h2>${esc(title)}</h2>${button('閉じる',`$('modal').close()`,'sm')}</div><hr>${intro}<form id="editor" novalidate><div class="fields">${content}</div><div id="err" role="alert"></div><p class="muted">デモ版です。再読み込みで入力内容は消えます。個人情報や機密情報は入力しないでください。</p><div class="foot">${button('キャンセル',`$('modal').close()`)}${save?`<button class="primary">${label}</button>`:''}</div></form>`
$('editor').onsubmit=e=>{e.preventDefault();if(!save)return;if(!validateJapanese(e.target))return;let d=Object.fromEntries(new FormData(e.target));for(let key in d){d[key]=d[key].trim();if(!d[key]&&e.target.elements.namedItem?.(key)?.required!==false){$('err').textContent='必要な項目を入力してください。';return}}let error=save(d);if(error){$('err').textContent=error;return}m.close();render();notify('デモデータを更新しました。')}
if(!m.open)m.showModal()
}
function projectForm(id){
 if(!can(1)) return
let p=station(id)||{s:scope||'A'}
form(id?'案件情報・進捗を編集':'案件を追加',field('name','発電所名',p.name,'text','maxlength="60"',true)+field('area','所在地',p.area)+field('owner','担当者',p.owner)+field('dc','DC容量（kW）',p.dc,'number','min="0.001" step="0.001"')+field('kw','AC容量（kW）',p.kw,'number','min="0.001" step="0.001"')+optionField('s','進捗段階',phases.map(([s,n])=>[s,s+' '+n]),p.s,true)+optionField('status','連系状況',statusOptions,p.status??5,true),d=>{d.kw=+d.kw;d.dc=+d.dc;d.status=+d.status;ledgerStatus='';if(id)Object.assign(p,d);else{p={...d,id:stations.length+1};stations.push(p)}if(!matches().includes(p)){term=scope='';$('query').value=$('stage').value=''}focusId=p.id;tab=0;view=1},id?'変更を保存':'案件を登録')
}
function nodeForm(pid){
 if(!can(2)) return
 if(!requireProject()) return

form('マイルストーンを追加',pick(pid)+optionField('type','種類',[['申請','申請'],['工事','工事'],['用地調査','用地調査']].filter(([type])=>permittedTask(type)),'申請')+field('owner','担当者',station(pid)?.owner)+field('name','予定・手続きの名称','','text','maxlength="80"',true)+field('due','提出予定日または完了予定日',today,'date','',true),d=>{nodes.push({...d,pid:+d.pid,id:nodes.length+1,sent:'',reply:'',done:'',ref:''});kind=when='';if(focusId)tab=1})
}
function nodeInfo(id){
let n=nodes.find(t=>t.id===id)
if(!n || !permittedTask(n.type)) return
const apply=n.type==='申請'&&!n.sent
let intro=`<p>${esc(station(n.pid).name)} ・ ${esc(n.owner)}</p>${n.destination?`<p>提出先　${esc(n.destination)}</p>`:''}<p>当初の予定日 ${jpDate(n.originalDue||n.due)}${n.originalDue&&n.due!==n.originalDue?`　変更後 ${jpDate(n.due)}`:''}</p>${n.sent?`<p>提出日 ${jpDate(n.sent)}　回答予定日 ${jpDate(n.reply)}</p><p>受付番号 ${esc(n.ref)}</p>`:''}`
if(n.type===landType)intro+=`<div class="notice pad">${landInfo(n)}</div>`
if(n.memo)intro+=`<p>${esc(n.memo)}</p>`
if(n.type===workType)intro+=`<p>開始予定日　${jpDate(n.start||n.due)}　進捗率　${n.done?100:n.progress||0}%</p>`
if(n.done)return form(n.name,'',null,'',intro+`<p>${n.sent?'回答日':'完了日'} ${jpDate(n.done)}</p><div class="notice pad">${esc(n.note)}</div>`)
let content=apply?field('sent','提出日',today,'date',`max="${today}"`)+field('reply','回答予定日',date(30),'date')+field('ref','受付番号または管理番号','','text','maxlength="50"',true):field('done',n.sent?'回答日':'完了日',today,'date',`max="${today}"`,true)+field('note',n.sent?'回答内容':'完了報告','','text','maxlength="120"',true)
if(n.type==='申請'){
 const current=station(n.pid).status
 const next=n.name==='接続検討の申込み'?(apply?4:3):n.name==='本申込み（電力会社）'&&apply?2:current
 content+=optionField('status','記録後の連系状況',statusOptions,next,true)
}
form(n.name,content,d=>{if(n.type===workType&&d.done)n.progress=100;if(apply&&d.reply<d.sent)return '回答予定日は提出日以降の日付を指定してください。';if(n.sent&&d.done<n.sent)return '回答日は提出日以降の日付を指定してください。';if(d.status!==undefined){station(n.pid).status=+d.status;delete d.status}Object.assign(n,d)},apply?'提出を記録':n.sent?'回答を記録':'完了を記録',intro)
}
function payForm(pid){
 if(!can(4)) return
 if(!requireProject()) return
form('支払予定を追加',pick(pid)+field('name','支払内容・支払回','','text','maxlength="80"',true)+field('payee','支払先')+field('owner','担当者',station(pid)?.owner)+field('total','支払予定額（円）','','number','step="1" min="1" max="999999999999"')+field('due','支払期限',today,'date'),d=>{pays.push({...d,id:pays.length+1,pid:+d.pid,total:+d.total,log:[]});payFilter='';if(focusId)tab=2})}
function payInfo(id){
 if(!can(4)) return
let p=pays.find(r=>r.id===id),rest=left(p)
let intro=`<p>${esc(station(p.pid).name)} ・ ${esc(p.payee)} ・ 支払期限 ${jpDate(p.due)}</p><div class="notice pad">予定額 ${fmt(p.total)} 円　支払済額 ${fmt(paid(p))} 円　未払額 ${fmt(rest)} 円</div><h3>支払履歴</h3>${p.log.length?p.log.map(r=>`<div class="pair"><span>${jpDate(r.when)}　${esc(r.note)}</span><b>${fmt(r.amount)} 円</b></div>`).join(''):'<small>支払履歴はありません</small>'}`
if(!rest)return form(p.name,'',null,'',intro)
let statusField=p.name.includes('工事費負担金')?optionField('status','記録後の連系状況',statusOptions,station(p.pid).status,true):''
form(p.name,field('when','支払日',today,'date',`max="${today}"`)+field('amount','今回の支払額（円）',rest,'number',`min="1" step="1" max="${rest}"`)+field('note','取引番号または証憑番号','','text','maxlength="60"',true)+statusField,d=>{if(+d.amount>left(p)||+d.amount<=0)return '未払残高の範囲内で金額を入力してください。';if(pays.some(x=>x.log.some(r=>r.note===d.note)))return 'この番号は登録済みです。番号を確認してください。';if(d.status!==undefined){station(p.pid).status=+d.status;delete d.status}p.log.push({...d,amount:+d.amount})},'支払いを記録（デモ）',intro)
}
function fileForm(i,j){
 if(!can(5)) return
let r=groups[i][2][j].split('｜'),key=docId+'-'+i+'-'+j
form(r[0],field('value',r[2]?'リンク先の URL（例）':'ファイル名（例）','',r[2]?'url':'text','maxlength="180"',true),d=>{if(r[2]&&!/^https?:\/\//i.test(d.value))return 'http または https で始まる URL を入力してください。';files[key]=d.value},'登録',`<p>${r[1]||'形式の指定なし'}</p>`)
}
$('role').innerHTML=Object.entries(roles).map(([key,r])=>`<option value="${key}">${r.title}</option>`).join('')
$('role').onchange=e=>switchRole(e.target.value)
$('reset').onclick=resetScope
$('new').onclick=()=>projectForm()
$('stage').innerHTML+=phases.map(([s,n])=>`<option value="${s}">${s} ・ ${n}</option>`).join('')
$('stage').onchange=search;$('query').oninput=search
$('query').onkeydown=e=>{if(view!==9&&can(1)&&e.key==='Enter'&&![3,6,7].includes(view)){let ps=matches();if(ps.length===1){view=1;goProject(ps[0].id)}else navTo(1)}}
render()
