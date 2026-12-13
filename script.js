var LV=[
{k:'biru',name:'Jalur Biru',sub:'4 langkah bergambar',icons:true,steps:[
 ['Lipat kertas menjadi dua.','📄'],
 ['Lipat dua sudut atas ke tengah, lalu lipat tepi bawah ke atas hingga seperti topi.','🎩'],
 ['Buka dan pipihkan, lipat sudut bawah ke atas, lalu buka dan pipihkan lagi.','💎'],
 ['Tarik kedua sudut atas ke luar. Perahu jadi.','⛵']]},
{k:'hijau',name:'Jalur Hijau',sub:'6 langkah',steps:[
 ['Lipat kertas menjadi dua bagian sehingga sisi atas bertemu sisi bawah.'],
 ['Lipat dua sudut atas ke arah garis tengah sehingga membentuk segitiga.'],
 ['Lipat tepi bawah ke atas, di depan dan di belakang, sehingga membentuk topi.'],
 ['Buka dan pipihkan menjadi belah ketupat, lalu lipat sudut bawah ke atas di depan dan di belakang.'],
 ['Buka lagi bagian tengahnya dan pipihkan kembali menjadi belah ketupat.'],
 ['Tarik kedua sudut atas ke luar dan rapikan perahu.']]},
{k:'jingga',name:'Jalur Jingga',sub:'8 langkah + 1 pengecoh',steps:[
 ['Lipat kertas menjadi dua bagian sehingga sisi atas bertemu sisi bawah.'],
 ['Lipat dua sudut atas ke arah garis tengah sehingga membentuk segitiga seperti atap.'],
 ['Lipat tepi bawah ke atas, di depan dan di belakang, sehingga membentuk topi.'],
 ['Buka bagian tengah topi lalu pipihkan menjadi belah ketupat.'],
 ['Lipat sudut bawah belah ketupat ke atas, di depan dan di belakang.'],
 ['Buka lagi bagian tengahnya dan pipihkan kembali menjadi belah ketupat.'],
 ['Tarik kedua sudut atas ke luar dengan perlahan.'],
 ['Rapikan perahu dan letakkan di atas meja.']],trap:'Gunting kertas mengikuti garis tepi.'}];
var $=function(i){return document.getElementById(i)};
var cur=0,slots=[],cards=[],hints=0,done=false,wrong=[],checked=false;
var canSay='speechSynthesis' in window;
function say(t){try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='id-ID';u.rate=.85;speechSynthesis.speak(u)}catch(e){}}
function shuffle(a){var b=a.slice(),i,j,t;do{for(i=b.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));t=b[i];b[i]=b[j];b[j]=t}}while(b.length>1&&b.every(function(v,x){return v===x}));return b}
function txt(id){var L=LV[cur];return id==='x'?L.trap:L.steps[id][0]}
function ico(id){var L=LV[cur];return L.icons&&id!=='x'?L.steps[id][1]:''}
function start(n){cur=n;var L=LV[n],ids=L.steps.map(function(_,i){return i});if(L.trap)ids.push('x');
 cards=shuffle(ids);slots=L.steps.map(function(){return null});hints=0;done=false;wrong=[];checked=false;
 document.documentElement.style.setProperty('--c','var(--'+L.k+')');
 msg('Susun '+L.steps.length+' langkah dari yang paling awal.'+(L.trap?' Hati-hati, ada satu kartu yang bukan langkah perahu.':''));render()}
function msg(t,c){var m=$('msg');m.textContent=t;m.className='msg'+(c?' '+c:'')}
function cardEl(id,placed){var d=document.createElement('div');d.className='card';
 var b=document.createElement('button');b.className='pick';b.type='button';
 var s=ico(id);b.innerHTML=(s?'<span class="ico" aria-hidden="true">'+s+'</span>':'')+'<span></span>';b.lastChild.textContent=txt(id);
 b.setAttribute('aria-label',(placed?'Kembalikan kartu: ':'Pakai kartu: ')+txt(id));
 b.onclick=function(){if(done)return;if(placed){slots[slots.indexOf(id)]=null}else{var k=slots.indexOf(null);if(k<0){msg('Semua tempat sudah terisi. Ketuk kartu di kiri untuk menukarnya.');return}slots[k]=id}checked=false;wrong=[];render()};
 d.appendChild(b);
 if(canSay){var v=document.createElement('button');v.className='say';v.type='button';v.textContent='🔊';v.setAttribute('aria-label','Bacakan kartu');v.onclick=function(){say(txt(id))};d.appendChild(v)}else d.style.gridTemplateColumns='1fr';
 return d}
