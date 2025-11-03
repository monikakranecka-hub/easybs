const generate=document.getElementById('generate');
const nick=document.getElementById('nick');
const reward=document.getElementById('reward');
const resultArea=document.getElementById('resultArea');
const gem=document.getElementById('gem');
const progBar=document.getElementById('progBar');
const resTitle=document.getElementById('resTitle');
const resSub=document.getElementById('resSub');
const verifyBtn=document.getElementById('verifyBtn');
const lockerModal=document.getElementById('lockerModal');
const closeLocker=document.getElementById('closeLocker');
const loaderText=document.getElementById('loaderText');

function easeOutQuad(t){return t*(2-t)}
function randomTemplate(nick,pts){
  const arr=[`Nick ${nick} — symulacja przyznaje ${pts} punktów!`,
  `${pts} pkt dodane do symulowanego portfela ${nick}.`,
  `Œwietnie, ${nick}! Symulowane ${pts} punktów zosta³y przygotowane.`];
  return arr[Math.floor(Math.random()*arr.length)];
}

generate.addEventListener('click',()=>{
  const n=nick.value.trim()||'Gracz';
  const pts=reward.value;
  resultArea.style.display='block';
  resTitle.textContent='Generowanie symulacji...';
  resSub.textContent='Prosimy czekaæ — trwa proces (symulacja).';
  loaderText.textContent='£adowanie ofert...';
  gem.style.transform='translateZ(40px) rotateY(0deg)';

  // symulacja loadera z procentami (2s)
  let percent=0;
  const interval=setInterval(()=>{
    percent+=Math.floor(Math.random()*8+2);
    if(percent>=100){percent=100;clearInterval(interval)}
    loaderText.textContent=`£adowanie ofert... ${percent}%`;
    progBar.style.width=percent+'%';
  },50);

  setTimeout(()=>{
    resTitle.textContent=randomTemplate(n,pts);
    resSub.text
