/* DOTS - Helper tampilan, Login KUJANG ID, shell, kartu dokumen, pemindai QR, bukti penyerahan
   HTML (template), CSS, dan JS fitur ini disatukan dalam satu file. */

/* Views: semua fungsi render (string HTML) sesuai akun/peran yang login. */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=t=>new Date(t).toLocaleString('id-ID',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
const hm=t=>new Date(t).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
const fdl=t=>new Date(t).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
const hms=t=>new Date(t).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit',second:'2-digit'}).replace(/\./g,':')+' WIB';
const fday=t=>new Date(t).toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
const P={dashboard:'<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
registration:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14h6"/>',doc:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',
tracking:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',handover:'<path d="M7 7h13l-3-3M17 17H4l3 3"/>',history:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',check:'<path d="m5 12 5 5 9-10"/>',truck:'<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>',
bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21h4"/>',pin:'<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
arrow:'<path d="M4 12h15m-6-7 7 7-7 7"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',alert:'<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5h.01"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5h.01"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
moon:'<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>',out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
camera:'<path d="M3 8a2 2 0 0 1 2-2h2l2-2h6l2 2h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="4"/>',upload:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>'};
P.plus='<path d="M12 5v14M5 12h14"/>';P.panelC='<rect x="3" y="3" width="18" height="18" rx="2.5"/><path d="M9 3v18M16 15l-3-3 3-3"/>';P.panelO='<rect x="3" y="3" width="18" height="18" rx="2.5"/><path d="M9 3v18M14 9l3 3-3 3"/>';P.pdf='<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>';P.xls='<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16"/>';P.qr='<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M21 14v.01M14 21h3M21 17v4"/>';P.refresh='<path d="M20 11a8 8 0 0 0-14-4M4 13a8 8 0 0 0 14 4M4 4v4h4M20 20v-4h-4"/>';
P.globe='<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>';
const ic=(n,c)=>`<svg class="ic ${c||''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const stCls={'Dokumen Didaftarkan':'gray','Menunggu Penerimaan':'warn','Dalam Perjalanan':'prog','Selesai':'ok'};
const badge=d=>`<span class="b ${stCls[d.status]}"><i></i>${d.status}</span>`;
const TIPE=[['Umum','Umum','Dapat dilihat pihak terkait'],['Rahasia','Rahasia','Hanya pihak berwenang']];
const TC={'Umum':'gray','Rahasia':'red'};
const isSec=d=>d.tipe==='Rahasia';
const conf=d=>`<span class="b ${TC[d.tipe]}">${isSec(d)?ic('lock'):''}${d.tipe}</span>`;
const empty=(t,s,i)=>`<div class="empty"><div class="eb">${ic(i||'search')}</div><b>${t}</b>${s||''}</div>`;
const NAV={dashboard:'Dashboard',registration:'Registration',tracking:'Tracking',handover:'Handover',history:'History',notifikasi:'Notifikasi'};
const SUB={dashboard:'Ringkasan dokumen dan tugas.',registration:'Isi data dokumen baru.',tracking:'Cari dan pantau dokumen.',handover:'Catat serah terima dokumen.',history:'Riwayat semua aktivitas.',notifikasi:'Kabar terbaru dokumen.'};
const STEPS=['Terdaftar','Diambil kurir','Diserahkan','Diterima'];
const SI=['registration','truck','handover','check'];
const steps=(d,full)=>{const i={reg:0,tokurir:1,kurirok:1,transit:2,failed:2,delivered:3,done:4}[d.stage];return `<ol class="steps ${full?'full':''}">${STEPS.map((s,k)=>`<li class="${k<i?'dn':k===i?(d.stage==='failed'?'bad':'cur'):''}"><i>${ic(SI[k])}</i>${s}</li>`).join('')}</ol>`};
const jn=a=>/didaftarkan/.test(a)?'reg':/diambil|pengambilan/i.test(a)?'ambil':/Diserahkan ke/.test(a)?'serah':/Belum/.test(a)?'gagal':/dikonfirmasi/.test(a)?'konf':'lain';
const eic=a=>({reg:'registration',ambil:'truck',serah:'handover',gagal:'alert',konf:'check',lain:'doc'})[jn(a)];
const dayLabel=t=>{const d=new Date(t),n=new Date(),y=new Date();y.setDate(n.getDate()-1);return (d.toDateString()===n.toDateString()?'Hari Ini · ':d.toDateString()===y.toDateString()?'Kemarin · ':'')+fday(t)};
const mmss=n=>String(Math.floor(Math.max(0,n)/60)).padStart(2,'0')+':'+String(Math.max(0,n)%60).padStart(2,'0');
const PT={registration:'Registration Document'};
const RL={admin:'Admin',kurir:'Kurir',penerima:'Penerima'};
const V={
rs(){return S.auth.cd>0?`Kirim ulang dalam <b class="mono" id="cd">${mmss(S.auth.cd)}</b>`:`<button class="lnk" onclick="otpResend()">Kirim Ulang Kode</button>`},
login(){const a=S.auth,T=['Pilih akun','Verifikasi OTP','Masuk KUJANG ID'];let b='';
 const seg=(items,cur,fn)=>`<div class="seg2">${items.map(i=>`<button type="button" class="${cur===i[0]?'on':''}" onclick="${fn}('${i[0]}')">${i[1]}</button>`).join('')}</div>`;
 const er=a.err?`<div class="err ${a.step===2?'c':''}" style="margin:-4px 0 12px">${a.err}</div>`:'';
 if(a.step===1){const tko=a.tipe==='TKO',cs=DB.accounts.filter(c=>c.status===a.tipe);
  b=`<p class="hint c" style="margin-bottom:8px">Pilih tipe akun</p>${seg([['TKO','TKO'],['TKNO','TKNO']],a.tipe,'loginTipe')}
  ${tko?'':`<div class="note" style="margin:14px 0"><span><b>Tenaga Kerja Non-Organik</b><br>Gunakan username &amp; password dari IT Support.</span></div>`}
  ${tko?`<div class="dl" style="gap:8px;margin:14px 0">${[['Identik / PI Smart','Akun Pupuk Indonesia Group','#059669'],['ESS','Employee Self Service','#059669'],['DOF','Digital Office','#7C3AED']].map(m=>`<label class="rd" style="border-left:4px solid ${m[2]}"><input type="radio" name="mt" ${a.metode===m[0]?'checked':''} onchange="S.auth.metode='${m[0]}'"><span><b>${m[0]}</b><small>${m[1]}</small></span></label>`).join('')}</div><p class="hint" style="font-style:italic;margin:-4px 0 14px">Karyawan organik: login lewat salah satu metode di atas.</p>`:'<div style="height:14px"></div>'}
  <div class="f"><label>Username ${a.tipe}</label><input value="${esc(a.user)}" placeholder="Masukkan username Anda" autocomplete="username" oninput="S.auth.user=this.value" onkeydown="if(event.key==='Enter')signIn()"></div>
  <div class="f"><label>Password</label><input type="password" value="${esc(a.pass)}" placeholder="Masukkan password Anda" autocomplete="current-password" oninput="S.auth.pass=this.value" onkeydown="if(event.key==='Enter')signIn()"></div>${er}
  <button class="btn dk" style="width:100%" onclick="signIn()">Sign In</button><p class="hint c" style="margin-top:12px">Lupa password? <b>Hubungi IT Support ext. 1234</b></p>
  <div class="demo">Simulasi · password: <b>demo123</b><br>Username ${a.tipe}: ${cs.map(c=>`<button class="lnk" onclick="fillDemo('${c.user}')">${c.user}</button>`).join(', ')}</div>
  <div class="note w" style="display:block;margin-top:14px"><b>Keamanan akun</b><br>• Terkunci setelah 3× gagal login<br>• Jangan bagikan password/OTP<br>• Terkunci? Hubungi IT ext. 1234</div>`}
 if(a.step===2){const c=DB.accounts.find(x=>x.id===a.id);
  b=`<button class="back" onclick="otpBack()" aria-label="Kembali">${ic('arrow')}</button><div class="wa">${ic('phone')}</div><h2 class="c" style="font-size:24px;margin-bottom:6px">Verifikasi</h2><p class="hint c">Masukkan 6 digit kode dari WhatsApp <b>${c.hp}</b></p>
  <div class="otp">${[0,1,2,3,4,5].map(i=>`<input class="ob" id="o${i}" maxlength="1" inputmode="numeric" autocomplete="${i?'off':'one-time-code'}" aria-label="Digit ${i+1}" oninput="otpIn(this,${i})" onkeydown="otpKey(event,${i})" onpaste="otpPaste(event)">`).join('')}</div>${er}
  <p class="hint c" id="rsw" style="margin-bottom:14px">${V.rs()}</p><button class="btn" style="width:100%;padding:12px" onclick="verifyOtp()">Verifikasi &amp; Masuk KUJANG ID</button>
  <div class="demo" style="margin-top:14px"><b style="color:var(--tx)">Kode berlaku 5 menit</b><br>Nomor salah? Hubungi IT Support ext. 1234.<br>Simulasi: kode OTP <b>123456</b>.</div>`}
 if(a.step===3)b=`<div class="empty"><div class="sp" style="margin:0 auto 14px"></div><b>Menghubungkan ke KUJANG ID...</b></div>`;
 return `<div class="lg"><div class="lc"><div class="lt">${T.map((t,i)=>`<span class="${a.step>=i+1?'on':''}">${t}</span>`).join('')}</div>
 ${a.step===1?`<div class="klogo">K</div><h1 style="text-align:center;letter-spacing:1px">KUJANG ID</h1><p class="hint c" style="margin-bottom:18px">Identity Provider · PT Pupuk Kujang</p>`:''}${b}
 <p class="hint c" style="margin-top:14px">Mode simulasi. <button class="lnk" onclick="askReset()">Reset Simulation</button></p></div></div>`},

shell(){const m=me(),un=myNotifs().filter(n=>!n.read).length,dark=document.documentElement.dataset.theme==='dark';
 if(!MENU[S.role].includes(S.page)&&S.page!=='notifikasi')S.page='dashboard';
 return `<div class="layout"><nav class="side"><div class="sbrand"><div class="logo">D</div><div><b>DOTS</b><small>Document Tracking System</small></div></div><div class="menu">${MENU[S.role].map(k=>`<a class="${S.page===k?'on':''}" title="${NAV[k]}" onclick="go('${k}')">${ic(k)}<span class="lb">${NAV[k]}</span></a>`).join('')}</div>
</nav>
<div class="col"><header class="nav"><div class="lft"><button class="sbi sbt" title="Ciutkan / lebarkan menu" aria-label="Ciutkan atau lebarkan menu" onclick="toggleSide()"><span class="io">${ic('panelO')}</span><span class="ic2">${ic('panelC')}</span></button><div class="brand mbrand"><div class="logo">D</div><div><b>DOTS</b><small>Document Tracking System</small></div></div></div>
<div class="tools"><button class="btn o sm" onclick="askReset()">${ic('refresh')}<span class="tx">Reset Simulation</span></button><button class="ib" data-tip="Notifikasi" aria-label="Notifikasi" onclick="go('notifikasi')">${ic('bell')}${un?`<span class="n">${un}</span>`:''}</button>
<button class="ib" data-tip="${dark?'Mode Terang':'Mode Gelap'}" aria-label="Ganti Tema" onclick="toggleTheme()">${ic(dark?'sun':'moon')}</button>
<div class="pw"><button class="pf" aria-haspopup="true" aria-label="Profil" onclick="toggleProf(event)"><span class="pa">${esc(m.nama[0])}</span><span class="pt"><b>${esc(m.nama)}</b><small>${roleLabel()}</small></span></button>
<div class="pop"><span class="b ${m.status==='TKO'?'prog':'gray'}">${m.status}</span><small>${m.status==='TKO'?'Tenaga Kerja Organik':'Tenaga Kerja Non-Organik'}</small><b>${esc(m.nama)}</b><small>${roleLabel()} · ${esc(m.dept)}</small><button class="btn o sm" onclick="logout()">${ic('out')}Logout</button></div></div></div></header>
<main><div class="ph"><div><h1>${PT[S.page]||NAV[S.page]}</h1><p class="sub">${SUB[S.page]}</p></div>${S.page==='dashboard'?V.roleSel():''}</div>${V[S.page]()}</main></div></div>`},

roleSel(){const ks=DB.d.kurirs.map(k=>{let a=DB.accounts.find(x=>x.role==='kurir'&&x.kid===k.id);if(!a){a={id:'kurir-'+k.id,user:'kurir.'+k.id.toLowerCase(),nama:k.nama,role:'kurir',status:'TKO',dept:'Logistik',hp:k.hp||'',kid:k.id};DB.accounts.push(a)}a.nama=k.nama;return a}),o=(a,t)=>`<option value="${a.id}" ${S.acct.id===a.id?'selected':''}>${esc(t)}</option>`;
 return `<label class="rsel"><span>Peran</span><select aria-label="Ganti peran" onchange="switchRole(this.value)">${DB.accounts.filter(a=>a.role==='admin').map(a=>o(a,'Admin')).join('')}<optgroup label="Kurir">${ks.map(a=>o(a,a.nama)).join('')}</optgroup><optgroup label="Penerima">${DB.accounts.filter(a=>a.role==='penerima').map(a=>o(a,a.nama)).join('')}</optgroup></select></label>`},
phelp:v=>{const e=findEmp(v);return v.trim()?(e?'✓ '+esc(e.nama)+' · '+esc(e.dept):'Belum cocok dengan data karyawan.'):'Ketik nama lengkap karyawan.'},
cards(docs,btns){return docs.length?`<div class="dl">${docs.map(d=>`<article class="dc ${isSec(d)?'sec':''}" onclick="openDetail('${d.id}')" tabindex="0" onkeydown="if(event.key==='Enter')openDetail('${d.id}')">
<div class="dc-h"><span class="id">${d.id}</span>${conf(d)}${badge(d)}</div><h4>${esc(d.nama)}</h4>
<p class="route">${ic('user')}${esc(d.pengirim)} ${ic('arrow')} ${esc(d.penerima)} · ${esc(d.deptTujuan)}</p><p class="route">${ic('pin')}${esc(d.lokasi)}</p>${d.kurir?`<p class="route">${ic('truck')}Kurir: ${esc(d.kurir)}</p>`:''}
${d.alasan?`<p class="warnline">${ic('alert')}Belum diterima: ${esc(d.alasan)}</p>`:''}${steps(d)}
<div class="dc-a">${btns?btns(d):''}<button class="btn o sm" onclick="event.stopPropagation();openDetail('${d.id}')">Lihat detail</button></div></article>`).join('')}</div>`:empty('Tidak ada dokumen','<span class="hint">Coba ubah kata kunci atau filter.</span>')},
rowBtn(d,types){return types.filter(t=>can(t,d)).map(t=>`<button class="btn sm" onclick="event.stopPropagation();act('${t}','${d.id}')">${ACT[t].btn}</button>`).join('')},
actItem:e=>`<div class="li"><div class="dot">${ic(eic(e.aksi))}</div><div><p><b>${e.id}</b> · ${esc(e.aksi)}</p><small>${esc(e.oleh)} · ${fmt(e.t)}</small></div></div>`,

chart(){const N=S.cp,now=new Date(),keys=[];for(let i=N-1;i>=0;i--){const d=new Date(now);d.setDate(d.getDate()-i);keys.push(d)}
 const SR=[[/didaftarkan/,'Registrasi','var(--c1)'],[/Diserahkan ke penerima/,'Penyerahan','var(--c2)'],[/dikonfirmasi/,'Konfirmasi Penerimaan','var(--c3)']],ev=evts(vis());
 const data=SR.map(s=>keys.map(k=>ev.filter(e=>s[0].test(e.aksi)&&new Date(e.t).toDateString()===k.toDateString()).length)),tot=keys.map((_,i)=>data[0][i]+data[1][i]+data[2][i]),mx=Math.max(1,...tot);
 const W=580,H=340,PL=52,PR=20,PT=32,PB=56,B=H-PB,CH=B-PT,gw=(W-PL-PR)/N,bw=Math.min(44,gw*.62),ym=Math.max(4,Math.ceil(mx/4)*4),X=i=>PL+i*gw+gw/2,Y=v=>B-v/ym*CH;
 let g=`<defs><linearGradient id="chartBar" x1="0" y1="0" x2="0" y2="1"><stop style="stop-color:var(--cb1)"/><stop offset="1" style="stop-color:var(--cb2)"/></linearGradient></defs>`;
 g+=[0,1,2,3].map(k=>k%2===0&&k<3?`<rect x="${PL}" y="${B-CH*(k+1)/4}" width="${W-PL-PR}" height="${CH/4}" fill="currentColor" opacity=".05"/>`:'').join('');
 g+=[0,1,2,3,4].map(k=>{const y=B-CH*k/4;return `<line x1="${PL}" x2="${W-PR}" y1="${y}" y2="${y}" stroke="currentColor" opacity="${k?.14:.3}" ${k?'stroke-dasharray="3 6"':''}/><text x="${PL-10}" y="${y+4}" font-size="12" text-anchor="end" fill="currentColor" opacity=".8">${ym*k/4}</text>`}).join('');
 g+=`<text transform="translate(14 ${PT+CH/2}) rotate(-90)" font-size="13" font-weight="600" text-anchor="middle" fill="currentColor">Jumlah Aktivitas</text><text x="${PL+(W-PL-PR)/2}" y="${H-8}" font-size="13" font-weight="600" text-anchor="middle" fill="currentColor">Tanggal</text>`;
 keys.forEach((k,i)=>{const v=tot[i],h=v/ym*CH;if(v){g+=`<rect x="${X(i)-bw/2}" y="${B-h}" width="${bw}" height="${Math.max(4,h)}" rx="${Math.min(8,bw/2)}" fill="url(#chartBar)" opacity=".9"><title>Total: ${v} aktivitas</title></rect>`;if(N===7)g+=`<text x="${X(i)}" y="${B-h-9}" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">${v}</text>`}
  if(N===7||i%5===0||i===N-1)g+=`<text x="${X(i)}" y="${B+22}" font-size="12" text-anchor="middle" fill="currentColor" opacity=".8">${k.getDate()}/${k.getMonth()+1}</text>`});
 SR.forEach((s,j)=>{g+=`<polyline points="${keys.map((_,i)=>X(i)+','+Y(data[j][i])).join(' ')}" fill="none" stroke="${s[2]}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" ${j===2?'stroke-dasharray="8 5"':''}/>`;
  keys.forEach((_,i)=>{g+=`<circle cx="${X(i)}" cy="${Y(data[j][i])}" r="${N===7?4.5:3}" fill="var(--card)" stroke="${s[2]}" stroke-width="2.5"><title>${s[1]}: ${data[j][i]} aktivitas</title></circle>`})});
 return `<div class="cw"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Tren aktivitas distribusi dokumen" style="width:100%;height:auto;color:var(--tx2);overflow:visible">${g}</svg></div><div class="lgd"><span><i style="background:linear-gradient(var(--cb1),var(--cb2))"></i>Total aktivitas</span>${SR.map(s=>`<span><i class="ln" style="background:${s[2]}"></i>${s[1]}</span>`).join('')}</div>`},

