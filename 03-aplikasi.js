/* DOTS - State, hak akses (RBAC simulasi), login/OTP, kamera, registrasi awal, aksi handover, notifikasi
   HTML (template), CSS, dan JS fitur ini disatukan dalam satu file. */

/* App: state, login, RBAC simulasi, validasi, kamera, aksi, notifikasi. (Otorisasi produksi wajib di backend.) */
const S={acct:null,role:'',page:'dashboard',q:'',f:'',tab:'',step:1,errs:{},reg:blankReg(),auth:freshAuth(),hp:'',hj:'',cp:7,ev:{}};
const MENU={admin:['dashboard','registration','tracking','handover','history'],kurir:['dashboard','tracking','handover','history'],penerima:['dashboard','tracking','history']};
const TABS={admin:[['ambil','Penyerahan Dokumen'],['pantau','Konfirmasi Penerimaan']],kurir:[['ambil','Ambil Dokumen'],['antar','Antar & Serahkan'],['kendala','Catat Kendala']]};
const TABF={ambil:d=>S.role==='admin'?['reg','tokurir','kurirok'].includes(d.stage):['tokurir','kurirok'].includes(d.stage),antar:d=>['transit','failed'].includes(d.stage),kendala:d=>['transit','failed','delivered'].includes(d.stage),pantau:d=>['transit','delivered','failed'].includes(d.stage)};
const ACT={pickup:{btn:'Catat diambil kurir',t:'Catat Pengambilan oleh Kurir',d:'Kurir akan diminta konfirmasi.'},
 kurirok:{btn:'Konfirmasi diterima',t:'Konfirmasi Dokumen Diterima',d:'Admin akan menyetujui kembali.'},
 approve:{btn:'Konfirmasi kembali',t:'Konfirmasi Kembali',d:'Dokumen mulai diantar.'},
 deliver:{btn:'Catat diserahkan ke penerima',t:'Catat Penyerahan ke Penerima',d:''},
 issue:{btn:'Catat belum diterima',t:'Catat Dokumen Belum Diterima',d:''},
 confirm:{btn:'Konfirmasi dokumen diterima',t:'Konfirmasi Penerimaan',d:'Pastikan dokumen sudah di tangan Anda. Status jadi Selesai.'}};
function blankReg(){return {metode:'',qr:'',nama:'',tipe:'Umum',pengirim:'',penerima:'',dept:'',catatan:''}}
const me=()=>S.acct,roleLabel=()=>({admin:'Admin',kurir:'Kurir',penerima:'Penerima'}[S.role]);
const getDoc=id=>DB.d.docs.find(d=>d.id===id),now=()=>new Date().toISOString(),findEmp=v=>DB.emp.find(e=>e.nama.toLowerCase()===String(v).trim().toLowerCase());
const late=d=>d.stage!=='done'&&(d.stage==='failed'||Date.now()-new Date(d.dibuat)>4*36e5);
const myNotifs=()=>DB.d.notifs.filter(n=>n.untuk===S.acct.nama||n.untuk===S.role);
/* Hak akses data: Admin semua; Kurir hanya dokumen yang ditugaskan kepadanya; Penerima hanya miliknya */
function vis(){const D=DB.d.docs,m=me();if(S.role==='admin')return D;if(S.role==='kurir')return D.filter(d=>d.kurir===m.nama);return D.filter(d=>d.penerima===m.nama)}
function can(t,d){const m=me();
 if(t==='pickup')return S.role==='admin'&&d.stage==='reg';
 if(t==='kurirok')return S.role==='kurir'&&d.stage==='tokurir'&&d.kurir===m.nama;
 if(t==='approve')return S.role==='admin'&&d.stage==='kurirok';
 if(t==='deliver')return S.role==='kurir'&&['transit','failed'].includes(d.stage)&&d.kurir===m.nama;
 if(t==='issue')return S.role==='kurir'&&['transit','failed','delivered'].includes(d.stage)&&d.kurir===m.nama;
 if(t==='confirm')return S.role==='penerima'&&d.stage==='delivered'&&d.penerima===m.nama;return false}
