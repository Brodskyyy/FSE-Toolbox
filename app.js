'use strict';
const $=id=>document.getElementById(id);
// Linear units convert to a common base unit. Temperature uses affine conversions.
const defs={
 pressure:{name:'Pressure',icon:'◉',description:'bar, mbar, psi, kPa, MPa and Pa',units:{bar:100000,mbar:100,psi:6894.757293168,kPa:1000,MPa:1000000,Pa:1},defaults:['bar','MPa'],caution:'Pressure conversion preserves the same gauge or absolute reference. It does not convert gauge pressure to absolute pressure.'},
 temperature:{name:'Temperature',icon:'🌡',description:'Celsius, Fahrenheit and Kelvin',units:{'°C':1,'°F':1,K:1},defaults:['°C','°F'],caution:'Kelvin must not be negative. Absolute zero is −273.15 °C.',toBase:(v,u)=>u==='°C'?v+273.15:u==='°F'?(v-32)*5/9+273.15:v,fromBase:(v,u)=>u==='°C'?v-273.15:u==='°F'?(v-273.15)*9/5+32:v},
 length:{name:'Length',icon:'📏',description:'mm, cm, m, inches and feet',units:{mm:.001,cm:.01,m:1,in:0.0254,ft:.3048},defaults:['mm','in'],caution:'1 inch = 25.4 mm exactly.'},
 volume:{name:'Volume',icon:'▤',description:'mL, L, m³, US and UK gallons',units:{mL:.001,L:1,'m³':1000,'US gal':3.785411784,'UK gal':4.54609},defaults:['L','UK gal'],caution:'US gallons and UK imperial gallons are different units.'},
 mass:{name:'Mass',icon:'⚖',description:'mg, g, kg and lb',units:{mg:.000001,g:.001,kg:1,lb:.45359237},defaults:['kg','lb'],caution:'These are mass units, not force units.'},
 flow:{name:'Flow rate',icon:'⇢',description:'L/min, L/h, m³/h and m³/min',units:{'L/min':1,'L/h':1/60,'m³/h':1000/60,'m³/min':1000},defaults:['L/min','m³/h'],caution:'Volumetric flow conversion only. Standard/normal gas flow and actual flow require reference pressure and temperature to be comparable.'},
 torque:{name:'Torque',icon:'🔧',description:'N·m, lbf·ft and lbf·in',units:{'N·m':1,'lbf·ft':1.3558179483314004,'lbf·in':0.1129848290276167},defaults:['N·m','lbf·ft'],caution:'Torque is force × perpendicular lever arm. Do not confuse lbf with lb mass.'},
 VoltagePressure: {
    name: 'Voltage ↔ Pressure',
    icon: '⚡',
    description: '0.5–4.5 V sensor, 0–448 bar',

    units: {
        'V': 1,
        'bar': 1
    },

    defaults: ['V', 'bar'],

    caution: 'Valid range: 0.5–4.5 V / 0–448 bar',

    toBase: (value, unit) => {
        return unit === 'V'
            ? (value - 0.5) * 112
            : value;
    },

    fromBase: (value, unit) => {
        return unit === 'V'
            ? (value / 112) + 0.5
            : value;
    }
},
};
const categories=[['⇄','Converters','General unit and specific component converters','converters'],['⚗','Gas calculators','Coming soon',null],['⌁','Tube bending','Coming soon',null],['▤','Reference tables','Coming soon',null],['☑','Checklists','Coming soon',null],['✎','Notes','Coming soon',null]];
let current='pressure';function page(p){document.querySelectorAll('.page').forEach(s=>s.hidden=s.id!==p);document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===p||p==='converter'&&b.dataset.page==='converters'));window.scrollTo(0,0)}document.querySelectorAll('nav button').forEach(b=>b.addEventListener('click',()=>page(b.dataset.page)));document.querySelectorAll('[data-back]').forEach(b=>b.addEventListener('click',()=>page(b.dataset.back)));
function render(q=''){const search=q.trim().toLowerCase();$('categories').replaceChildren();categories.filter(c=>!search||c.join(' ').toLowerCase().includes(search)||c[3]==='converters'&&Object.values(defs).some(d=>(d.name+' '+d.description).toLowerCase().includes(search))).forEach(c=>{const b=document.createElement('button');b.className='tile';const sym=document.createElement('span');sym.className='symbol';sym.textContent=c[0];const name=document.createElement('b');name.textContent=c[1];const small=document.createElement('small');small.textContent=c[2];b.append(sym,name,small);b.onclick=()=>{if(c[3])page(c[3])};$('categories').append(b)});$('converterList').replaceChildren();Object.entries(defs).forEach(([key,d])=>{const b=document.createElement('button');b.className='tool';const text=document.createElement('span');const title=document.createElement('b');title.textContent=d.icon+' '+d.name;const desc=document.createElement('small');desc.textContent=d.description;text.append(title,desc);const arrow=document.createElement('span');arrow.textContent='›';b.append(text,arrow);b.onclick=()=>openConverter(key);$('converterList').append(b)})}
$('search').addEventListener('input',e=>render(e.target.value));
function openConverter(key){current=key;const d=defs[key];$('converterTitle').textContent=d.name+' converter';$('converterDescription').textContent=d.description;for(const id of ['from','to']){$(id).replaceChildren();for(const unit of Object.keys(d.units)){const opt=document.createElement('option');opt.value=unit;opt.textContent=unit;$(id).append(opt)}}$('from').value=d.defaults[0];$('to').value=d.defaults[1];$('amount').value=key==='temperature'?'20':'10';$('caution').textContent=d.caution;calculate();page('converter')}
function calculate(){const d=defs[current],raw=$('amount').value,n=Number(raw),from=$('from').value,to=$('to').value;if(!raw.trim()||!Number.isFinite(n)||Math.abs(n)>1e12){$('answer').textContent='—';$('formula').textContent='';$('error').textContent='Enter a finite value between −1 trillion and 1 trillion.';return}let base=d.toBase?d.toBase(n,from):n*d.units[from];if(current==='temperature'&&base<0-1e-8){$('answer').textContent='—';$('formula').textContent='';$('error').textContent='Temperature cannot be below absolute zero.';return}const value=d.fromBase?d.fromBase(base,to):base/d.units[to];$('error').textContent='';if(!Number.isFinite(value)){$('answer').textContent='—';$('error').textContent='Result out of range.';return}let formatted=(Math.abs(value)>=1e9||value!==0&&Math.abs(value)<.0005)?value.toExponential(6):value.toLocaleString('en-GB',{maximumFractionDigits:6});$('answer').textContent=formatted+' '+to;if(d.toBase){$('formula').textContent=`${n} ${from} → ${Number(base.toPrecision(12))} K → ${formatted} ${to}`;}else{$('formula').textContent=`${to} = ${from} × ${Number((d.units[from]/d.units[to]).toPrecision(12))}`;}}
['amount','from','to'].forEach(id=>$(id).addEventListener('input',calculate));$('swap').onclick=()=>{const x=$('from').value;$('from').value=$('to').value;$('to').value=x;calculate()};
function theme(v){document.documentElement.classList.toggle('dark',v==='dark'||v==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);localStorage.setItem('fse-theme',v)}let saved=localStorage.getItem('fse-theme');$('theme').value=['auto','light','dark'].includes(saved)?saved:'auto';theme($('theme').value);$('theme').onchange=e=>theme(e.target.value);matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if($('theme').value==='auto')theme('auto')});
function network(){$('network').textContent=navigator.onLine?'Device reports online':'Device reports offline'}network();window.addEventListener('online',()=>{network();check()});window.addEventListener('offline',network);let waiting=null;function offer(w){waiting=w;$('updateText').textContent='New version ready to install.';$('apply').hidden=false}async function check(){if(!('serviceWorker'in navigator)){$('updateText').textContent='Service worker unavailable in this browser.';return}try{const r=await navigator.serviceWorker.ready;await r.update();if(r.waiting)offer(r.waiting);else $('updateText').textContent='Update check complete.'}catch(e){$('updateText').textContent='Could not check for updates. Connect to the internet and retry.'}}$('check').onclick=check;$('apply').onclick=()=>waiting?.postMessage({type:'SKIP_WAITING'});if('serviceWorker'in navigator&&location.protocol.startsWith('http')){navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload());window.addEventListener('load',async()=>{try{const r=await navigator.serviceWorker.register('./sw.js');if(r.waiting)offer(r.waiting);r.addEventListener('updatefound',()=>{const w=r.installing;w?.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)offer(w)})})}catch(e){$('updateText').textContent='Offline setup failed: '+e.message}})}
render();openConverter('pressure');page('home');