dashboard(){const D=vis(),m=me(),R=S.role,n=D.filter(needs),c=s=>D.filter(d=>d.status===s).length,ev=evts(D).slice(0,5);
 const st=(l,v,i,k,on)=>`<button class="stat" onclick="${on}"><div class="si ${k}">${ic(i)}</div><span>${l}</span><b>${v}</b></button>`;
 const todo=(h,ty)=>`<div class="card"><h3>${ic('alert')}${h}</h3>${n.length?V.cards(n,d=>V.rowBtn(d,ty)):empty(R==='kurir'?'Tidak ada dokumen yang perlu diantar':'Tidak ada dokumen yang menunggu konfirmasi','<span class="hint">'+(R==='kurir'?'Dokumen yang ditugaskan kepada Anda akan ditampilkan di sini.':'Dokumen yang diserahkan kurir akan ditampilkan di sini.')+'</span>','check')}</div>`;
 const txt={admin:' dokumen menunggu tindakan Anda.',kurir:' dokumen perlu diambil atau diantar.',penerima:' dokumen menunggu konfirmasi Anda.'}[R];
 const hb=(R==='admin'?`<button class="btn w" onclick="go('registration');regNew()">${ic('plus')}Daftarkan dokumen</button>`:'')+(R==='penerima'?(n.length?`<button class="btn w" onclick="act('confirm','${n[0].id}')">${ic('check')}Konfirmasi sekarang</button>`:''):(n.length?`<button class="btn ${R==='admin'?'ghost':'w'}" onclick="go('handover')">${ic('handover')}Buka Handover</button>`:''));
 const hero=`<section class="hero"><div><small>Selamat datang,</small><h2>${esc(m.nama)}</h2><p>${n.length?`Ada <b>${n.length}</b>${txt}`:'Tidak ada tindakan tertunda saat ini.'}</p></div><div class="hero-a">${hb}</div></section>`;
 let top,mid;
 if(R==='admin'){const lt=D.filter(late),pr=D.filter(d=>d.stage!=='done').length,mxv=Math.max(1,D.length);
  top=`<div class="stats">${st('Total dokumen terdaftar',D.length,'doc','g',"go(TP())")}${st('Dalam proses',pr,'truck','p',"go(TP())")}${st('Selesai',c('Selesai'),'check','o',"go(TP(),'Selesai')")}${st('Perlu tindak lanjut',lt.length,'alert','w',"go(TP(),'Terlambat')")}</div>`;
  mid=`<div class="grid2 g21"><div class="card"><div class="mh"><h3>Tren registrasi dan serah terima</h3><select class="sel" aria-label="Periode" onchange="S.cp=+this.value;render()"><option value="7" ${S.cp===7?'selected':''}>7 hari terakhir</option><option value="30" ${S.cp===30?'selected':''}>30 hari terakhir</option></select></div>${V.chart()}</div>
  <div class="card dist"><h3>Distribusi dokumen</h3>${Object.keys(stCls).map(s=>`<div class="bar"><div class="bl"><span>${s}</span><b>${c(s)}</b></div><div class="bt"><div class="bf ${stCls[s]}" style="width:${c(s)/mxv*100}%"></div></div></div>`).join('')}<p class="hint">Perlu tindak lanjut: belum selesai &gt;4 jam atau gagal diterima.</p></div></div>
  <div class="card"><h3>${ic('alert')}Perlu tindak lanjut</h3>${lt.length?V.cards(lt):empty('Tidak ada dokumen terlambat','','check')}</div>`}
 if(R==='kurir'){const amb=D.filter(d=>can('kurirok',d)).length,bw=D.filter(d=>d.kurir===m.nama&&['transit','failed'].includes(d.stage)).length,mn=D.filter(d=>d.kurir===m.nama&&d.stage==='delivered').length;
  top=`<div class="stats s3">${st('Total dokumen saya',D.length,'doc','g',"go('tracking')")}${st('Sedang dibawa',bw,'truck','p',"goTab('antar')")}${st('Menunggu konfirmasi penerima',mn,'clock','g',"goTab('kendala')")}</div>`;mid=todo('Daftar tugas',['kurirok','deliver','issue'])}
 if(R==='penerima'){const mk=D.filter(d=>can('confirm',d)).length,pr=D.filter(d=>d.stage!=='delivered'&&d.stage!=='done').length,dn=D.filter(d=>d.stage==='done');
  top=`<div class="stats s3">${st('Menunggu konfirmasi',mk,'clock','w',"go(TP(),'Menunggu Penerimaan')")}${st('Dalam proses',pr,'truck','p',"go(TP())")}${st('Sudah diterima',dn.length,'check','o',"go(TP(),'Selesai')")}</div>`;
  mid=todo('Menunggu konfirmasi Anda',['confirm'])+`<div class="card"><h3>${ic('check')}Riwayat dokumen diterima</h3>${dn.length?dn.map(d=>`<div class="li"><div class="dot">${ic('check')}</div><div style="flex:1"><p><b>${d.id}</b> · ${esc(d.nama)}</p><small>Diterima ${fmt(d.upd)}</small></div><button class="btn o sm" onclick="openDetail('${d.id}')">Lihat detail</button></div>`).join(''):empty('Belum ada dokumen diterima','','doc')}</div>`}
 return hero+top+mid+`<div class="card"><h3>${ic('history')}Aktivitas terbaru</h3>${ev.map(V.actItem).join('')||empty('Belum ada aktivitas','','history')}</div>`},

