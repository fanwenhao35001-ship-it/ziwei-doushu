import { generateChart } from './engine/algorithm'
import './style.css'
const branches = [...'子丑寅卯辰巳午未申酉戌亥']
const form = document.querySelector('form')!
const output = document.querySelector('section')!
const [sex, a, b] = form.querySelectorAll('select')
for (const field of [a,b]) branches.forEach((s,i)=>field.add(new Option(s+'时',String(i))))
a.value='3'
b.value='4'
function draw(){
  const [year,month,day]=form.querySelector('input')!.value.split('-').map(Number)
  const charts=[a,b].map(s=>generateChart({year,month,day,hour:Number(s.value),gender:sex.value as 'female'|'male'}))
  const lines=charts.map((c,i)=>`<div><b>${i?'乙':'甲'} · ${branches[c.birthInfo.hour]}时</b>　命宫在${branches[c.mingGongBranch]}　身宫在${branches[c.shenGongBranch]}　${c.wuxingJuName}</div>`)
  const cards=charts[0].palaces.map(p=>{
    const pair=charts.map(c=>c.palaces.find(q=>q.branch===p.branch)!)
    const rows=pair.map((q,i)=>`<div><small>${i?'乙':'甲'}　${q.name}</small><strong>${q.stars.filter(s=>s.type==='major').map(s=>s.name).join(' · ')||'无主星'}</strong></div>`)
    return `<article><h2>${branches[p.branch]}</h2>${rows.join('')}<details><summary>全部星曜</summary>${pair.map((q,i)=>`<p>${i?'乙':'甲'}　${q.stars.map(s=>s.name+(s.siHua||'')).join('、')||'无'}</p>`).join('')}</details></article>`
  })
  output.innerHTML=`<aside>${lines.join('')}</aside><div class="grid">${cards.join('')}</div>`
}
form.onsubmit=e=>{e.preventDefault();try{draw()}catch{output.textContent='请检查日期和时辰后重试。'}}
form.oninput=()=>{output.textContent='参数已更改，请重新生成对照。'}
draw()