const needs=d=>S.role==='admin'?['reg','kurirok'].includes(d.stage):S.role==='kurir'?(can('kurirok',d)||can('deliver',d)):can('confirm',d);
const evts=D=>D.flatMap(d=>d.hist.map(h=>({...h,id:d.id,nama:d.nama}))).sort((a,b)=>b.t.localeCompare(a.t));

/* Tema, render, navigasi */
function setTheme(t){document.documentElement.dataset.theme=t;try{localStorage.setItem('dots_theme',t)}catch(e){}}
function toggleTheme(){setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');render()}
function render(){document.getElementById('app').innerHTML=S.acct?V.shell():V.login()}
function liveList(){const e=document.getElementById('list'),c=document.getElementById('chips'),x=document.getElementById('xcount');if(e)e.innerHTML=V.listHTML();if(c)c.innerHTML=V.chips();if(x)x.textContent=histData().length+' aktivitas ditampilkan'}
function go(p,f){stopCam();S.page=p;S.q='';S.f=f||'';S.hp='';S.hj='';S.tab='';S.step=1;S.errs={};render();window.scrollTo(0,0)}
function goTab(t){go('handover');S.tab=t;render()}
function toast(m,t){const e=document.createElement('div');e.className='t '+(t||'');e.innerHTML=ic(t==='err'?'alert':'check')+'<span>'+esc(m)+'</span>';document.getElementById('toasts').appendChild(e);setTimeout(()=>e.remove(),3500)}
function closeModal(){stopCam();document.getElementById('modal').innerHTML=''}
function openModal(h){document.getElementById('modal').innerHTML=h}
function openDetail(id){const d=getDoc(id);if(d&&vis().includes(d))openModal(V.detail(d));else toast('Dokumen tidak tersedia untuk akun Anda.','err')}
function editFromDetail(id){closeModal();S.page='registration';regEdit(id)}
let _ok=()=>{},_back=()=>closeModal();
function askReview(title,desc,rows,okFn,okLabel,backFn){_ok=okFn;_back=backFn||closeModal;openModal(V.review(title,desc,rows,okLabel||'Konfirmasi & simpan','Periksa kembali'))}

/* Login Kujang ID (simulasi): peran + tipe akun (TKO/TKNO) -> username & password -> OTP WhatsApp -> KUJANG ID */
function freshAuth(){return {step:1,role:'admin',tipe:'TKO',metode:'Identik / PI Smart',user:'',pass:'',id:'',err:'',fail:0,lock:0,cd:0,exp:0}}
let _cdT=null;const stopCd=()=>{clearInterval(_cdT);_cdT=null};
function loginTipe(v){S.auth.tipe=v;S.auth.err='';render()}
function fillDemo(u){S.auth.user=u;S.auth.pass=DB.demoPass;S.auth.err='';render()}
function signIn(){const a=S.auth,RN={admin:'Admin',kurir:'Kurir',penerima:'Penerima'};
 if(Date.now()<a.lock){a.err='Akun terkunci sementara. Coba lagi dalam '+Math.ceil((a.lock-Date.now())/1000)+' detik.';return render()}
 if(!a.user.trim()){a.err='Username wajib diisi.';return render()}
 if(!a.pass){a.err='Password wajib diisi.';return render()}
 const c=DB.accounts.find(x=>x.user===a.user.trim().toLowerCase()&&a.pass===DB.demoPass);
 if(!c){a.fail++;if(a.fail>=3){a.fail=0;a.lock=Date.now()+3e4;a.pass='';a.err='Akun terkunci setelah 3× gagal login. Hubungi IT Support ext. 1234 (simulasi: tunggu 30 detik).'}else a.err='Username atau password salah. Percobaan '+a.fail+' dari 3.';return render()}
 if(c.status!==a.tipe){a.err='Akun ini terdaftar sebagai '+c.status+'. Pilih tipe akun yang sesuai.';return render()}
 a.fail=0;a.err='';a.id=c.id;a.pass='';a.step=2;a.exp=Date.now()+3e5;render();startCd();otpFocus()}
function startCd(){stopCd();S.auth.cd=60;_cdT=setInterval(()=>{S.auth.cd--;const e=document.getElementById('cd');if(e)e.textContent=mmss(S.auth.cd);if(S.auth.cd<=0){stopCd();const w=document.getElementById('rsw');if(w)w.innerHTML=V.rs()}},1000)}
function otpFocus(i){setTimeout(()=>{const e=document.getElementById('o'+(i||0));if(e)e.focus()},50)}
const otpCode=()=>[0,1,2,3,4,5].map(i=>(document.getElementById('o'+i)||{}).value||'').join('');
function otpIn(el,i){el.value=el.value.replace(/\D/g,'').slice(-1);if(el.value&&i<5)document.getElementById('o'+(i+1)).focus();if(i===5&&otpCode().length===6)verifyOtp()}
function otpKey(e,i){if(e.key==='Backspace'&&!e.target.value&&i>0)document.getElementById('o'+(i-1)).focus();if(e.key==='Enter')verifyOtp()}
function otpPaste(e){e.preventDefault();const t=(e.clipboardData.getData('text')||'').replace(/\D/g,'').slice(0,6);t.split('').forEach((ch,i)=>document.getElementById('o'+i).value=ch);otpFocus(Math.min(t.length,5))}
function otpBack(){stopCd();S.auth.step=1;S.auth.err='';render()}
function otpResend(){const a=S.auth;a.exp=Date.now()+3e5;a.err='';render();startCd();otpFocus();toast('Kode baru dikirim ke WhatsApp (simulasi: 123456).')}
function verifyOtp(){const a=S.auth,v=otpCode();
 if(v.length<6){a.err='Masukkan 6 digit kode OTP.';render();return otpFocus()}
 if(Date.now()>a.exp){a.err='Kode OTP sudah kedaluwarsa. Kirim ulang kode.';render();return otpFocus()}
 if(v!=='123456'){a.fail++;if(a.fail>=3){stopCd();a.fail=0;a.step=1;a.lock=Date.now()+3e4;a.err='Terkunci setelah 3× gagal verifikasi. Hubungi IT Support ext. 1234 (simulasi: tunggu 30 detik).'}else a.err='Kode OTP salah. Percobaan '+a.fail+' dari 3.';render();return otpFocus()}
 stopCd();a.err='';a.step=3;render();
 setTimeout(()=>{S.acct=DB.accounts.find(x=>x.id===a.id);S.role=S.acct.role;DB.setSess(a.id);S.page='dashboard';S.auth=freshAuth();render();toast('Selamat datang, '+S.acct.nama+'.')},1200)}
function switchRole(id){stopCam();closeModal();S.acct=DB.accounts.find(a=>a.id===id);S.role=S.acct.role;DB.setSess(id);go('dashboard')}
function logout(){S.recent=[];stopCam();stopCd();closeModal();DB.setSess(null);S.acct=null;S.role='';S.q='';S.f='';S.auth=freshAuth();render()}

/* Notifikasi */
function notify(untuk,judul,teks,doc){DB.d.notifs.unshift({id:'n'+Date.now()+Math.floor(Math.random()*1e4),t:now(),untuk,judul,teks,doc,read:false})}
function readNotif(id){const n=DB.d.notifs.find(x=>x.id===id);if(n){n.read=true;DB.save();render()}}
function readAll(){myNotifs().forEach(n=>n.read=true);DB.save();render()}
function openNotif(id,doc){const n=DB.d.notifs.find(x=>x.id===id);if(n){n.read=true;DB.save();render()}openDetail(doc)}
function addHist(d,aksi,ket,ex){const t=now();d.hist.push({t,aksi,oleh:me().nama,peran:roleLabel(),ket,...(ex||{})});d.upd=t}

/* ID: kode stiker DOTS-NNNN dipakai sebagai ID; kode eksternal disimpan terpisah (qr) dan DOTS membuat ID sendiri. */
function nextId(){const n=DB.d.docs.map(d=>/^DOTS-(\d{4})$/.exec(d.id)).filter(Boolean).map(m=>+m[1]);return 'DOTS-'+String(Math.max(0,...n)+1).padStart(4,'0')}
function resolveId(r){if(r.metode!=='QR')return {id:nextId(),qr:''};const q=r.qr.trim().toUpperCase();
 if(!q)return {err:'Pindai atau ketik kode QR pada stiker.'};
 if(!/^[A-Z0-9][A-Z0-9-]{3,29}$/.test(q))return {err:'Kode QR hanya boleh huruf, angka, dan tanda minus (minimal 4 karakter).'};
 if(DB.d.docs.some(d=>d.id===q||d.qr===q))return {err:'Kode QR '+q+' sudah dipakai dokumen lain.'};
 return {id:/^DOTS-\d{4}$/.test(q)?q:nextId(),qr:q}}

/* Kamera */
let _stream=null,_scanT=null;
function stopCam(){clearInterval(_scanT);_scanT=null;if(_stream){_stream.getTracks().forEach(t=>t.stop());_stream=null}}
function camErr(e){return {NotAllowedError:'Izin kamera ditolak. Aktifkan izin kamera pada browser, lalu coba lagi.',NotFoundError:'Kamera tidak ditemukan pada perangkat ini.',NotReadableError:'Kamera sedang dipakai aplikasi lain.',NoApi:'Browser tidak mendukung kamera (butuh HTTPS atau localhost).'}[e&&e.name]||'Kamera tidak dapat dibuka.'}
function scanOpen(){stopCam();S.scan={step:'start',res:null};openModal(V.scanModal())}
async function scanCam(){stopCam();S.scan={step:'cam',res:null};openModal(V.scanModal());const v=document.getElementById('cam'),er=document.getElementById('scerr');
 try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw {name:'NoApi'};
  _stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});v.srcObject=_stream;await v.play();
  if('BarcodeDetector' in window){const det=new BarcodeDetector({formats:['qr_code']});_scanT=setInterval(async()=>{try{const r=await det.detect(v);if(r.length)scanGot(r[0].rawValue)}catch(e){}},400)}
  else{document.getElementById('capmsg').textContent='Browser ini belum bisa membaca QR otomatis. Coba browser lain (Chrome/Edge).'}}
 catch(e){stopCam();er.textContent=camErr(e)}}
