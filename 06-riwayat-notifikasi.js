/* DOTS - Riwayat (tabel/list/kartu), notifikasi, indikator dashboard
   HTML (template), CSS, dan JS fitur ini disatukan dalam satu file. */

/* v18 */
V.vtog=()=>`<div class="vt">${[['table','Table','table'],['list','List','list'],['card','Cards','cards']].map(v=>`<button class="${S.v===v[0]?'on':''}" title="${v[1]}" aria-label="${v[1]}" onclick="S.v='${v[0]}';S.pg=1;render()">${ic(v[2])}</button>`).join('')}</div>`;
V.ind=function(D){const dn=D.filter(d=>d.stage==='done'),op=D.filter(d=>d.stage!=='done'),rg=D.filter(d=>d.stage==='reg').sort((a,b)=>a.dibuat.localeCompare(b.dibuat))[0],
 dur=ms=>{const m=Math.max(1,Math.round(ms/6e4));return m<60?m+' menit':m<1440?(m/60).toFixed(1).replace('.0','')+' jam':Math.round(m/1440)+' hari'},
 avg=dn.length?dn.reduce((a,d)=>a+(new Date(d.upd)-new Date(d.dibuat)),0)/dn.length:0,
 R=[['Belum dikirim ke kurir',D.filter(d=>d.stage==='reg').length,rg?'Terlama menunggu '+dur(Date.now()-new Date(rg.dibuat)):'Semua sudah dikirim','clock','w'],
 ['Terlambat atau gagal diterima',D.filter(late).length,'Lebih dari 4 jam atau gagal','alert','r'],
 ['Dokumen Rahasia diproses',op.filter(isSec).length,'Wajib scan wajah dan foto','lock','g'],
 ['Rata-rata waktu selesai',dn.length?dur(avg):'-',dn.length+' dokumen selesai','check','o']];
 return R.map(r=>`<div class="ik"><span class="si ${r[4]}">${ic(r[3])}</span><div><b>${r[0]}</b><small>${r[2]}</small></div><span class="v">${r[1]}</span></div>`).join('')};
V.notifikasi=function(){const L=myNotifs(),un=L.filter(x=>!x.read),rd=L.filter(x=>x.read),I=x=>/diterima|selesai/i.test(x.judul)?'check':/perjalanan|kurir|antar/i.test(x.judul)?'truck':'doc',
 row=x=>{const d=x.doc?getDoc(x.doc):null;return `<div class="nr ${x.read?'':'un'}" onclick="${x.doc?`openNotif('${x.id}','${x.doc}')`:`readNotif('${x.id}')`}"><div class="ni">${ic(I(x))}</div><div class="nb"><div class="nh"><b>${esc(x.judul)}</b><small>${rel(x.t)}</small></div>${x.doc?`<div class="ndoc"><span class="id">${esc(x.doc)}</span>${d?`<span class="ntitle">${esc(d.nama)}</span>`:''}</div>`:''}</div>${x.read?'':'<i class="ud"></i>'}</div>`},
 grp=(t,a)=>a.length?(t?`<div class="ng">${t}</div>`:'')+`<div class="ngrid">${a.map(row).join('')}</div>`:'',sh=S.nf==='un'?un:L;
 return `<div class="tbr"><div class="tabs" style="margin:0"><a class="${S.nf==='all'?'on':''}" onclick="S.nf='all';render()">Semua<em>${L.length}</em></a><a class="${S.nf==='un'?'on':''}" onclick="S.nf='un';render()">Belum dibaca<em>${un.length}</em></a></div>${un.length?`<button class="btn o sm" style="margin-left:auto" onclick="readAll()">${ic('check')}Tandai semua dibaca</button>`:''}</div>
 ${sh.length?(S.nf==='un'?grp('',un):grp('Baru',un)+grp('Sebelumnya',rd)):`<div class="card">${empty(S.nf==='un'?'Tidak ada notifikasi yang belum dibaca':'Belum ada notifikasi','','bell')}</div>`}`};