scanKode(){return ''},
scanModal(){const c=S.scan,x=c.res;let b='';
 if(c.step==='start')b=`<p class="hint c" style="margin-top:6px">Arahkan kamera ke stiker dokumen.</p><div class="qrc">${ic('qr')}</div><button class="btn" style="width:100%;padding:12px" onclick="scanCam()">${ic('camera')}Buka Kamera</button><div class="note" style="margin-top:14px">${ic('info')}<span>Izinkan akses kamera di browser.</span></div><div class="err" id="scerr"></div>${V.scanKode()}`;
 if(c.step==='cam')b=`<div class="cam sc"><video id="cam" playsinline muted></video><div class="frm"><i></i><i></i><i></i><i></i></div><div class="sl"></div><div class="cap" id="capmsg">Arahkan kamera ke QR Code pada stiker dokumen.</div></div><div class="err" id="scerr" style="margin-top:8px"></div>${V.scanKode()}<div class="acts" style="margin-top:12px"><button class="btn o" onclick="closeModal()">Tutup</button></div>`;
 if(c.step==='result')b=`<div class="okc">${ic('check')}</div><h3 class="c" style="font-size:18px;margin:0 0 4px">QR Code Berhasil Dipindai</h3><p class="hint c">${x.meta?'Data ditemukan. Lanjut isi form.':'ID terbaca. Lanjut isi form.'}</p>
  <dl class="kv res"><dt>ID Dokumen</dt><dd><b>${x.id}</b></dd>${x.ext?`<dt>Kode QR</dt><dd>${esc(x.qr)}</dd>`:''}<dt>Nama Dokumen</dt><dd>${x.meta?esc(x.meta.nama):'-'}</dd><dt>Jenis Dokumen</dt><dd>${x.meta?x.meta.tipe:'-'}</dd><dt>Tanggal Registrasi</dt><dd>${new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})}</dd></dl>
  <button class="btn" style="width:100%;padding:12px" onclick="scanUse()">Gunakan Data Ini</button><button class="btn o" style="width:100%;margin-top:8px" onclick="scanCam()">Scan Ulang</button>`;
 return `<div class="ov"><div class="mod sm"><div class="mh"><h2>Pemindai QR Code</h2><button class="x" onclick="closeModal()" aria-label="Tutup">${ic('x')}</button></div>${b}</div></div>`},