function scanGot(code){const c=String(code).trim().toUpperCase(),x=resolveId({metode:'QR',qr:c}),er=document.getElementById('scerr');
 if(x.err){if(er)er.textContent=x.err;return}
 stopCam();S.scan={step:'result',res:{id:x.id,qr:c,ext:c!==x.id,meta:DB.stiker[c]||null}};openModal(V.scanModal())}
function scanKode(){const i=document.getElementById('qrin');if(!i||!i.value.trim()){const er=document.getElementById('scerr');if(er)er.textContent='Ketik kode pada stiker.';return}scanGot(i.value)}
function scanUse(){const r=S.scan.res;S.reg.qr=r.qr;if(r.meta){S.reg.nama=r.meta.nama;S.reg.tipe=r.meta.tipe}S.errs={};closeModal();render();toast('Data QR Code digunakan.')}
const previewId=r=>r.metode==='QR'?(r.qr?(/^DOTS-\d{4}$/.test(r.qr)?r.qr:nextId()):''):nextId();
function regCancel(){stopCam();S.reg=blankReg();S.errs={};S.step=1;render()}

/* Registrasi */
function regSet(k,v,re){if(k==='metode'){stopCam();S.errs={};if(v==='Manual')S.reg.qr=''}S.reg[k]=v;
 if(re)render();if(k==='metode'&&v==='QR'&&!S.reg.qr)scanOpen()}