V.history=function(){const o=(v,l,c)=>`<option value="${v}" ${c===v?'selected':''}>${l}</option>`;
 return `<div class="tbr"><label class="sbar tsb">${ic('search')}<input placeholder="Cari ID, dokumen, aktivitas, pengguna..." value="${esc(S.q)}" oninput="S.q=this.value;S.pg=1;liveList()" aria-label="Cari"></label><div class="flt">
 <select aria-label="Periode" onchange="S.hp=this.value;S.pg=1;liveList()">${o('','Semua tanggal',S.hp)+o('1','Hari ini',S.hp)+o('7','7 hari terakhir',S.hp)+o('30','30 hari terakhir',S.hp)}</select>
 <select aria-label="Jenis aktivitas" onchange="S.hj=this.value;S.pg=1;liveList()">${o('','Semua aktivitas',S.hj)+Object.keys(HJ_L).map(k=>o(k,HJ_L[k],S.hj)).join('')}</select></div>
 <div class="exb"><button class="btn o sm" onclick="exportHist('pdf')">${ic('pdf')}PDF</button><button class="btn o sm" onclick="exportHist('xlsx')">${ic('xls')}Excel</button></div>${V.vtog()}</div><div id="list">${V.histList()}</div>`};
V.histList=function(){const E=histData(),n=E.length;if(!n)return empty('Belum ada riwayat','<span class="hint">Tidak ada aktivitas yang sesuai pencarian atau filter.</span>','history');
 const ps=S.ps,pc=Math.ceil(n/ps);S.pg=Math.min(Math.max(1,S.pg),pc);const L=E.slice((S.pg-1)*ps,S.pg*ps),sd=t=>new Date(t).toLocaleDateString('id-ID',{day:'2-digit',month:'short'}),
 ev=e=>[e.wajah,e.foto].filter(Boolean).map(s=>`<img class="th" src="${s}" alt="Bukti">`).join(''),bg=e=>`<span class="b ${AC[jn(e.aksi)]}">${ic(eic(e.aksi))}${esc(e.aksi)}</span>`;let h;
 if(S.v==='card')h=`<div class="dl">${L.map(e=>`<article class="dc" onclick="openDetail('${e.id}')" tabindex="0" onkeydown="if(event.key==='Enter')openDetail('${e.id}')"><div class="dc-h"><span class="id">${e.id}</span>${bg(e)}</div><h4>${esc(e.nama)}</h4><p class="route">${esc(e.ket)}</p><p class="route">${ic('user')}${esc(e.oleh)} · ${e.peran}</p><p class="route">${ic('clock')}${fdl(e.t)} · ${hms(e.t)}</p>${ev(e)?`<div style="margin-top:8px">${ev(e)}</div>`:''}</article>`).join('')}</div>`;
 else if(S.v==='list')h=L.map(e=>`<div class="lr" onclick="openDetail('${e.id}')"><div style="flex:1;min-width:220px"><p><span class="id">${e.id}</span> <b>${esc(e.nama)}</b></p><small class="hint">${esc(e.ket)} · ${esc(e.oleh)} (${e.peran}) · ${fdl(e.t)}, ${hms(e.t)}</small></div>${bg(e)}${ev(e)}</div>`).join('');
 else h=`<div class="tw"><table class="tb tbm"><thead><tr><th>Tanggal</th><th>Aktivitas</th><th>Dokumen</th><th>Oleh</th><th>Bukti</th></tr></thead><tbody>${L.map(e=>`<tr onclick="openDetail('${e.id}')"><td data-l="Tanggal"><div class="cv"><b>${fdl(e.t)}</b><br><small class="hint">${hms(e.t)}</small></div></td><td data-l="Aktivitas"><div class="cv">${bg(e)}<br><small class="hint">${esc(e.ket)}</small></div></td><td data-l="Dokumen"><div class="cv"><span class="id">${e.id}</span><br><small>${esc(e.nama)}</small></div></td><td data-l="Oleh"><div class="cv">${esc(e.oleh)}<br><small class="hint">${e.peran}</small></div></td><td data-l="Bukti"><div class="cv">${ev(e)||'<span class="hint">-</span>'}</div></td></tr>`).join('')}</tbody></table></div>`;
 return h+V.pager(n,'aktivitas')};
const _r2=render;render=function(){_r2();document.querySelectorAll('.cw').forEach(e=>{e.scrollLeft=e.scrollWidth})};
let _lm=innerWidth<=800;addEventListener('resize',()=>{const m=innerWidth<=800;if(m!==_lm){_lm=m;if(S.acct)render()}});
render();