regSteps(c){return `<ol class="rs">${[['Pilih Metode'],['Isi Data Dokumen'],['Periksa &amp; Simpan']].map((x,i)=>`<li class="${i+1<c?'dn':i+1===c?'cur':''}"><i>${i+1<c?ic('check'):i+1}</i><span>${x[0]}</span></li>`).join('')}</ol>`},
registration(){if(S.step===2)return V.regReview();const r=S.reg,e=S.errs,id=previewId(r),show=r.metode==='Manual'||(r.metode==='QR'&&r.qr);
 const f=(k,l,h,c,rq)=>`<div class="f ${e[k]?'bad':''} ${c||''}"><label>${l}${rq?' <span class="req">*</span>':''}</label>${h}${e[k]?`<div class="err">${e[k]}</div>`:''}</div>`;
 const inp=(k,ph)=>`<input value="${esc(r[k])}" placeholder="${ph||''}" oninput="regSet('${k}',this.value)">`;
 return `<div class="card">${V.regSteps(show?2:1)}<span class="lb">Metode Registrasi</span><div class="rad meth">
 <label><input type="radio" name="m" ${r.metode==='QR'?'checked':''} onchange="regSet('metode','QR',1)"><span><b>Scan QR Code</b><small>Pindai QR Code pada stiker dokumen.</small></span></label>
 <label><input type="radio" name="m" ${r.metode==='Manual'?'checked':''} onchange="regSet('metode','Manual',1)"><span><b>Buat ID Otomatis</b><small>Sistem membuat ID unik. Data diisi manual.</small></span></label></div>
 ${r.metode==='QR'&&!r.qr?`<div class="note" style="margin-top:14px">${ic('info')}<span style="flex:1">QR belum dipindai.</span><button class="lnk" onclick="scanOpen()">Buka Pemindai</button></div>`:''}
 <div class="${show?'':'lock'}" ${show?'':'inert aria-hidden="true"'}><div class="sect">Data Dokumen${show?'':' <span class="b gray">Terkunci</span>'}</div><div class="pan"><div class="form">
 ${f('id','ID Dokumen',`<input readonly class="gray" value="${show?id:''}" placeholder="Terisi setelah metode dipilih">${r.metode==='QR'?`<button class="lnk" style="margin-top:4px" onclick="scanOpen()">Pindai ulang</button>`:(show?`<div class="hint" style="margin-top:4px">Otomatis. Tempel stiker ${id} di dokumen.</div>`:'')}`,'full')}
 ${f('nama','Nama Dokumen',inp('nama','Contoh: Kontrak Kerja Sama'),'full',1)}
 <div class="full"><span class="lb">Jenis Dokumen <span class="req">*</span></span><div class="rad">${TIPE.map(t=>`<label><input type="radio" name="tp" ${r.tipe===t[0]?'checked':''} onchange="regSet('tipe','${t[0]}')">${t[1]}</label>`).join('')}</div></div>
 ${f('pengirim','Pengirim',inp('pengirim','Nama pengirim (internal atau eksternal)'),'',1)}
 ${f('penerima','Penerima',`<div class="sin"><input value="${esc(r.penerima)}" placeholder="Cari nama penerima..." autocomplete="off" oninput="regSet('penerima',this.value)">${ic('search')}</div><div class="hint" id="phelp" style="margin-top:4px">${V.phelp(r.penerima)}</div>`,'',1)}
 ${f('dept','Departemen Tujuan',`<input id="dpt" value="${esc(r.dept)}" placeholder="Terisi otomatis, dapat diubah" oninput="regSet('dept',this.value)">`,'',1)}
 ${f('catatan','Catatan',`<textarea rows="2" oninput="regSet('catatan',this.value)">${esc(r.catatan)}</textarea>`,'full')}
 </div></div></div>
 ${show?'':'<p class="hint" style="margin-top:10px">Pilih metode di atas, lalu isi data dokumen.</p>'}
 <div class="fbar"><button class="btn o" onclick="regCancel()">Batal</button><button class="btn" ${show?'':'disabled'} onclick="regReview()">Pratinjau Data${ic('arrow')}</button></div></div>`},