function regReview(){const r=S.reg,e={};
 if(r.metode==='QR'&&!r.qr)e.id='Pindai QR Code terlebih dahulu.';
 if(!r.nama.trim())e.nama='Nama dokumen wajib diisi.';
 if(r.pt==='Internal'){if(!findEmp(r.pengirim))e.pengirim='Pilih pengirim dari daftar karyawan.'}else if(!r.pengirim.trim())e.pengirim='Nama pengirim wajib diisi.';
 const em=findEmp(r.penerima);if(!r.penerima.trim())e.penerima='Penerima wajib diisi.';else if(!em)e.penerima='Nama penerima tidak ditemukan di data karyawan. Periksa penulisan nama.';else{r.penerima=em.nama;if(!r.dept)r.dept=em.dept}
 if(!r.dept)e.dept='Departemen tujuan wajib diisi.';const x=resolveId(r);if(x.err&&r.metode==='QR')e.id=x.err;S.errs=e;S.step=Object.keys(e).length?1:2;render()}
function regSave(){const r=S.reg,x=resolveId(r);if(x.err){S.step=1;S.errs={id:x.err};render();return toast(x.err,'err')}
 const t=now(),d={id:x.id,nama:r.nama.trim(),tipe:r.tipe,pengirim:r.pengirim.trim(),penerima:r.penerima,deptTujuan:r.dept,deptAsal:'Administrasi Korporat',metode:r.metode,qr:x.qr,status:'Menunggu Penerimaan',stage:'reg',lokasi:'Administrasi Korporat',kurir:'',alasan:'',catatan:r.catatan.trim(),dibuat:t,upd:t,hist:[{t,aksi:'Dokumen didaftarkan',oleh:me().nama,peran:'Admin',ket:'Registrasi '+(r.metode==='QR'?'dengan QR Code':'manual')}]};
 DB.d.docs.unshift(d);const nm=isSec(d)?'(dokumen '+d.tipe+')':'('+d.nama+')';
 notify(d.penerima,'Dokumen Baru untuk Anda','Dokumen '+d.id+' '+nm+' ditujukan kepada Anda dan sedang diproses.',d.id);

 notify('admin','Dokumen Baru Terdaftar','Dokumen '+d.id+' terdaftar dan menunggu diserahkan ke kurir.',d.id);
 DB.save();S.reg=blankReg();S.step=1;S.errs={};S.page='tracking';S.q='';S.f='';render();toast('Dokumen '+d.id+' berhasil didaftarkan.');openDetail(d.id)}

