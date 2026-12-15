import assert from 'node:assert/strict'
import {generateChart} from './engine/algorithm'
const input={year:2000,month:2,day:29,gender:'female' as const,hour:3}
for(let hour=0;hour<12;hour++){
 const chart=generateChart({...input,hour})
 assert.equal(chart.palaces.length,12)
 assert.equal(new Set(chart.palaces.map(p=>p.branch)).size,12)
 if(hour===3 || hour===4) console.log(hour,chart.mingGongBranch,chart.shenGongBranch,chart.wuxingJuName)
}
for(const bad of [{day:30},{year:2001},{hour:12},{hour:-1}]) assert.throws(()=>generateChart({...input,...bad}))
console.log('12 个时辰及 4 个无效输入通过')