regReview(){const r=S.reg,x=resolveId(r);
 return `<div class="card">${V.regSteps(3)}<h3>${ic('check')}Pratinjau Data</h3><div class="idbox"><small>ID Dokumen</small><b>${x.id}</b></div>
 ${isSec(r)?`<div class="note r">${ic('lock')}<span><b>Rahasia</b>: serah terima wajib scan wajah &amp; foto dokumen.</span></div>`:''}
 <dl class="kv"><dt>Metode</dt><dd>${r.metode==='QR'?'Scan QR Code ('+esc(x.qr)+')':'Buat ID Otomatis'}</dd><dt>Nama Dokumen</dt><dd>${esc(r.nama)}</dd><dt>Jenis Dokumen</dt><dd>${conf(r)}</dd><dt>Pengirim</dt><dd>${esc(r.pengirim)}</dd><dt>Penerima</dt><dd>${esc(r.penerima)}</dd><dt>Departemen Tujuan</dt><dd>${esc(r.dept)}</dd><dt>Catatan</dt><dd>${esc(r.catatan)||'-'}</dd></dl>
 <div class="fbar"><button class="btn o" onclick="S.step=1;render()">Ubah Data</button><button class="btn" onclick="regSave()">${ic('check')}Simpan Dokumen</button></div></div>`},

