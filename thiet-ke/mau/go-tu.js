const LUI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',LOA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9q3 3 0 6M18.500 6.500q5 5.500 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const AM={'artificial intelligence':'ɑrtəˈfɪʃəl ɪnˈtelədʒəns','check in':'tʃek ɪn','receipt':'rɪˈsit','carbon footprint':'ˈkɑrbən ˈfʊtˌprɪnt'};
const q=new URLSearchParams(location.search),v=q.get('v')||'a',m=document.getElementById('m');let i=+(q.get('i')||0),s='hoi',go=q.get('go')||'';
const an=t=>String(t).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
function ve(){
 const w=TU[i],trong=w.en.replace(/\{[^}]+\}/,'<span class="trong"></span><span hidden>chỗ trống</span>'),cau=w.en.replace(/\{([^}]+)\}/,'<mark>$1</mark>'),goi=w.word.split(' ').map(x=>x[0]+'…').join(' ');
 const dau=`<header class="dau"><a class="lui" href="#" aria-label="Thoát lượt ôn">${LUI}</a><div class="vach" aria-hidden="true">${[0,1,2,3,4].map(n=>`<i class="${n<2?'xong':n===2?'dang':''}"></i>`).join('')}</div><b>3/5</b></header>`,meo='<img class="meo" src="anh/meo.webp" alt="">';
 const o=`<input class="o" id="o" lang="en" value="${an(go)}" aria-label="Từ tiếng Anh" placeholder="Gõ tiếng Anh: ${goi}" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done">`;
 const nut=s==='hoi'?'<div class="nut"><button type="button" class="nutgiay nhat" id="ko">Không biết</button><button class="nutgiay">Kiểm tra</button></div>':'<div class="nut"><button class="nutgiay" id="tiep">Từ tiếp theo</button></div>';
 const loa=`<button type="button" class="nghe" aria-label="Nghe phát âm">${LOA}</button>`;
 const kq=`<p class="kq nhan"><i aria-hidden="true">${s==='dung'?'✓':'✕'}</i>${s==='dung'?'Đúng rồi':go?'Chưa đúng':'Xem lại nhé'}</p><div class="dong"><div><h1 class="dapan" lang="en">${w.word}</h1><p class="am">/${AM[w.word]}/</p></div>${loa}</div>${s==='sai'&&go?`<p class="ban">Bạn gõ: <b lang="en">${an(go)}</b></p>`:''}<p class="nghiapho">${w.vi}</p><p class="cau" lang="en">${cau}</p>`;
 const oc=()=>{let n=0;return `<div class="ochu" aria-hidden="true">${w.word.split(' ').map(t=>`<div class="tumot">${[...t].map(c=>{const g=go.replace(/ /g,'')[n++]||'';return `<b class="${g?'co':''} ${g&&g!==c?'lech':''}">${s==='hoi'?an(g):c}</b>`}).join('')}</div>`).join('')}</div>`};
 m.className=`man canh ${v} ${s}`;
 if(v==='a')m.innerHTML=`${dau}<form><div class="giu">${meo}<article class="the chong" aria-live="polite">${s==='hoi'?`<h1 class="nghia">${w.vi}</h1><p class="cau" lang="en">${trong}</p><p class="dich">${w.exVi}</p>${o}`:kq}</article></div>${nut}</form>`;
 if(v==='b')m.innerHTML=`${dau}<form><div class="hoi"><h1 class="nghia">${w.vi}</h1></div><div class="giu">${meo}<article class="the" aria-live="polite">${s==='hoi'?`<p class="cau" lang="en">${trong}</p><p class="dich">${w.exVi}</p>${o}`:kq}${nut}</article></div></form>`;
 if(v==='c')m.innerHTML=`${dau}<form><div class="giu">${meo}<article class="the chong" aria-live="polite"><h1 class="nghia">${w.vi}</h1>${oc()}${s==='hoi'?`<p class="cau" lang="en">${trong}</p>`:`<p class="kq"><i>${s==='dung'?'✓':'✕'}</i>${s==='dung'?'Đúng rồi':'Chưa đúng'}</p><p class="am">/${AM[w.word]}/</p><p class="cau" lang="en">${cau}</p>`}</article></div>${nut}</form>`;
 const f=m.querySelector('form'),inp=document.getElementById('o');
 if(inp){inp.focus({preventScroll:true})}
 if(v==='c'&&s==='hoi')onkeydown=e=>{if(e.key==='Backspace')go=go.slice(0,-1);else if(/^[a-z ]$/i.test(e.key))go+=e.key;else return;ve()};else onkeydown=null;
 f.onsubmit=e=>{e.preventDefault();if(s!=='hoi'){i=(i+1)%TU.length;go='';s='hoi'}else{if(inp)go=inp.value.trim();if(!go){inp?.focus();return}s=go.toLowerCase()===w.word?'dung':'sai'}ve()};
 document.getElementById('ko')&&(document.getElementById('ko').onclick=()=>{go='';s='sai';ve()});
 m.querySelectorAll('.nghe').forEach(b=>b.onclick=()=>{try{const u=new SpeechSynthesisUtterance(w.word);u.lang='en-US';speechSynthesis.cancel();speechSynthesis.speak(u)}catch{}});
 document.getElementById('tiep')?.focus({preventScroll:true});
}
ve();const bat=q.get('s');if(bat){s=bat;ve()}