/* Aksi handover */
function act(t,id){const d=getDoc(id);if(!d||!can(t,d))return toast('Aksi ini tidak diizinkan untuk akun Anda.','err');
 if(t==='issue')return askIssue(id);if(t==='deliver')return askEvidence(id);
 askReview(ACT[t].t,ACT[t].d,[['ID Dokumen','<b class="id">'+d.id+'</b>'],['Dokumen',esc(d.nama)],['Pengirim',esc(d.pengirim)],['Penerima',esc(d.penerima)+' ('+esc(d.deptTujuan)+')'],['Kurir','<b>'+esc(d.kurir||DB.accounts.find(a=>a.role==='kurir').nama)+'</b>'],['Dicatat oleh',esc(me().nama)+' ('+roleLabel()+')']],()=>apply(t,id),'Konfirmasi',()=>openDetail(id))}
function askIssue(id,v){v=v||{a:'',c:''};const d=getDoc(id);
 openModal(`<div class="ov"><div class="mod"><h2>Catat Dokumen Belum Diterima</h2><p class="hint">${d.id} · ${esc(d.nama)}. Status tetap Menunggu.</p>
 <div class="f" style="margin-top:12px"><label>Alasan</label><select id="ia"><option value="">Pilih alasan</option>${['Penerima tidak di tempat','Penerima belum bisa menerima','Verifikasi penerima tidak dapat dilakukan','Unit tujuan tidak ditemukan','Lainnya'].map(x=>`<option ${v.a===x?'selected':''}>${x}</option>`).join('')}</select><div class="err" id="iaE"></div></div>
 <div class="f" style="margin-top:10px"><label>Catatan</label><textarea id="ic" rows="2">${esc(v.c)}</textarea></div>
 <div class="acts"><button class="btn o" onclick="openDetail('${id}')">Batal</button><button class="btn" onclick="issueReview('${id}')">Tinjau data</button></div></div></div>`)}
function issueReview(id){const a=document.getElementById('ia').value,c=document.getElementById('ic').value.trim();
 if(!a)return document.getElementById('iaE').textContent='Pilih alasan terlebih dahulu.';
 if(a==='Lainnya'&&!c)return document.getElementById('iaE').textContent='Isi catatan jika memilih Lainnya.';
 const d=getDoc(id);askReview('Periksa kembali','Pastikan alasan sudah benar.',[['ID Dokumen','<b class="id">'+d.id+'</b>'],['Penerima',esc(d.penerima)],['Alasan',esc(a)],['Catatan',esc(c)||'-']],()=>apply('issue',id,a+(c?' – '+c:'')),'Simpan catatan',()=>askIssue(id,{a,c}))}