chips(){const D=vis(),K={'':['doc','k0'],'Dokumen Didaftarkan':['registration','kg'],'Menunggu Penerimaan':['clock','kw'],'Dalam Perjalanan':['truck','kp'],'Selesai':['check','ko']};return ['',...Object.keys(stCls)].map(s=>`<button class="chip ${K[s][1]} ${S.f===s?'on':''}" onclick="S.f='${s}';liveList()"><span class="ci">${ic(K[s][0])}</span><span class="lb2">${s||'Semua'}</span><em>${s?D.filter(d=>d.status===s).length:D.length}</em></button>`).join('')},
listHTML(){
 if(S.page==='tracking'){const q=S.q.toLowerCase();return V.cards(vis().filter(d=>(!S.f||(S.f==='Terlambat'?late(d):d.status===S.f))&&(!q||[d.id,d.nama,d.pengirim,d.penerima,d.status].some(v=>v.toLowerCase().includes(q)))))}
 if(S.page==='handover'){const q=S.q.toLowerCase(),t=S.tab,ty={ambil:S.role==='admin'?['pickup','approve']:['kurirok'],antar:['deliver','issue'],kendala:['issue'],pantau:[]}[t];
  return V.cards(vis().filter(d=>TABF[t](d)&&(!q||d.id.toLowerCase().includes(q)||d.nama.toLowerCase().includes(q))),d=>V.rowBtn(d,ty))}
 const E=histData();let day='';
 return E.length?E.map(e=>{const dd=new Date(e.t).toDateString(),h=dd!==day?`<div class="day">${dayLabel(e.t)}</div>`:'';day=dd;
  return h+`<div class="li"><div class="dot">${ic(eic(e.aksi))}</div><div style="flex:1"><p><b>${esc(e.aksi)}</b></p><small>${esc(e.ket)}</small><small><span class="idg">${e.id}</span> · ${esc(e.nama)}</small><small>${esc(e.oleh)} · ${e.peran} · ${hm(e.t)}</small>${e.wajah?`<img class="ev" src="${e.wajah}" alt="Scan wajah">`:''}${e.foto?`<img class="ev" src="${e.foto}" alt="Bukti foto dokumen">`:''}<button class="lnk" onclick="openDetail('${e.id}')">Lihat Detail Dokumen</button></div></div>`}).join(''):empty('Belum ada riwayat','<span class="hint">Tidak ada aktivitas yang sesuai pencarian atau filter.</span>','history')},
