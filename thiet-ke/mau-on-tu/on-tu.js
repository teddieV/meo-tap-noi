const LOA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9q3 3 0 6M18.500 6.500q5 5.500 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const TU=[
 ['artificial intelligence','ɑrtəˈfɪʃəl ɪnˈtelədʒəns','trí tuệ nhân tạo','<mark>Artificial intelligence</mark> is changing many jobs.','Trí tuệ nhân tạo đang thay đổi nhiều nghề.'],
 ['receipt','rɪˈsit','hóa đơn, biên lai','Keep the <mark>receipt</mark> in case it breaks.','Giữ hóa đơn phòng khi đồ bị hỏng.'],
 ['habitat','ˈhæbətæt','môi trường sống','The forest is a <mark>habitat</mark> for many birds.','Khu rừng là môi trường sống của nhiều loài chim.']];
const $=i=>document.getElementById(i);let i=0;
const nghe=()=>{try{const u=new SpeechSynthesisUtterance(TU[i][0]);u.lang='en-US';speechSynthesis.cancel();speechSynthesis.speak(u)}catch{}};
function ve(lat){
 const [w,am,vi,cau,dich]=TU[i];
 $('vach').innerHTML=TU.map((_,n)=>`<i class="${n<i?'xong':n===i?'dang':''}"></i>`).join('');$('dem').textContent=`${i+1}/${TU.length}`;
 const loa=`<button class="nghe" aria-label="Nghe phát âm">${LOA}</button>`;
 $('the').innerHTML=lat?`<div class="sau"><div class="dong"><div><h1 class="tu" lang="en">${w}</h1><p class="am">/${am}/</p></div>${loa}</div><p class="nghia">${vi}</p><p class="cau" lang="en">${cau}</p><p class="dich">${dich}</p></div>`
  :`<div class="truoc"><h1 class="tu" lang="en">${w}</h1><p class="am">/${am}/</p>${loa}</div>`;
 $('the').querySelector('.nghe').onclick=nghe;
 $('lat').hidden=lat;$('chua').hidden=$('nho').hidden=!lat;
 if(!lat){const c=$('chop');c.classList.remove('vao');void c.offsetWidth;c.classList.add('vao')}
}
const tiep=()=>{i=(i+1)%TU.length;ve(false);$('lat').focus({preventScroll:true})};
$('lat').onclick=()=>{ve(true);$('nho').focus({preventScroll:true})};$('nho').onclick=$('chua').onclick=tiep;ve(false);