function render(){var L=LV[cur],tb=$('tabs');tb.innerHTML='';
 LV.forEach(function(l,i){var b=document.createElement('button');b.className='tab';b.type='button';b.style.setProperty('--c','var(--'+l.k+')');
  b.setAttribute('aria-pressed',i===cur);b.innerHTML='<b>'+l.name+'</b><small>'+l.sub+'</small>';b.onclick=function(){start(i)};tb.appendChild(b)});
 var ol=$('slots');ol.innerHTML='';
 slots.forEach(function(id,k){var li=document.createElement('li');li.className='slot';
  var n=document.createElement('div');n.className='num';n.textContent=k+1;
  var dr=document.createElement('div');dr.className='drop'+(id!==null?' filled':'')+(checked&&id!==null?(id===k?' right':' wrong'):'');
  if(id===null){dr.textContent='Langkah ke-'+(k+1)}else{dr.style.padding='4px';dr.appendChild(cardEl(id,true));dr.firstChild.style.width='100%'}
  li.appendChild(n);li.appendChild(dr);ol.appendChild(li)});
 var pl=$('pool');pl.innerHTML='';var rest=cards.filter(function(c){return slots.indexOf(c)<0});
 rest.forEach(function(c){var li=document.createElement('li');li.appendChild(cardEl(c,false));pl.appendChild(li)});
 if(!rest.length){var e=document.createElement('li');e.className='empty';e.textContent='Semua kartu sudah dipakai.';pl.appendChild(e)}
 $('hn').textContent=hints}
function firstBad(){for(var k=0;k<slots.length;k++)if(slots[k]!==k)return k;return -1}
$('check').onclick=function(){if(done)return;
 if(slots.indexOf(null)>=0){msg('Masih ada tempat kosong. Isi semua langkah dulu, ya.');return}
 checked=true;var bad=0;slots.forEach(function(s,k){if(s!==k)bad++});
 if(!bad){done=true;var st=hints===0?3:hints<3?2:1;render();
  msg('Hebat! Urutanmu benar. Perahu origami jadi! '+'⭐'.repeat(st)+(cur<2?' Coba jalur berikutnya.':''),'ok');
  if(canSay)say('Hebat! Urutanmu benar.')}
 else{render();msg('Ada '+bad+' langkah yang belum tepat (tanda merah). Ketuk kartunya untuk menukar, atau minta bantuan.','bad')}};
$('help').onclick=function(){if(done)return;var f=firstBad();if(f<0)return;hints=Math.min(3,hints+1);
 var t=txt(f);
 if(hints===1)msg('Bantuan 1: Langkah ke-'+(f+1)+' belum tepat. '+(f===0?'Pikirkan: apa yang paling awal dilakukan?':'Langkah sebelum ini apa ya? Baca lagi pelan-pelan.'));
 else if(hints===2)msg('Bantuan 2: Langkah ke-'+(f+1)+' diawali dengan kata "'+t.split(' ').slice(0,2).join(' ')+'..."');
 else{var j=slots.indexOf(f);if(j>=0)slots[j]=null;slots[f]=f;checked=false;wrong=[];msg('Bantuan 3: Kartu untuk langkah ke-'+(f+1)+' sudah dipasang. Baca dan lanjutkan sendiri.')}
 render()};
$('again').onclick=function(){start(cur)};
$('big').onclick=function(){var on=document.body.classList.toggle('big');this.setAttribute('aria-pressed',on)};
start(0);