search(ph){return `<label class="sbar">${ic('search')}<input placeholder="${ph}" value="${esc(S.q)}" oninput="S.q=this.value;liveList()" aria-label="Cari"></label>`},
tracking(){return V.search('Cari ID, nama dokumen, pengirim, penerima, atau status')+`<div class="chips" id="chips">${V.chips()}</div><div id="list">${V.listHTML()}</div>`},
handover(){const T=TABS[S.role];if(!S.tab||!T.some(t=>t[0]===S.tab))S.tab=T[0][0];
 const hint={ambil:S.role==='admin'?'Catat dokumen diambil kurir, lalu setujui setelah kurir konfirmasi.':'Konfirmasi dokumen dari Admin.',antar:'Serahkan dengan bukti, atau catat alasan jika belum diterima.',kendala:'Catat alasan. Status tetap Menunggu.',pantau:'Pantau sampai penerima konfirmasi.'}[S.tab];
 return `<div class="tabs">${T.map(t=>`<a class="${S.tab===t[0]?'on':''}" onclick="S.tab='${t[0]}';S.q='';render()">${t[1]}<em>${vis().filter(TABF[t[0]]).length}</em></a>`).join('')}</div><div class="how">${ic('info')}<span>${hint}</span></div>${V.search('Cari ID atau nama dokumen')}<div id="list">${V.listHTML()}</div>`},
history(){const o=(v,l,c)=>`<option value="${v}" ${c===v?'selected':''}>${l}</option>`;
 return `${V.search('Cari ID, nama dokumen, jenis aktivitas, atau pengguna')}<div class="form" style="margin-bottom:14px"><div class="f"><label>Periode</label><select onchange="S.hp=this.value;liveList()">${o('','Semua tanggal',S.hp)+o('1','Hari ini',S.hp)+o('7','7 hari terakhir',S.hp)+o('30','30 hari terakhir',S.hp)}</select></div>
 <div class="f"><label>Jenis aktivitas</label><select onchange="S.hj=this.value;liveList()">${o('','Semua aktivitas',S.hj)+o('reg','Registrasi',S.hj)+o('ambil','Pengambilan oleh kurir',S.hj)+o('serah','Penyerahan kepada penerima',S.hj)+o('gagal','Belum berhasil diterima',S.hj)+o('konf','Konfirmasi penerimaan',S.hj)}</select></div></div><div class="xbar"><span class="hint" id="xcount">${histData().length} aktivitas ditampilkan</span><div class="xb"><button class="btn o sm" onclick="exportHist('pdf')">${ic('pdf')}Ekspor PDF</button><button class="btn o sm" onclick="exportHist('xlsx')">${ic('xls')}Ekspor Excel</button></div></div><div class="card" id="list">${V.listHTML()}</div>`},
notifikasi(){const L=myNotifs();return `<div class="acts" style="margin:0 0 14px;justify-content:space-between;align-items:center"><span class="hint">${L.filter(n=>!n.read).length} belum dibaca</span><button class="btn o sm" onclick="readAll()">Tandai Semua Dibaca</button></div>
 ${L.length?L.map(n=>`<div class="nt ${n.read?'':'un'}"><div class="dot">${ic('bell')}</div><div style="flex:1"><p><b>${esc(n.judul)}</b> <span class="b ${n.read?'gray':'prog'}">${n.read?'Dibaca':'Belum Dibaca'}</span></p><p class="hint">${esc(n.teks)}</p><small class="hint">${n.doc?`<span class="id">${n.doc}</span> · `:''}${fmt(n.t)}</small><div class="acts" style="margin-top:8px">${n.doc?`<button class="btn sm" onclick="openNotif('${n.id}','${n.doc}')">Lihat Detail Dokumen</button>`:''}${n.read?'':`<button class="btn o sm" onclick="readNotif('${n.id}')">Tandai Dibaca</button>`}</div></div></div>`).join(''):empty('Belum ada notifikasi','','bell')}`},

