/* DOTS - Registrasi, kirim ke kurir, master Jenis/Kurir, tracking, handover, report, layout sidebar
   HTML (template), CSS, dan JS fitur ini disatukan dalam satu file. */

/* ===== v15: master data, registrasi+tracking, kurir 1x approve, report, UI Toolbox ===== */
document.documentElement.classList.remove('sb-off');
Object.assign(P,{home:'<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',table:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/>',cards:'<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',report:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',mjenis:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.2"/>',mkurir:'<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M18 8v6M15 11h6"/>',notifikasi:P.bell});

/* ---- Data: master Jenis Dokumen & Kurir tersimpan di DB ---- */
DB.key='dots_v5';
DB.accounts.find(a=>a.id==='budi').kid='KR-001';
DB.accounts.push({id:'eko',user:'eko.prabowo',nama:'Eko Prabowo',role:'kurir',status:'TKO',dept:'Logistik',hp:'+62 813-••••••-2290',kid:'KR-002'});
const _seed=DB.seed;
DB.seed=function(){const s=_seed.call(this),JM={'DOTS-0001':'JD-001','DOTS-0002':'JD-003','DOTS-0003':'JD-002','DOTS-0004':'JD-005','DOTS-0005':'JD-004'};
 s.jenis=[{id:'JD-001',nama:'Kontrak'},{id:'JD-002',nama:'Surat Keputusan'},{id:'JD-003',nama:'Laporan Audit'},{id:'JD-004',nama:'Perjanjian'},{id:'JD-005',nama:'Surat Masuk/Keluar'}];
 s.kurirs=[{id:'KR-001',nama:'Budi Santoso',hp:'0812-5550-8815'},{id:'KR-002',nama:'Eko Prabowo',hp:'0813-5550-2290'}];
 s.docs.forEach(d=>{d.hist=d.hist.filter(h=>!/Kurir mengonfirmasi|disetujui Admin/.test(h.aksi));d.hist.forEach(h=>{if(h.aksi==='Dokumen diambil kurir')h.ket='Diserahkan Admin ke '+d.kurir+' (ID KR-001)'});
  d.kurirId=d.kurir?'KR-001':'';d.jenisId=JM[d.id];d.jenis=s.jenis.find(j=>j.id===d.jenisId).nama;d.upd=d.hist[d.hist.length-1].t});
 return s};

/* ---- v24: data dummy (muncul juga di HP / browser baru) ---- */
const _seed24=DB.seed;
DB.seed=function(){const s=_seed24.call(this),H=h=>new Date(Date.now()-h*36e5).toISOString(),KN={'KR-001':'Budi Santoso','KR-002':'Eko Prabowo'},
 JN=id=>s.jenis.find(j=>j.id===id).nama,
 ST={reg:['Dokumen Didaftarkan','Administrasi Korporat'],tokurir:['Menunggu Penerimaan','Diserahkan Admin ke {k} (menunggu konfirmasi kurir)'],kurirok:['Menunggu Penerimaan','Dipegang kurir {k} (menunggu persetujuan Admin)'],transit:['Dalam Perjalanan','Dibawa kurir {k}'],failed:['Menunggu Penerimaan','Dibawa kurir {k} (belum diterima)'],delivered:['Menunggu Penerimaan','Diserahkan ke {p}'],done:['Selesai','Diterima oleh {p}']},
 ORD=['reg','tokurir','kurirok','transit','delivered','done'],
 A={reg:['Dokumen didaftarkan','Admin','Rina Marlina','Registrasi dengan ID otomatis'],tokurir:['Dokumen diambil kurir','Admin','Rina Marlina','Dicatat Admin untuk {k}, menunggu konfirmasi kurir'],kurirok:['Kurir mengonfirmasi pengambilan','Kurir','{k}','Dokumen diterima kurir {k}'],transit:['Pengambilan disetujui Admin','Admin','Rina Marlina','Dokumen mulai diantar oleh {k}'],failed:['Belum berhasil diterima','Kurir','{k}','Penerima tidak di tempat'],delivered:['Diserahkan ke penerima','Kurir','{k}','Foto dokumen tersimpan sebagai bukti'],done:['Penerimaan dikonfirmasi','Penerima','{p}','Dokumen fisik telah diterima penerima']},
 D=[
 ['DOTS-0101','Kontrak Pengadaan Bahan Baku','JD-001','Rahasia','PT Mitra Agro Sejahtera','Dewi Lestari','Keuangan','done',120,'KR-001'],
 ['DOTS-0102','Laporan Audit Internal Q3 2026','JD-003','Rahasia','Divisi Audit Internal','Rudi Hartono','Keuangan','done',96,'KR-002'],
 ['DOTS-0103','SK Mutasi Karyawan Oktober','JD-002','Umum','Biro SDM','Agus Prasetyo','SDM','done',72,'KR-001'],
 ['DOTS-0104','Perjanjian Kerja Sama Logistik','JD-004','Rahasia','PT Nusantara Logistik','Maya Putri','Hukum','done',48,'KR-002'],
 ['DOTS-0105','Surat Undangan Rapat Koordinasi','JD-005','Umum','Sekretariat Direksi','Hendra Wijaya','Operasional','done',30,'KR-001'],
 ['DOTS-0106','Laporan Keuangan Bulanan Oktober','JD-003','Rahasia','Divisi Akuntansi','Dewi Lestari','Keuangan','delivered',3,'KR-001'],
 ['DOTS-0107','Perjanjian Sewa Gudang','JD-004','Umum','PT Gudang Prima','Maya Putri','Hukum','delivered',2.5,'KR-002'],
 ['DOTS-0108','SK Kenaikan Jabatan','JD-002','Rahasia','Biro SDM','Agus Prasetyo','SDM','transit',2,'KR-001'],
 ['DOTS-0109','Kontrak Pemeliharaan Mesin Pabrik','JD-001','Umum','PT Teknik Mandiri','Siti Aminah','Teknik','transit',1.5,'KR-002'],
 ['DOTS-0110','Surat Pemberitahuan Audit Eksternal','JD-005','Umum','Kantor Akuntan Publik','Rudi Hartono','Keuangan','failed',6,'KR-001'],
 ['DOTS-0111','Notulen Rapat Direksi Oktober','JD-005','Rahasia','Sekretariat Direksi','Dewi Lestari','Keuangan','kurirok',1,'KR-002'],
 ['DOTS-0112','Draft Perjanjian Kemitraan Distributor','JD-004','Rahasia','Divisi Pemasaran','Maya Putri','Hukum','tokurir',.7,'KR-001'],
 ['DOTS-0113','Surat Permohonan Izin Operasional','JD-005','Umum','Dinas Perindustrian','Hendra Wijaya','Operasional','reg',.5,''],
 ['DOTS-0114','Laporan Audit Keselamatan Kerja','JD-003','Umum','Divisi K3','Siti Aminah','Teknik','reg',.2,'']];
 s.docs=[];s.notifs=[];
 D.forEach(r=>{const [id,nama,jid,tipe,peng,pen,dept,stage,jam,kid]=r,k=KN[kid]||'',rep=t=>t.replace(/\{k\}/g,k).replace(/\{p\}/g,pen),
  steps=stage==='failed'?['reg','tokurir','kurirok','transit','failed']:ORD.slice(0,ORD.indexOf(stage)+1),
  t0=Date.now()-jam*36e5,t1=Date.now()-Math.min(jam*.3,.4)*36e5,n=steps.length,
  hist=steps.map((a,i)=>({t:new Date(n>1?t0+(t1-t0)*i/(n-1):t0).toISOString(),aksi:A[a][0],oleh:rep(A[a][2]),peran:A[a][1],ket:rep(A[a][3])})),
  d={id,nama,tipe,pengirim:peng,penerima:pen,deptTujuan:dept,deptAsal:'Administrasi Korporat',metode:'Manual',qr:id,status:ST[stage][0],stage,lokasi:rep(ST[stage][1]),kurir:k,kurirId:kid,alasan:stage==='failed'?'Penerima tidak di tempat':'',catatan:'',jenisId:jid,jenis:JN(jid),registeredBy:'rina',dibuat:hist[0].t,upd:hist[n-1].t,hist},
  nm=tipe==='Rahasia'?id:id+' ('+nama+')';
  s.docs.push(d);
  const N=(i,untuk,judul,teks)=>s.notifs.push({id:'n'+id+'-'+s.notifs.length,t:hist[i].t,untuk,judul,teks,doc:id,read:i<n-1});
  N(0,'admin','Dokumen Baru Terdaftar','Dokumen '+id+' terdaftar dan menunggu diserahkan ke kurir.');
  steps.forEach((a,i)=>{if(a==='tokurir')N(i,k,'Dokumen Perlu Dikonfirmasi','Dokumen '+nm+' diserahkan Admin kepada Anda. Mohon konfirmasi.');
   if(a==='kurirok')N(i,'admin','Menunggu Konfirmasi Kembali','Kurir '+k+' sudah menerima '+nm+'. Mohon setujui di Handover.');
   if(a==='transit'){N(i,'kurir','Dokumen Siap Diantar','Dokumen '+nm+' disetujui. Silakan antar ke '+pen+'.');N(i,pen,'Dokumen dalam Perjalanan','Dokumen '+nm+' sedang dalam perjalanan kepada Anda.')}
   if(a==='failed')N(i,'admin','Dokumen Belum Diterima',nm+' belum berhasil diterima: Penerima tidak di tempat');
   if(a==='delivered'){N(i,pen,'Dokumen Diserahkan Kurir','Kurir '+k+' menyerahkan dokumen '+nm+' kepada Anda. Mohon konfirmasi penerimaan.');N(i,'admin','Dokumen Diserahkan ke Penerima','Kurir '+k+' menyerahkan '+nm+' kepada '+pen+'.')}
   if(a==='done'){N(i,'admin','Dokumen Berhasil Diterima',nm+' dikonfirmasi diterima oleh '+pen+'.');N(i,'kurir','Dokumen Berhasil Diterima',nm+' telah dikonfirmasi penerima.')}});
 });
 s.notifs.sort((a,b)=>b.t.localeCompare(a.t));
 return s};
DB.load();

/* ---- State, menu, alur ---- */
Object.assign(S,{v:'table',pg:1,ps:10,jf:'',kf:'',rf:false,redit:null,mf:null,rp:'30',rt:'dok'});
function blankReg(){return {tipe:'Umum',metode:'Manual',qr:'',nama:'',jenisId:'',pt:'Internal',pengirim:'',penerima:'',dept:'',catatan:''}}
S.reg=blankReg();
MENU.admin=['dashboard','registration','tracking','handover','history','report','mjenis','mkurir'];
MENU.penerima=[...MENU.penerima,'handover'];
Object.assign(NAV,{report:'Report',mjenis:'Jenis Dokumen',mkurir:'Kurir'});
Object.assign(SUB,{registration:'Input data dokumen.',report:'Ringkasan dokumen per periode.',mjenis:'Data master jenis dokumen.',mkurir:'Data master kurir (nama dan nomor ID).'});
Object.assign(PT,{mjenis:'Master Jenis Dokumen',mkurir:'Master Kurir',report:'Report Document'});
TABS.admin=[['ambil','Kirim ke Kurir'],['pantau','Pantau Pengantaran']];
TABS.kurir=[['antar','Antar & Serahkan'],['kendala','Catat Kendala']];
TABS.penerima=[['konfirmasi','Konfirmasi Penerimaan']];
TABF.ambil=d=>d.stage==='reg';
TABF.konfirmasi=d=>d.stage==='delivered'&&d.penerima===me().nama;
Object.assign(ACT.pickup,{btn:'Pilih kurir & kirim',t:'Kirim ke Kurir'});
const TP=()=>'tracking';
function vis(){const D=DB.d.docs,m=me();return S.role==='admin'?D:S.role==='kurir'?D.filter(d=>d.kurirId===m.kid):D.filter(d=>d.penerima===m.nama)}
function can(t,d){const m=me(),k=S.role==='kurir'&&d.kurirId===m.kid,F=['transit','failed'];
 return t==='pickup'?S.role==='admin'&&d.stage==='reg':t==='deliver'?k&&F.includes(d.stage):t==='issue'?k&&[...F,'delivered'].includes(d.stage):t==='confirm'?S.role==='penerima'&&d.stage==='delivered'&&d.penerima===m.nama:false}
const _act=act;act=function(t,id){if(t==='pickup'){const d=getDoc(id);return d&&can(t,d)?askKurir(id):toast('Aksi ini tidak diizinkan untuk akun Anda.','err')}_act(t,id)};
const _go=go;go=function(p,f){S.pg=1;S.jf='';S.kf='';S.rf=false;S.redit=null;S.mf=null;S.reg=blankReg();document.documentElement.classList.remove('xopen');_go(p,f)};
function toggleSide(){document.documentElement.classList.toggle(innerWidth<=800?'xopen':'xoff')}
const rel=t=>{const m=(Date.now()-new Date(t))/6e4;return m<60?Math.max(1,Math.round(m))+' menit lalu':m<1440?Math.round(m/60)+' jam lalu':Math.round(m/1440)+' hari lalu'};
const PCT={reg:25,transit:50,failed:50,delivered:75,done:100};

/* ---- Kirim ke kurir: pilih kurir dari master, langsung berjalan (tanpa konfirmasi ulang) ---- */
function toKurir(d,k){d.kurir=k.nama;d.kurirId=k.id;d.stage='transit';d.status='Dalam Perjalanan';d.lokasi='Dibawa kurir '+k.nama;d.alasan='';
 addHist(d,'Dokumen diambil kurir','Diserahkan Admin ke '+k.nama+' (ID '+k.id+')');const nm=isSec(d)?d.id:d.id+' ('+d.nama+')';
 notify(k.nama,'Dokumen Siap Diantar','Dokumen '+nm+' ditugaskan kepada Anda. Antar ke '+d.penerima+'.',d.id);
 notify(d.penerima,'Dokumen dalam Perjalanan','Dokumen '+nm+' sedang dalam perjalanan kepada Anda.',d.id)}
function askKurir(id){const d=getDoc(id),K=DB.d.kurirs;
 openModal(`<div class="ov"><div class="mod sm"><div class="mh"><h2>Kirim ke Kurir</h2><button class="x" onclick="closeModal()" aria-label="Tutup">${ic('x')}</button></div><p class="hint">${d.id} · ${esc(d.nama)} → ${esc(d.penerima)}</p>
 ${K.length?`<div class="f" style="margin-top:12px"><label>Nama Kurir <span class="req">*</span></label><select id="kp" onchange="kInfo()"><option value="">Pilih kurir</option>${K.map(k=>`<option value="${k.id}">${esc(k.nama)} · ${k.id}</option>`).join('')}</select><div class="err" id="kpE"></div></div>
 <div class="note" id="ki">${ic('info')}<span>Dokumen langsung diantar, tanpa konfirmasi ulang.</span></div><div class="acts"><button class="btn o" onclick="closeModal()">Batal</button><button class="btn" onclick="kSend('${id}')">Kirim ke Kurir</button></div>`:empty('Belum ada kurir','<span class="hint">Tambahkan di Master Kurir.</span>','user')}</div></div>`)}
function kInfo(){const k=DB.d.kurirs.find(x=>x.id===document.getElementById('kp').value);document.getElementById('ki').innerHTML=ic('info')+'<span>'+(k?'ID '+k.id+' · '+esc(k.hp)+'. ':'')+'Dokumen langsung diantar, tanpa konfirmasi ulang.</span>'}
function kSend(id){const k=DB.d.kurirs.find(x=>x.id===document.getElementById('kp').value),d=getDoc(id);
 if(!k)return document.getElementById('kpE').textContent='Pilih kurir terlebih dahulu.';if(!d||!can('pickup',d))return;
 toKurir(d,k);DB.save();closeModal();render();toast('Dokumen '+d.id+' dikirim ke '+k.nama+'.')}

/* ---- Registrasi (CRUD). ID dokumen dibuat paling akhir, saat disimpan ---- */
function regNew(){S.rf=true;S.redit=null;S.reg=blankReg();S.errs={};render()}
function regEdit(id){const d=getDoc(id);if(!d||!canManageRegistration(d))return toast('Hanya dokumen yang belum diserahkan ke kurir yang bisa diubah.','err');
 S.rf=true;S.redit=id;S.errs={};S.reg={tipe:d.tipe||'Umum',metode:d.metode,qr:d.qr,nama:d.nama,jenisId:d.jenisId||'',pt:findEmp(d.pengirim)?'Internal':'Eksternal',pengirim:d.pengirim,penerima:d.penerima,dept:d.deptTujuan,catatan:d.catatan||''};render();scrollTo(0,0)}
const deptList=()=>[...new Set([...DB.depts,...DB.accounts.map(a=>a.dept),...DB.emp.map(e=>e.dept)])].sort((a,b)=>a.localeCompare(b,'id'));
function regPt(v){S.reg.pt=v;S.reg.pengirim='';delete S.errs.pengirim;render()}
function empShow(k,q){const l=document.getElementById('cbl-'+k);if(!l)return;q=(q||'').toLowerCase();
 const L=DB.emp.filter(e=>!q||e.nama.toLowerCase().includes(q)||e.dept.toLowerCase().includes(q));
 l.innerHTML=L.length?L.map(e=>`<li data-n="${esc(e.nama)}" onmousedown="empPick('${k}',this.dataset.n)">${esc(e.nama)}<small>${esc(e.dept)}</small></li>`).join(''):'<li class="none">Karyawan tidak ditemukan</li>';l.hidden=false}
function empPick(k,n){const e=findEmp(n);if(!e)return;S.reg[k]=e.nama;delete S.errs[k];
 const i=document.getElementById(k==='pengirim'?'pgr':'pnr');if(i)i.value=e.nama;
 if(k==='penerima'){S.reg.dept=e.dept;delete S.errs.dept;const d=document.getElementById('dpt');if(d)d.value=e.dept}
 const l=document.getElementById('cbl-'+k);if(l)l.hidden=true;
 document.querySelectorAll('.f.bad').forEach(x=>{if(x.querySelector('#'+(k==='pengirim'?'pgr':'pnr')))x.classList.remove('bad')})}
document.addEventListener('mousedown',e=>{if(!e.target.closest('.cb'))document.querySelectorAll('.cbl').forEach(l=>l.hidden=true)});
function regCancel(){stopCam();S.rf=false;S.redit=null;S.reg=blankReg();S.errs={};render()}
function regCheck(){const r=S.reg,e={};
 if(!S.redit&&r.metode==='QR'){const x=resolveId(r);if(x.err)e.id=x.err}
 if(!r.nama.trim())e.nama='Nama dokumen wajib diisi.';if(!r.jenisId)e.jenisId='Pilih jenis dokumen.';if(r.pt==='Internal'){if(!findEmp(r.pengirim))e.pengirim='Pilih pengirim dari daftar karyawan.'}else if(!r.pengirim.trim())e.pengirim='Nama pengirim wajib diisi.';
 const em=findEmp(r.penerima);if(!em)e.penerima='Pilih penerima dari daftar karyawan.';else{r.penerima=em.nama;r.dept=em.dept}
 S.errs=e;if(Object.keys(e).length)return render();
 const j=DB.d.jenis.find(x=>x.id===r.jenisId);
 askReview(S.redit?'Periksa Perubahan':'Periksa Data Dokumen','Dokumen akan berstatus Dokumen Didaftarkan dan menunggu dikirim melalui Handover.',[['Nama',esc(r.nama)],['Jenis',esc(j.nama)],['Kerahasiaan',esc(r.tipe||'Umum')],['Pengirim',esc(r.pengirim)],['Penerima',esc(r.penerima)+' ('+esc(r.dept)+')'],['Catatan',esc(r.catatan)||'-']],regSave,'Simpan')}
function regSave(){const r=S.reg,j=DB.d.jenis.find(x=>x.id===r.jenisId),
 b={nama:r.nama.trim(),jenisId:j.id,jenis:j.nama,tipe:r.tipe||'Umum',pengirim:r.pengirim.trim(),penerima:r.penerima,deptTujuan:r.dept,catatan:r.catatan.trim()};
 if(S.redit){const d=getDoc(S.redit);Object.assign(d,b);addHist(d,'Data dokumen diubah','Data diperbarui oleh Admin');DB.save();closeModal();regCancel();return toast('Data '+d.id+' diperbarui.')}
 const x=resolveId(r);if(x.err){closeModal();S.errs={id:x.err};return render()}
 const t=now(),d={id:x.id,...b,registeredBy:me().id,deptAsal:'Administrasi Korporat',metode:r.metode,qr:x.qr,status:'Dokumen Didaftarkan',stage:'reg',lokasi:'Administrasi Korporat',kurir:'',kurirId:'',alasan:'',dibuat:t,upd:t,
  hist:[{t,aksi:'Dokumen didaftarkan',oleh:me().nama,peran:'Admin',ket:'Registrasi '+(r.metode==='QR'?'dengan QR Code':'dengan ID otomatis')}]};
 DB.d.docs.unshift(d);S.recent.unshift(d.id);notify(d.penerima,'Dokumen Baru Terdaftar','Dokumen '+d.id+' telah didaftarkan dan menunggu proses Handover.',d.id);
 DB.save();closeModal();regCancel();toast('Dokumen '+d.id+' berhasil didaftarkan.')}
function regDel(id){const d=getDoc(id);if(!d||!canManageRegistration(d))return toast('Hanya dokumen yang belum diserahkan ke kurir yang bisa dihapus.','err');
 askReview('Hapus Dokumen','Dokumen dan notifikasi terkait akan dihapus dari simulasi.',[['ID','<b class="id">'+d.id+'</b>'],['Dokumen',esc(d.nama)],['Penerima',esc(d.penerima)]],()=>{DB.d.docs=DB.d.docs.filter(x=>x.id!==id);DB.d.notifs=DB.d.notifs.filter(n=>n.doc!==id);S.recent=S.recent.filter(x=>x!==id);DB.save();closeModal();render();toast('Dokumen '+id+' dihapus.')},'Ya, hapus')}

/* ---- Master data (CRUD) ---- */
const MC={mjenis:{k:'jenis',t:'Jenis Dokumen',pre:'JD-',u:d=>d.jenisId,cols:[['id','ID Jenis'],['nama','Nama Jenis Dokumen']]},
 mkurir:{k:'kurirs',t:'Kurir',pre:'KR-',u:d=>d.kurirId,cols:[['id','Nomor ID'],['nama','Nama Kurir'],['hp','No. HP']]}};
const nextM=p=>p+String(Math.max(0,...(p==='JD-'?DB.d.jenis:DB.d.kurirs).map(x=>+x.id.replace(/\D/g,'')||0))+1).padStart(3,'0');
const used=(c,id)=>DB.d.docs.filter(d=>c.u(d)===id).length;
V.master=function(p){const c=MC[p],L=DB.d[c.k],m=S.mf,e=S.errs||{};
 const form=m?`<div class="card"><div class="mh"><h3>${ic(p)}${m.edit?'Ubah':'Tambah'} ${c.t}</h3><button class="x" onclick="S.mf=null;render()" aria-label="Tutup">${ic('x')}</button></div><div class="form">${c.cols.map(([k,l])=>{const v=m.v[k]??'',h=k==='kerahasiaan'?`<select id="m_${k}">${['Umum','Rahasia'].map(o=>`<option ${v===o?'selected':''}>${o}</option>`).join('')}</select>`:`<input id="m_${k}" value="${esc(v)}" ${k==='id'&&m.edit?'readonly class="gray"':''}>`;
  return `<div class="f ${e[k]?'bad':''}"><label>${l} <span class="req">*</span></label>${h}${e[k]?`<div class="err">${e[k]}</div>`:''}</div>`}).join('')}</div><div class="fbar"><button class="btn o" onclick="S.mf=null;render()">Batal</button><button class="btn" onclick="mCheck('${p}')">Simpan${ic('arrow')}</button></div></div>`:'';
 return form+`<div class="tw"><table class="tb tbm"><thead><tr><th>No</th>${c.cols.map(x=>`<th>${x[1]}</th>`).join('')}<th>Dipakai</th><th>Aksi</th></tr></thead><tbody>${L.map((x,i)=>`<tr style="cursor:default"><td data-l="No">${i+1}</td>${c.cols.map(([k,l])=>`<td data-l="${l}"><div class="cv">${k==='id'?`<span class="id">${esc(x[k])}</span>`:k==='kerahasiaan'?`<span class="b ${x[k]==='Rahasia'?'red':'gray'}">${x[k]}</span>`:esc(x[k])}</div></td>`).join('')}<td data-l="Dipakai"><div class="cv">${used(c,x.id)} dokumen</div></td><td data-l="Aksi"><div class="cv"><div class="ra"><button class="ia" title="Ubah" onclick="mEdit('${p}','${x.id}')">${ic('edit')}</button><button class="ia r" title="Hapus" onclick="mDel('${p}','${x.id}')">${ic('trash')}</button></div></div></td></tr>`).join('')}</tbody></table></div>${L.length?'':empty('Belum ada data')}
 <p class="hint" style="margin-top:12px">${p==='mjenis'?'Kerahasiaan dokumen (Umum/Rahasia) dipilih pada form registrasi.':'Akun kurir terhubung lewat Nomor ID. Kurir hanya melihat dokumen yang ditugaskan dengan ID-nya.'}</p>`};
V.mjenis=()=>V.master('mjenis');V.mkurir=()=>V.master('mkurir');
function mNew(p){S.errs={};S.mf={edit:null,v:{id:nextM(MC[p].pre)}};render()}
function mEdit(p,id){S.errs={};S.mf={edit:id,v:{...DB.d[MC[p].k].find(x=>x.id===id)}};render()}
function mCheck(p){const c=MC[p],m=S.mf,v={},e={};c.cols.forEach(([k])=>v[k]=document.getElementById('m_'+k).value.trim());
 if(m.edit)v.id=m.edit;else{v.id=v.id.toUpperCase();if(!/^[A-Z0-9-]{3,12}$/.test(v.id))e.id='3-12 karakter: huruf, angka, minus.';else if(DB.d[c.k].some(x=>x.id===v.id))e.id='ID sudah dipakai.'}
 if(!v.nama)e.nama='Nama wajib diisi.';if('hp' in v&&!v.hp)e.hp='No. HP wajib diisi.';S.errs=e;m.v=v;if(Object.keys(e).length)return render();
 askReview((m.edit?'Ubah ':'Tambah ')+c.t,'Periksa data sebelum disimpan.',c.cols.map(([k,l])=>[l,esc(v[k])]),()=>{const L=DB.d[c.k];
  if(m.edit){const o=L.find(x=>x.id===m.edit);Object.assign(o,v);DB.d.docs.forEach(d=>{if(p==='mkurir'&&d.kurirId===o.id)d.kurir=o.nama;if(p==='mjenis'&&d.jenisId===o.id)d.jenis=o.nama})}else L.push(v);
  DB.save();S.mf=null;closeModal();render();toast(c.t+' disimpan.')},'Simpan')}
function mDel(p,id){const c=MC[p],n=used(c,id);if(n)return toast('Masih dipakai '+n+' dokumen, tidak bisa dihapus.','err');
 askReview('Hapus '+c.t,'Data dihapus permanen.',[['ID',esc(id)]],()=>{DB.d[c.k]=DB.d[c.k].filter(x=>x.id!==id);DB.save();closeModal();render();toast('Data dihapus.')},'Ya, hapus')}

/* ---- Daftar dokumen: tabel / list / kartu + filter + paging ---- */
V.prog=d=>{const p=PCT[d.stage]||0;return `<div class="pc"><span>↗ Progress</span><b>${p}%</b></div><div class="pb2"><i class="${p===100?'d':''}" style="width:${p}%"></i></div>`};
V.tbar=function(){const o=(v,l,c)=>`<option value="${v}" ${c===v?'selected':''}>${l}</option>`,adm=S.role==='admin';
 return `<div class="tbr"><label class="sbar tsb">${ic('search')}<input placeholder="Cari dokumen..." value="${esc(S.q)}" oninput="S.q=this.value;S.pg=1;liveList()" aria-label="Cari"></label><div class="flt">
 <select aria-label="Status" onchange="S.f=this.value;S.pg=1;liveList()">${o('','Semua Status',S.f)+['Dokumen Didaftarkan','Menunggu Penerimaan','Dalam Perjalanan','Selesai','Terlambat'].map(s=>o(s,s,S.f)).join('')}</select>
 <select aria-label="Jenis" onchange="S.jf=this.value;S.pg=1;liveList()">${o('','Semua Jenis',S.jf)+DB.d.jenis.map(j=>o(j.id,j.nama,S.jf)).join('')}</select>
 ${adm?`<select aria-label="Kurir" onchange="S.kf=this.value;S.pg=1;liveList()">${o('','Semua Kurir',S.kf)+DB.d.kurirs.map(k=>o(k.id,k.nama,S.kf)).join('')}</select>`:''}</div>
 <div class="vt">${[['table','Table'],['list','List'],['card','Cards']].map(v=>`<button class="${S.v===v[0]?'on':''}" title="${v[1]}" aria-label="${v[1]}" onclick="S.v='${v[0]}';render()">${ic(v[0]==='table'?'table':v[0]==='list'?'list':'cards')}</button>`).join('')}</div></div>`};
V.pager=function(n,lb){const ps=S.ps,pc=Math.max(1,Math.ceil(n/ps)),b=(l,p,x)=>`<button class="pgb" ${x?'disabled':''} onclick="S.pg=${p};liveList()">${l}</button>`;
 return `<div class="pgr"><span class="hint">${n} ${lb||'dokumen'}</span><span>Rows per page <select class="sel" onchange="S.ps=+this.value;S.pg=1;liveList()">${[5,10,20,50].map(x=>`<option ${x===ps?'selected':''}>${x}</option>`).join('')}</select></span><span>Page ${S.pg} of ${pc}</span><span>${b('«',1,S.pg<2)}${b('‹',S.pg-1,S.pg<2)}${b('›',S.pg+1,S.pg>=pc)}${b('»',pc,S.pg>=pc)}</span></div>`};
function registrationActions(d){return canManageRegistration(d)?`<button class="btn o sm" onclick="event.stopPropagation();regEdit('${d.id}')">${ic('edit')}Edit</button><button class="btn o sm" onclick="event.stopPropagation();regDel('${d.id}')">${ic('trash')}Hapus</button>`:''}
V.docs=function(D,o){o=o||{};const n=D.length;if(!n)return empty('Tidak ada dokumen','<span class="hint">Coba ubah kata kunci atau filter.</span>');
 const ps=S.ps,pc=Math.ceil(n/ps);S.pg=Math.min(Math.max(1,S.pg),pc);const L=D.slice((S.pg-1)*ps,S.pg*ps),
 act=d=>`<div class="ra">${o.btns?o.btns(d):''}${o.crud?registrationActions(d):''}<button class="ia" title="Detail" onclick="event.stopPropagation();openDetail('${d.id}')">${ic('eye')}</button></div>`;let h;
 if(S.v==='card')h=V.cards(L,o.crud?registrationActions:o.btns);
 else if(S.v==='list')h=L.map(d=>`<div class="lr" onclick="openDetail('${d.id}')"><div style="flex:1;min-width:200px"><p><span class="id">${d.id}</span> <b>${esc(d.nama)}</b></p><small class="hint">${esc(d.jenis||'-')} · ${esc(d.pengirim)} → ${esc(d.penerima)} · ${esc(d.lokasi)}</small></div>${badge(d)}${act(d)}</div>`).join('');
 else h=`<div class="tw"><table class="tb tbm"><thead><tr><th>No</th><th>ID</th><th>Nama Dokumen</th><th>Jenis</th><th>Penerima</th><th>Kurir</th><th>Status</th><th>Update</th><th>Progress</th><th>Aksi</th></tr></thead><tbody>${L.map((d,i)=>`<tr onclick="openDetail('${d.id}')"><td data-l="No"><div class="cv">${(S.pg-1)*ps+i+1}</div></td><td data-l="ID"><div class="cv"><span class="id">${d.id}</span></div></td><td data-l="Dokumen"><div class="cv"><b>${esc(d.nama)}</b><br><small class="hint">${esc(d.pengirim)}</small></div></td><td data-l="Jenis"><div class="cv">${esc(d.jenis||'-')}<br>${conf(d)}</div></td><td data-l="Penerima"><div class="cv">${esc(d.penerima)}<br><small class="hint">${esc(d.deptTujuan)}</small></div></td><td data-l="Kurir"><div class="cv">${d.kurir?esc(d.kurir)+'<br><small class="hint">'+d.kurirId+'</small>':'<span class="hint">Belum ada</span>'}</div></td><td data-l="Status"><div class="cv">${badge(d)}</div></td><td data-l="Update"><div class="cv"><span class="b ok">${rel(d.upd)}</span></div></td><td data-l="Progress"><div class="cv">${V.prog(d)}</div></td><td data-l="Aksi"><div class="cv">${act(d)}</div></td></tr>`).join('')}</tbody></table></div>`;
 return h+V.pager(n)};
V.docList=function(){const q=S.q.toLowerCase();let D=vis();if(S.page==='handover')D=D.filter(TABF[S.tab]);
 D=D.filter(d=>(!S.f||(S.f==='Terlambat'?late(d):d.status===S.f))&&(!S.jf||d.jenisId===S.jf)&&(!S.kf||d.kurirId===S.kf)&&(!q||[d.id,d.nama,d.pengirim,d.penerima,d.jenis,d.kurir,d.status].some(v=>String(v||'').toLowerCase().includes(q))));
 const ty={ambil:['pickup'],antar:['deliver','issue'],kendala:['issue'],pantau:[],konfirmasi:['confirm']}[S.tab];
 return V.docs(D,{btns:S.page==='handover'?d=>V.rowBtn(d,ty):null,crud:S.page==='registration'})};
const _lh=V.listHTML;V.listHTML=function(){return S.page==='registration'?V.regList():['tracking','handover'].includes(S.page)?V.docList():_lh.call(V)};
V.search=ph=>`<label class="sbar">${ic('search')}<input placeholder="${ph}" value="${esc(S.q)}" oninput="S.q=this.value;S.pg=1;liveList()" aria-label="Cari"></label>`;
V.tracking=()=>V.tbar()+`<div id="list">${V.docList()}</div>`;
S.recent=S.recent||DB.d.docs.filter(d=>d.stage==='reg'&&d.status==='Dokumen Didaftarkan').map(d=>d.id);
function canManageRegistration(d){return S.role==='admin'&&d.stage==='reg'}
V.pie=function(){const N=S.cp,k0=new Date();k0.setHours(0,0,0,0);k0.setDate(k0.getDate()-(N-1));
 const SR=[[/didaftarkan/,'Registrasi','var(--c1)'],[/Diserahkan ke penerima/,'Penyerahan','var(--c2)'],[/dikonfirmasi/,'Konfirmasi Penerimaan','var(--c3)']],ev=evts(vis()).filter(e=>new Date(e.t)>=k0),
 c=SR.map(s=>ev.filter(e=>s[0].test(e.aksi)).length),tot=c.reduce((a,b)=>a+b,0),C=2*Math.PI*54;let off=0;
 const arcs=tot?SR.map((s,i)=>{const l=c[i]/tot*C,el=c[i]?`<circle r="54" cx="80" cy="80" fill="none" stroke="${s[2]}" stroke-width="22" stroke-dasharray="${l} ${C-l}" stroke-dashoffset="${-off}" transform="rotate(-90 80 80)"><title>${s[1]}: ${c[i]} aktivitas</title></circle>`:'';off+=l;return el}).join(''):'<circle r="54" cx="80" cy="80" fill="none" stroke="currentColor" opacity=".12" stroke-width="22"/>';
 return `<div class="dn"><svg viewBox="0 0 160 160" role="img" aria-label="Komposisi aktivitas distribusi dokumen">${arcs}<text x="80" y="80" text-anchor="middle" font-size="28" font-weight="700" fill="var(--tx)">${tot}</text><text x="80" y="98" text-anchor="middle" font-size="10" fill="var(--tx2)">aktivitas</text></svg><ul class="dnl">${SR.map((s,i)=>`<li><i style="background:${s[2]}"></i><span>${s[1]}</span><b>${c[i]}</b><small>${tot?Math.round(c[i]/tot*100):0}%</small></li>`).join('')}</ul></div>`};
V.donut=function(items,unit){const tot=items.reduce((a,x)=>a+x[1],0),C=2*Math.PI*54;let off=0;
 const arcs=tot?items.map(x=>{const l=x[1]/tot*C,el=x[1]?`<circle r="54" cx="80" cy="80" fill="none" stroke="${x[2]}" stroke-width="22" stroke-dasharray="${l} ${C-l}" stroke-dashoffset="${-off}" transform="rotate(-90 80 80)"><title>${esc(x[0])}: ${x[1]}</title></circle>`:'';off+=l;return el}).join(''):'<circle r="54" cx="80" cy="80" fill="none" stroke="currentColor" opacity=".12" stroke-width="22"/>';
 return `<div class="dn"><svg viewBox="0 0 160 160" role="img" aria-label="Distribusi ${unit}">${arcs}<text x="80" y="80" text-anchor="middle" font-size="28" font-weight="700" fill="var(--tx)">${tot}</text><text x="80" y="98" text-anchor="middle" font-size="10" fill="var(--tx2)">${unit}</text></svg><ul class="dnl">${items.map(x=>`<li><i style="background:${x[2]}"></i><span>${esc(x[0])}</span><b>${x[1]}</b><small>${tot?Math.round(x[1]/tot*100):0}%</small></li>`).join('')}</ul></div>`};
V.regList=function(){const D=S.recent.map(getDoc).filter(d=>d&&d.stage==='reg'&&d.status==='Dokumen Didaftarkan');if(!D.length)return empty('Belum ada dokumen yang baru didaftarkan','<span class="hint">Pratinjau hanya menampilkan dokumen berstatus Dokumen Didaftarkan. Dokumen yang sudah diproses di Handover tidak lagi ditampilkan di sini.</span>','doc');return V.docs(D,{crud:true})};
V.registration=()=>(S.rf?V.regForm():'')+`<div class="tbr" style="align-items:flex-end"><div><h3 style="margin:0 0 2px;display:flex;align-items:center;gap:8px">${ic('doc')}Pratinjau Hasil Registrasi</h3></div>${V.vtog()}</div><div id="list">${V.regList()}</div>`;
V.handover=function(){const T=TABS[S.role];if(!S.tab||!T.some(t=>t[0]===S.tab))S.tab=T[0][0];
 const hint={ambil:'Pilih kurir dari master kurir. Dokumen langsung diantar, tanpa konfirmasi ulang.',antar:'Serahkan dengan bukti, atau catat alasan jika belum diterima.',kendala:'Catat alasan. Status tetap Menunggu.',pantau:'Pantau sampai penerima konfirmasi.',konfirmasi:'Konfirmasi hanya tersedia setelah kurir mencatat dokumen telah diserahkan kepada Anda.'}[S.tab];
 return `<div class="tabs">${T.map(t=>`<a class="${S.tab===t[0]?'on':''}" onclick="S.tab='${t[0]}';S.q='';S.pg=1;render()">${t[1]}<em>${vis().filter(TABF[t[0]]).length}</em></a>`).join('')}</div><div class="how">${ic('info')}<span>${hint}</span></div>${V.tbar()}<div id="list">${V.docList()}</div>`};
V.regForm=function(){const r=S.reg,e=S.errs,ed=S.redit,sj=DB.d.jenis.find(x=>x.id===r.jenisId);
 const f=(k,l,h,c,rq)=>`<div class="f ${e[k]?'bad':''} ${c||''}"><label>${l}${rq?' <span class="req">*</span>':''}</label>${h}${e[k]?`<div class="err">${e[k]}</div>`:''}</div>`,
 inp=(k,ph)=>`<input value="${esc(r[k])}" placeholder="${ph}" oninput="regSet('${k}',this.value)">`;
 return `<div class="card"><div class="mh"><h3>${ic('registration')}${ed?'Ubah Dokumen '+ed:'Registrasi Dokumen Baru'}</h3><button class="x" onclick="regCancel()" aria-label="Tutup">${ic('x')}</button></div><div class="form">
 ${ed?'':`<div class="full"><span class="lb">Metode ID</span><div class="rad meth"><label><input type="radio" name="m" ${r.metode==='Manual'?'checked':''} onchange="regSet('metode','Manual',1)"><span><b>ID Otomatis</b><small>ID dibuat sistem saat disimpan.</small></span></label><label><input type="radio" name="m" ${r.metode==='QR'?'checked':''} onchange="regSet('metode','QR',1)"><span><b>Scan QR Code</b><small>Pindai stiker pada dokumen.</small></span></label></div>
 ${r.metode==='QR'?`<div class="note ${e.id?'r':''}" style="margin-top:10px">${ic('qr')}<span style="flex:1">${r.qr?'Kode terbaca: <b>'+esc(r.qr)+'</b>':(e.id||'QR belum dipindai.')}</span><button class="lnk" onclick="scanOpen()">${r.qr?'Pindai ulang':'Buka Pemindai'}</button></div>`:''}</div>`}
 ${f('nama','Nama Dokumen',inp('nama','Contoh: Kontrak Kerja Sama'),'full',1)}
${f('jenisId','Jenis Dokumen',`<select onchange="regSet('jenisId',this.value,1)"><option value="">Pilih jenis dokumen</option>${DB.d.jenis.map(j=>`<option value="${j.id}" ${r.jenisId===j.id?'selected':''}>${esc(j.nama)} (${j.id})</option>`).join('')}</select>`,'',1)}
 ${f('tipe','Kerahasiaan Dokumen',`<div class="docopt" role="radiogroup"><label class="umum"><span class="oi">${ic('globe')}</span><span class="ot"><b>Umum</b><small>Boleh dilihat semua pihak yang terlibat dalam pengiriman.</small></span><input type="radio" name="tp" ${r.tipe!=='Rahasia'?'checked':''} onchange="regSet('tipe','Umum',1)"></label><label class="rahasia"><span class="oi">${ic('lock')}</span><span class="ot"><b>Rahasia</b><small>Isi terbatas, hanya diserahkan langsung ke penerima.</small></span><input type="radio" name="tp" ${r.tipe==='Rahasia'?'checked':''} onchange="regSet('tipe','Rahasia',1)"></label></div>`,'full',1)}
 ${f('pengirim','Nama Pengirim',`<div class="pgseg" role="radiogroup"><label><input type="radio" name="pt" ${r.pt!=='Eksternal'?'checked':''} onchange="regPt('Internal')">Internal</label><label><input type="radio" name="pt" ${r.pt==='Eksternal'?'checked':''} onchange="regPt('Eksternal')">Eksternal</label></div>${r.pt==='Eksternal'?inp('pengirim','Ketik nama pengirim / instansi'):`<div class="cb"><input id="pgr" value="${esc(r.pengirim)}" placeholder="Cari nama karyawan" autocomplete="off" onfocus="empShow('pengirim',this.value)" oninput="S.reg.pengirim='';empShow('pengirim',this.value)">${ic('search')}<ul id="cbl-pengirim" class="cbl" hidden></ul></div>`}`,'pg',1)}
 ${f('penerima','Nama Penerima',`<div class="cb"><input id="pnr" value="${esc(r.penerima)}" placeholder="Cari nama karyawan" autocomplete="off" onfocus="empShow('penerima',this.value)" oninput="S.reg.penerima='';S.reg.dept='';const d=document.getElementById('dpt');if(d)d.value='';empShow('penerima',this.value)">${ic('search')}<ul id="cbl-penerima" class="cbl" hidden></ul></div>`,'',1)}
 ${f('dept','Departemen Tujuan',`<input id="dpt" class="auto" readonly tabindex="-1" value="${esc(r.dept)}" placeholder="Terisi otomatis sesuai penerima"><div class="hint2">Mengikuti departemen karyawan penerima.</div>`,'full',1)}
 ${f('catatan','Catatan',`<textarea rows="2" oninput="regSet('catatan',this.value)">${esc(r.catatan)}</textarea>`,'full')}
 </div><div class="fbar"><button class="btn o" onclick="regCancel()">Batal</button><button class="btn" onclick="regCheck()">Simpan${ic('arrow')}</button></div></div>`};

/* ---- Report (gaya eBIOS / Toolbox) ---- */
V.report=function(){const R=+S.rp,D=vis().filter(d=>!R||Date.now()-new Date(d.dibuat)<=R*864e5),J=DB.d.jenis,K=DB.d.kurirs,n=f=>D.filter(f).length,
 mc=(l,v,i,k)=>`<div class="mc"><div><span>${l}</span><b>${v}</b></div><div class="si ${k}" style="margin:0">${ic(i)}</div></div>`,
 pal=['#F43F5E','#F59E0B','#10B981','#8B5CF6','#EC4899'],jc=J.map((j,i)=>[j.nama,n(d=>d.jenisId===j.id),pal[i%5]]),mx=Math.max(1,...jc.map(x=>x[1])),
 cs=[['Dokumen Didaftarkan','#6B7280'],['Menunggu Penerimaan','#F59E0B'],['Dalam Perjalanan','#047857'],['Selesai','#10B981']].map(s=>[s[0],n(d=>d.status===s[0]),s[1]]),tot=D.length||1;let off=0;
 const don=cs.map(s=>{const l=s[1]/tot*314.16,c=`<circle r="50" cx="70" cy="70" fill="none" stroke="${s[2]}" stroke-width="18" stroke-dasharray="${l} ${314.16-l}" stroke-dashoffset="${-off}" transform="rotate(-90 70 70)"/>`;off+=l;return c}).join('');
 const th=a=>`<thead><tr>${a.map(x=>`<th>${x}</th>`).join('')}</tr></thead>`,tr=a=>`<tr style="cursor:default">${a.map(x=>`<td>${x}</td>`).join('')}</tr>`;let tb;
 if(S.rt==='kurir')tb=th(['No','Nomor ID','Kurir','Total','Diantar','Selesai','Progress'])+`<tbody>${K.map((k,i)=>{const t=n(d=>d.kurirId===k.id),s=n(d=>d.kurirId===k.id&&d.stage==='done'),p=t?Math.round(s/t*100):0;return tr([i+1,`<span class="id">${k.id}</span>`,esc(k.nama),t,n(d=>d.kurirId===k.id&&['transit','failed','delivered'].includes(d.stage)),s,`<div class="pc"><span>↗ Selesai</span><b>${p}%</b></div><div class="pb2"><i style="width:${p}%"></i></div>`])}).join('')}</tbody>`;
 else if(S.rt==='jenis')tb=th(['No','ID','Jenis','Total','Selesai'])+`<tbody>${J.map((j,i)=>tr([i+1,`<span class="id">${j.id}</span>`,esc(j.nama),n(d=>d.jenisId===j.id),n(d=>d.jenisId===j.id&&d.stage==='done')])).join('')}</tbody>`;
 else tb=th(['No','ID','Nama Dokumen','Jenis','Kurir','Status','Progress'])+`<tbody>${D.map((d,i)=>tr([i+1,`<span class="id">${d.id}</span>`,esc(d.nama),esc(d.jenis||'-'),esc(d.kurir||'-'),badge(d),V.prog(d)])).join('')}</tbody>`;
 return `<div class="rp"><div class="card"><h3>Overview Dokumen</h3><div class="mini">${mc('Total',D.length,'doc','g')+mc('Belum dikirim',n(d=>d.stage==='reg'),'clock','w')+mc('Diantar',n(d=>['transit','failed','delivered'].includes(d.stage)),'truck','p')+mc('Selesai',n(d=>d.stage==='done'),'check','o')}</div></div>
 <div class="card"><h3>Overview Jenis Dokumen</h3><div class="jbs">${jc.map(x=>`<div class="jb"><div class="jh"><span><i style="background:${x[2]}"></i>${esc(x[0])}</span><b>${x[1]}</b></div><div class="jt"><i style="width:${x[1]/mx*100}%;background:${x[2]}"></i></div></div>`).join('')}</div></div>
 <div class="card"><h3>Overview Status</h3>${V.donut(cs.map(s=>[s[0],s[1],s[2]]),'dokumen')}</div></div>
 <div class="sgw"><div><b>Rincian Report</b><div class="hint">Data sesuai periode yang dipilih</div></div><div class="sg">${[['dok','Dokumen','doc'],['kurir','Kurir','mkurir'],['jenis','Jenis','mjenis']].map(t=>`<button class="${S.rt===t[0]?'on':''}" onclick="S.rt='${t[0]}';render()">${ic(t[2])}${t[1]}</button>`).join('')}</div></div><div class="tw"><table class="tb">${tb}</table></div>${D.length||S.rt!=='dok'?'':empty('Tidak ada dokumen pada periode ini')}`};

/* ---- Shell: sidebar hijau + panel putih ---- */
V.shell=function(){const m=me(),un=myNotifs().filter(n=>!n.read).length,dark=document.documentElement.dataset.theme==='dark';
 if(!MENU[S.role].includes(S.page)&&S.page!=='notifikasi')S.page='dashboard';
 const side=[['Generals',['dashboard']],['Workspace',['registration','tracking','handover','history','report']],['Master Data',['mjenis','mkurir']]].map(g=>{const it=g[1].filter(k=>MENU[S.role].includes(k));
  return it.length?`<div class="xg">${g[0]}</div>`+it.map(k=>`<a class="${S.page===k?'on':''}" title="${NAV[k]}" onclick="go('${k}')">${ic(k)}<span>${NAV[k]}</span></a>`).join(''):''}).join('');
 const o=(v,l)=>`<option value="${v}" ${S.rp===v?'selected':''}>${l}</option>`,
 act={dashboard:V.roleSel(),registration:`<button class="btn" onclick="regNew()">${ic('plus')}Tambah Dokumen</button>`,mjenis:`<button class="btn" onclick="mNew('mjenis')">${ic('plus')}Tambah Jenis</button>`,mkurir:`<button class="btn" onclick="mNew('mkurir')">${ic('plus')}Tambah Kurir</button>`,
 report:`<label class="rsel"><span>Periode</span><select onchange="S.rp=this.value;render()">${o('7','7 hari')+o('30','30 hari')+o('90','90 hari')+o('0','Semua')}</select></label>`}[S.page]||'';
 return `<div class="xw"><aside class="xs"><div class="xb"><div class="logo">D</div><div><b>DOTS</b><small>Document Tracking System</small></div></div>${side}</aside><div class="xo" onclick="toggleSide()"></div>
 <section class="xm"><header class="xt"><div class="lft"><button class="sbi" title="Menu" aria-label="Menu" onclick="toggleSide()">${ic('panelC')}</button><nav class="bc">${ic('home')}<span>›</span><b>${PT[S.page]||NAV[S.page]}</b></nav></div>
 <div class="tools"><button class="btn o sm" onclick="askReset()">${ic('refresh')}<span class="tx">Reset Simulation</span></button><button class="ib" data-tip="Notifikasi" aria-label="Notifikasi" onclick="go('notifikasi')">${ic('bell')}${un?`<span class="n">${un}</span>`:''}</button>
 <button class="ib" data-tip="${dark?'Mode Terang':'Mode Gelap'}" aria-label="Ganti Tema" onclick="toggleTheme()">${ic(dark?'sun':'moon')}</button>
 <div class="pw"><button class="pf" aria-haspopup="true" aria-label="Profil" onclick="toggleProf(event)"><span class="pa">${esc(m.nama[0])}</span><span class="pt"><b>${esc(m.nama)}</b><small>${roleLabel()}</small></span></button>
 <div class="pop"><span class="b ${m.status==='TKO'?'prog':'gray'}">${m.status}</span><small>${m.status==='TKO'?'Tenaga Kerja Organik':'Tenaga Kerja Non-Organik'}</small><b>${esc(m.nama)}</b><small>${roleLabel()} · ${esc(m.dept)}</small><button class="btn o sm" onclick="logout()">${ic('out')}Logout</button></div></div></div></header>
 <div class="xc"><div class="xh"><div class="hic">${ic(S.page)}</div><div><h1>${PT[S.page]||NAV[S.page]}</h1><p class="sub">${SUB[S.page]}</p></div><div class="xa">${act}</div></div>${V[S.page]()}</div></section></div>`};
/* ===== v16: timeline rapi, history tabel ringkas, dashboard baru, notifikasi, responsif ===== */
function tickClk(){const e=document.getElementById('clk');if(!e)return;const d=new Date();e.textContent=d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit',second:'2-digit'}).replace(/\./g,':');document.getElementById('cdt').textContent=d.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}
setInterval(tickClk,1000);const _r=render;render=function(){_r();tickClk()};
S.nf='all';
const AV=n=>`<span class="av">${esc((n||'?').trim()[0])}</span>`;
const AC={reg:'prog',ambil:'warn',serah:'gray',gagal:'red',konf:'ok',lain:'gray'};
V.dashboard=function(){const D=vis(),m=me(),R=S.role,n=D.filter(needs),hr=new Date().getHours(),sal=hr<11?'pagi':hr<15?'siang':hr<18?'sore':'malam',by=f=>D.filter(f).length,ev=evts(D).slice(0,15),
 kp=(l,v,i,k,on)=>`<button class="kp ${k}" onclick="${on}"><div><span>${l}</span><b>${v}</b></div><i>${ic(i)}</i></button>`,
 txt={admin:' dokumen menunggu dikirim ke kurir.',kurir:' dokumen perlu Anda antar.',penerima:' dokumen menunggu konfirmasi Anda.'}[R],
 cta=R==='admin'?`<button class="btn" onclick="go('registration');regNew()">${ic('plus')}Daftarkan dokumen</button>`:R==='penerima'?(n.length?`<button class="btn" onclick="act('confirm','${n[0].id}')">${ic('check')}Konfirmasi</button>`:''):(n.length?`<button class="btn" onclick="go('handover')">${ic('handover')}Buka Handover</button>`:''),
 greet=`<div class="gr"><div class="card g1"><div class="gic">${ic(hr<18?'sun':'moon')}</div><div style="flex:1;min-width:160px"><h2>Selamat ${sal}, ${esc(m.nama.split(' ')[0])}</h2><p class="hint">${n.length?`Ada <b>${n.length}</b>${txt}`:'Tidak ada tindakan tertunda saat ini.'}</p></div>${cta}</div><div class="card g2"><div class="gic w">${ic('clock')}</div><div><b id="clk" class="clk"></b><small class="hint" id="cdt" style="display:block"></small></div></div></div>`,
 todo=(h,ty)=>`<div class="card"><h3>${ic('alert')}${h}</h3>${n.length?V.cards(n,d=>V.rowBtn(d,ty)):empty(R==='kurir'?'Tidak ada dokumen yang perlu diantar':'Tidak ada dokumen yang menunggu konfirmasi','<span class="hint">'+(R==='kurir'?'Dokumen yang ditugaskan kepada Anda akan ditampilkan di sini.':'Dokumen yang diserahkan kurir akan ditampilkan di sini.')+'</span>','check')}</div>`,
 act=`<div class="card actc"><h3>${ic('history')}Aktivitas terbaru</h3><div class="alist">${ev.map(V.actItem).join('')||empty('Belum ada aktivitas','','history')}</div><button class="lnk" onclick="go('history')">Lihat semua riwayat</button></div>`;let kps,L,Rt,FW='';
 if(R==='admin'){const lt=D.filter(late),T=D.length||1,
  fl=[['Terdaftar',by(d=>d.stage==='reg'),'#F59E0B'],['Dibawa kurir',by(d=>['transit','failed'].includes(d.stage)),'#047857'],['Menunggu konfirmasi',by(d=>d.stage==='delivered'),'#6EE7B7'],['Selesai',by(d=>d.stage==='done'),'#10B981']];
  kps=kp('Total dokumen',D.length,'doc','g',"go(TP())")+kp('Dalam proses',D.length-by(d=>d.stage==='done'),'truck','b',"go(TP())")+kp('Selesai',by(d=>d.stage==='done'),'check','o',"go(TP(),'Selesai')")+kp('Perlu tindak lanjut',lt.length,'alert','w',"go(TP(),'Terlambat')");
  FW=`<div class="dg2"><div class="card"><div class="mh"><div><h3 style="margin-bottom:2px">${ic('report')}Tren Aktivitas Distribusi Dokumen</h3><small class="hint">Jumlah aktivitas registrasi, penyerahan, dan konfirmasi penerimaan dokumen berdasarkan tanggal.</small></div><select class="sel" aria-label="Periode" onchange="S.cp=+this.value;render()"><option value="7" ${S.cp===7?'selected':''}>7 hari terakhir</option><option value="30" ${S.cp===30?'selected':''}>30 hari terakhir</option></select></div>${V.chart()}</div><div class="card"><div class="mh"><div><h3 style="margin-bottom:2px">${ic('report')}Komposisi Aktivitas</h3><small class="hint">Proporsi tiap jenis aktivitas pada periode yang dipilih.</small></div></div>${V.pie()}</div></div>`;L=act;
  Rt=`<div class="card"><h3>${ic('doc')}Alur Dokumen</h3><div class="seg">${fl.map(f=>`<i style="flex:${f[1]||.001};background:${f[2]}"></i>`).join('')}</div><div class="fb">${fl.map(f=>`<div class="fbx" style="--c:${f[2]}"><small><i></i>${f[0]}</small><b>${f[1]}</b><span>${Math.round(f[1]/T*100)}% dari total</span></div>`).join('')}</div></div>
  <div class="card"><h3>${ic('alert')}Indikator Penting</h3>${V.ind(D)}</div><div class="card"><h3>${ic('alert')}Perlu tindak lanjut</h3>${lt.length?V.cards(lt.slice(0,3))+(lt.length>3?`<button class="lnk" onclick="go(TP(),'Terlambat')">Lihat semua (${lt.length})</button>`:''):empty('Tidak ada dokumen terlambat','','check')}</div>`}
 else if(R==='kurir'){kps=kp('Total dokumen saya',D.length,'doc','g',"go('tracking')")+kp('Perlu diantar',by(d=>['transit','failed'].includes(d.stage)),'truck','b',"goTab('antar')")+kp('Menunggu konfirmasi',by(d=>d.stage==='delivered'),'clock','w',"go('tracking','Menunggu Penerimaan')");L=todo('Daftar tugas',['deliver','issue']);Rt=act}
 else{const dn=D.filter(d=>d.stage==='done');kps=kp('Menunggu konfirmasi',by(d=>can('confirm',d)),'clock','w',"go('handover')")+kp('Dalam proses',by(d=>!['delivered','done'].includes(d.stage)),'truck','b',"go('tracking')")+kp('Sudah diterima',dn.length,'check','o',"go('tracking','Selesai')");L=todo('Menunggu konfirmasi Anda',['confirm']);Rt=act}
 return greet+`<div class="kps ${R==='admin'?'k4':''}">${kps}</div>${FW}<div class="dg"><div class="dcol">${L}</div><div class="dcol">${Rt}</div></div>`};
/* history: tabel ringkas */
V.history=function(){const o=(v,l,c)=>`<option value="${v}" ${c===v?'selected':''}>${l}</option>`;
 return `<div class="tbr"><label class="sbar tsb">${ic('search')}<input placeholder="Cari ID, dokumen, aktivitas, pengguna..." value="${esc(S.q)}" oninput="S.q=this.value;S.pg=1;liveList()" aria-label="Cari"></label><div class="flt">
 <select aria-label="Periode" onchange="S.hp=this.value;S.pg=1;liveList()">${o('','Semua tanggal',S.hp)+o('1','Hari ini',S.hp)+o('7','7 hari terakhir',S.hp)+o('30','30 hari terakhir',S.hp)}</select>
 <select aria-label="Jenis aktivitas" onchange="S.hj=this.value;S.pg=1;liveList()">${o('','Semua aktivitas',S.hj)+Object.keys(HJ_L).map(k=>o(k,HJ_L[k],S.hj)).join('')}</select></div>
 <div class="exb"><button class="btn o sm" onclick="exportHist('pdf')">${ic('pdf')}PDF</button><button class="btn o sm" onclick="exportHist('xlsx')">${ic('xls')}Excel</button></div></div><div id="list">${V.histList()}</div>`};
V.histList=function(){const E=histData(),n=E.length;if(!n)return empty('Belum ada riwayat','<span class="hint">Tidak ada aktivitas yang sesuai pencarian atau filter.</span>','history');
 const ps=S.ps,pc=Math.ceil(n/ps);S.pg=Math.min(Math.max(1,S.pg),pc);const L=E.slice((S.pg-1)*ps,S.pg*ps),sd=t=>new Date(t).toLocaleDateString('id-ID',{day:'2-digit',month:'short'});
 return `<div class="tw"><table class="tb tbm"><thead><tr><th>Tanggal</th><th>Aktivitas</th><th>Dokumen</th><th>Oleh</th><th>Bukti</th></tr></thead><tbody>${L.map(e=>`<tr onclick="openDetail('${e.id}')"><td data-l="Tanggal"><b>${fdl(e.t)}</b><br><small class="hint">${hms(e.t)}</small></td><td data-l="Aktivitas"><span class="b ${AC[jn(e.aksi)]}">${ic(eic(e.aksi))}${esc(e.aksi)}</span><br><small class="hint">${esc(e.ket)}</small></td><td data-l="Dokumen"><span class="id">${e.id}</span><br><small>${esc(e.nama)}</small></td><td data-l="Oleh">${esc(e.oleh)}<br><small class="hint">${e.peran}</small></td><td data-l="Bukti">${[e.wajah,e.foto].filter(Boolean).map(s=>`<img class="th" src="${s}" alt="Bukti">`).join('')||'<span class="hint">-</span>'}</td></tr>`).join('')}</tbody></table></div>${V.pager(n,'aktivitas')}`};
V.listHTML=function(){return S.page==='registration'?V.regList():['tracking','handover'].includes(S.page)?V.docList():S.page==='history'?V.histList():_lh.call(V)};
/* notifikasi: ringkas */
V.notifikasi=function(){const L=myNotifs(),un=L.filter(x=>!x.read),I=x=>/diterima|selesai/i.test(x.judul)?'check':/perjalanan|kurir|antar/i.test(x.judul)?'truck':'doc',
 row=x=>{const d=x.doc?getDoc(x.doc):null;return `<div class="nr ${x.read?'':'un'}" onclick="${x.doc?`openNotif('${x.id}','${x.doc}')`:`readNotif('${x.id}')`}"><div class="ni">${ic(I(x))}</div><div class="nb"><div class="nh"><b>${esc(x.judul)}</b><small>${rel(x.t)}</small></div>${x.doc?`<div class="ndoc"><span class="id">${esc(x.doc)}</span>${d?`<span class="ntitle">${esc(d.nama)}</span>`:''}</div>`:''}</div>${x.read?'':'<i class="ud"></i>'}</div>`},
 grp=(t,a)=>a.length?`<div class="ng">${t}</div>`+a.map(row).join(''):'',rd=L.filter(x=>x.read);
 return `<div class="tbr"><div class="tabs" style="margin:0"><a class="${S.nf==='all'?'on':''}" onclick="S.nf='all';render()">Semua<em>${L.length}</em></a><a class="${S.nf==='un'?'on':''}" onclick="S.nf='un';render()">Belum dibaca<em>${un.length}</em></a></div>${un.length?`<button class="btn o sm" style="margin-left:auto" onclick="readAll()">${ic('check')}Tandai semua dibaca</button>`:''}</div>
 <div class="card nl">${(S.nf==='un'?un:L).length?grp(S.nf==='un'?'':'Baru',un)+(S.nf==='un'?'':grp('Sebelumnya',rd)):empty(S.nf==='un'?'Tidak ada notifikasi yang belum dibaca':'Belum ada notifikasi','','bell')}</div>`};