/* Bukti penerimaan: foto dokumen (semua) + verifikasi wajah (Rahasia dan Sangat Rahasia) */
function askEvidence(id){S.ev={id,foto:null,wajah:null,cam:null,ok:false,err:{}};evModal()}
function evModal(){const d=getDoc(S.ev.id);if(d)openModal(V.evidence(d,S.ev))}
async function camOpen(k){stopCam();S.ev.cam=k;S.ev.err[k]='';evModal();
 try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw {name:'NoApi'};
  _stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:k==='wajah'?'user':'environment'}});const v=document.getElementById('cv');if(!v){stopCam();return}v.srcObject=_stream;await v.play()}
 catch(e){S.ev.cam=null;S.ev.err[k]=camErr(e)+(k==='foto'?' Gunakan Unggah Foto.':' Status tetap Menunggu.');evModal()}}
function shrink(src,w,h){const s=Math.min(1,480/w),c=document.createElement('canvas');c.width=Math.round(w*s);c.height=Math.round(h*s);c.getContext('2d').drawImage(src,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.65)}
function camShot(){const v=document.getElementById('cv');if(!v||!v.videoWidth)return toast('Kamera belum siap.','err');const k=S.ev.cam;S.ev[k]=shrink(v,v.videoWidth,v.videoHeight);S.ev.err[k]='';stopCam();S.ev.cam=null;evModal()}
function fileGet(inp){const f=inp.files[0];if(!f)return;
 if(!/^image\//.test(f.type)){S.ev.err.foto='File harus berupa gambar (JPG atau PNG).';return evModal()}
 if(f.size>8e6){S.ev.err.foto='Ukuran file maksimal 8 MB.';return evModal()}
 const img=new Image(),u=URL.createObjectURL(f);img.onload=()=>{S.ev.foto=shrink(img,img.width,img.height);S.ev.err.foto='';URL.revokeObjectURL(u);evModal()};img.onerror=()=>{S.ev.err.foto='Gambar tidak dapat dibaca.';evModal()};img.src=u}
function evClear(k){S.ev[k]=null;evModal()}
function evReview(){const e=S.ev,d=getDoc(e.id),sec=isSec(d);e.err={};
 if(sec&&!e.wajah)e.err.wajah='Verifikasi wajah wajib dilakukan.';
 if(!e.foto)e.err.foto='Foto dokumen wajib diambil atau diunggah.';
 if(Object.keys(e.err).length)return evModal();
 const im=s=>`<img class="ev big" src="${s}" alt="">`;
 askReview('Periksa kembali bukti','Pastikan bukti sudah benar.',[['ID Dokumen','<b class="id">'+d.id+'</b>'],['Dokumen',esc(d.nama)],['Penerima',esc(d.penerima)],...(sec?[['Scan wajah',im(e.wajah)]]:[]),['Foto Dokumen',im(e.foto)]],()=>apply('deliver',d.id,{foto:e.foto,wajah:sec?e.wajah:null}),'Konfirmasi penyerahan',()=>evModal())}

function apply(t,id,x){const d=getDoc(id);if(!d||!can(t,d))return toast('Aksi ini tidak diizinkan.','err');const K=DB.accounts.find(a=>a.role==='kurir').nama,ttl=d.id+' ('+d.nama+')',nm=isSec(d)?d.id:ttl;
 if(t==='pickup'){d.kurir=K;d.stage='tokurir';d.status='Menunggu Penerimaan';d.lokasi='Diserahkan Admin ke '+K+' (menunggu konfirmasi kurir)';d.alasan='';
  addHist(d,'Dokumen diambil kurir','Dicatat Admin untuk '+K+', menunggu konfirmasi kurir');notify('kurir','Dokumen Perlu Dikonfirmasi','Dokumen '+nm+' diserahkan Admin kepada Anda. Mohon konfirmasi.',d.id)}
 if(t==='kurirok'){d.stage='kurirok';d.lokasi='Dipegang kurir '+d.kurir+' (menunggu persetujuan Admin)';
  addHist(d,'Kurir mengonfirmasi pengambilan','Dokumen diterima kurir '+d.kurir);notify('admin','Menunggu Konfirmasi Kembali','Kurir '+d.kurir+' sudah menerima '+nm+'. Mohon setujui di Handover.',d.id)}
 if(t==='approve'){d.stage='transit';d.status='Dalam Perjalanan';d.lokasi='Dibawa kurir '+d.kurir;
  addHist(d,'Pengambilan disetujui Admin','Dokumen mulai diantar oleh '+d.kurir);notify('kurir','Dokumen Siap Diantar','Dokumen '+nm+' disetujui. Silakan antar ke '+d.penerima+'.',d.id);notify(d.penerima,'Dokumen dalam Perjalanan','Dokumen '+nm+' sedang dalam perjalanan kepada Anda.',d.id)}
 if(t==='deliver'){d.stage='delivered';d.status='Menunggu Penerimaan';d.lokasi='Diserahkan ke '+d.penerima;d.alasan='';
  addHist(d,'Diserahkan ke penerima',x.wajah?'Scan wajah dan foto dokumen tersimpan sebagai bukti':'Foto dokumen tersimpan sebagai bukti',{foto:x.foto,wajah:x.wajah});S.ev={};
  notify(d.penerima,'Dokumen Diserahkan Kurir','Kurir '+d.kurir+' menyerahkan dokumen '+nm+' kepada Anda. Mohon konfirmasi penerimaan.',d.id);notify('admin','Dokumen Diserahkan ke Penerima','Kurir '+d.kurir+' menyerahkan '+nm+' kepada '+d.penerima+'.',d.id)}
 if(t==='issue'){d.stage='failed';d.status='Menunggu Penerimaan';d.lokasi='Dibawa kurir '+d.kurir+' (belum diterima)';d.alasan=x;
  addHist(d,'Belum berhasil diterima',x);notify('admin','Dokumen Belum Diterima',nm+' belum berhasil diterima: '+x,d.id)}
 if(t==='confirm'){d.stage='done';d.status='Selesai';d.lokasi='Diterima oleh '+d.penerima;d.alasan='';
  addHist(d,'Penerimaan dikonfirmasi','Dokumen fisik telah diterima penerima');
  notify('admin','Dokumen Berhasil Diterima',nm+' dikonfirmasi diterima oleh '+d.penerima+'.',d.id);notify('kurir','Dokumen Berhasil Diterima',nm+' telah dikonfirmasi penerima.',d.id)}
 DB.save();closeModal();render();toast(ACT[t].t+' berhasil untuk '+d.id+'.')}
function askReset(){askReview('Reset Simulation','Semua dokumen, riwayat, dan notifikasi dikembalikan ke data awal.',[],()=>{DB.reset();S.reg=blankReg();S.page='dashboard';closeModal();render();toast('Simulasi dikembalikan ke data awal.')},'Ya, reset')}

try{setTheme(localStorage.getItem('dots_theme')||'light')}catch(e){setTheme('light')}
S.acct=DB.accounts.find(a=>a.id===DB.getSess())||null;if(S.acct)S.role=S.acct.role;
render();


function toggleProf(e){e.stopPropagation();const p=document.querySelector('.pw');if(p)p.classList.toggle('open')}
document.addEventListener('click',e=>{const p=document.querySelector('.pw');if(p&&!e.target.closest('.pw'))p.classList.remove('open')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const p=document.querySelector('.pw');if(p)p.classList.remove('open')}});

function toggleSide(){const o=document.documentElement.classList.toggle('sb-off');try{localStorage.setItem('dots_sb',o?'0':'1')}catch(e){}}
function setNH(){const h=document.querySelector('.nav');if(h)document.documentElement.style.setProperty('--nh',h.offsetHeight+'px')}
try{if(localStorage.getItem('dots_sb')!=='1')document.documentElement.classList.add('sb-off')}catch(e){}
const _render=render;render=function(){_render();setNH()};setNH();addEventListener('resize',setNH);