detail(d){const last=d.hist[d.hist.length-1],a=['kurirok','approve','deliver','issue','confirm'].filter(t=>can(t,d));
 return `<div class="ov" onclick="if(event.target===this)closeModal()"><div class="mod"><div class="mh"><div><h2>${esc(d.nama)}</h2><div class="dc-h" style="margin-top:6px"><span class="id">${d.id}</span>${badge(d)}${conf(d)}</div></div><button class="x" onclick="closeModal()" aria-label="Tutup">${ic('x')}</button></div>
 ${steps(d,1)}${d.alasan?`<div class="note w">${ic('alert')}<span><b>Belum berhasil diterima:</b> ${esc(d.alasan)}</span></div>`:''}
 <dl class="kv"><dt>Pengirim</dt><dd>${esc(d.pengirim)}</dd><dt>Penerima</dt><dd>${esc(d.penerima)} (${esc(d.deptTujuan)})</dd><dt>Lokasi saat ini</dt><dd>${esc(d.lokasi)}</dd><dt>Jenis dokumen</dt><dd>${esc(d.jenis||'-')}</dd><dt>Kurir</dt><dd>${esc(d.kurir?d.kurir+' (ID '+d.kurirId+')':'Belum ada kurir')}</dd><dt>Metode registrasi</dt><dd>${d.metode==='QR'?'Scan QR Code':'Buat ID Otomatis'}${d.qr&&d.qr!==d.id?' · '+esc(d.qr):''}</dd><dt>Departemen asal</dt><dd>${esc(d.deptAsal)}</dd><dt>Dicatat terakhir oleh</dt><dd>${esc(last.oleh)} (${last.peran}) · ${fmt(last.t)}</dd><dt>Catatan</dt><dd>${esc(d.catatan)||'-'}</dd></dl>
 <h3>Riwayat perpindahan</h3><ul class="tl">${[...d.hist].reverse().map(h=>`<li><b>${esc(h.aksi)}</b><small>${esc(h.ket)}</small><small>${esc(h.oleh)} (${h.peran}) · ${fmt(h.t)}</small>${h.wajah?`<img class="ev" src="${h.wajah}" alt="Verifikasi wajah">`:''}${h.foto?`<img class="ev" src="${h.foto}" alt="Bukti foto dokumen">`:''}</li>`).join('')}</ul>
 <div class="acts">${a.map(t=>`<button class="btn" onclick="act('${t}','${d.id}')">${ACT[t].btn}</button>`).join('')}${canManageRegistration(d)?`<button class="btn o" onclick="editFromDetail('${d.id}')">${ic('edit')}Edit</button><button class="btn o" onclick="regDel('${d.id}')">${ic('trash')}Hapus</button>`:''}<button class="btn o" onclick="closeModal()">Tutup</button></div></div></div>`},
review(title,desc,rows,okLabel,backLabel){return `<div class="ov"><div class="mod"><h2>${title}</h2><p class="hint">${desc}</p><dl class="kv">${rows.map(r=>`<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('')}</dl><div class="acts"><button class="btn o" onclick="_back()">${backLabel}</button><button class="btn" onclick="_ok()">${okLabel}</button></div></div></div>`},
evidence(d,e){const sec=isSec(d);
 const blk=(k,t,note)=>`<div class="ebk ${e.err[k]?'bad':''}"><b>${t}</b><p class="hint">${note}</p>${e.cam===k?`<div class="cam" style="margin-top:8px"><video id="cv" playsinline muted></video></div><div class="acts" style="margin-top:8px"><button class="btn sm" onclick="camShot()">${ic('camera')}Ambil Foto</button><button class="btn o sm" onclick="stopCam();S.ev.cam=null;evModal()">Batal</button></div>`
  :e[k]?`<img class="ev big" src="${e[k]}" alt="${t}"><div class="acts" style="margin-top:8px"><button class="btn o sm" onclick="evClear('${k}')">Ulangi</button></div>`
  :`<div class="acts" style="margin-top:8px"><button class="btn o sm" onclick="camOpen('${k}')">${ic('camera')}Buka Kamera</button>${k==='foto'?`<label class="btn o sm">${ic('upload')}Unggah Foto<input type="file" accept="image/*" hidden onchange="fileGet(this)"></label>`:''}</div>`}${e.err[k]?`<div class="err">${e.err[k]}</div>`:''}</div>`;
 return `<div class="ov"><div class="mod"><div class="mh"><div><h2>Bukti Penyerahan</h2><p class="hint">${d.id} · ${esc(d.nama)} → ${esc(d.penerima)}</p><div style="margin-top:4px">${conf(d)}</div></div><button class="x" onclick="closeModal()" aria-label="Tutup">${ic('x')}</button></div>
 <div class="note ${sec?'r':''}">${ic(sec?'lock':'info')}<span>${sec?'Rahasia: wajib scan wajah &amp; foto dokumen.':'Umum: cukup foto dokumen.'}</span></div>
 ${sec?blk('wajah','1. Scan Wajah Penerima','Pakai kamera depan. Foto wajah otomatis tersimpan sebagai bukti.'):''}
 ${blk('foto',(sec?'2. ':'')+'Foto Dokumen','Ambil foto atau unggah file.')}
 <div class="acts"><button class="btn o" onclick="closeModal()">Batal</button><button class="btn" onclick="evReview()">Pratinjau Data${ic('arrow')}</button></div></div></div>`}
};
