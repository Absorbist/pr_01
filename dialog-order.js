'use strict';
const dialogOrderVariants=[
 {title:'Как дела?',people:'A — Tom · B — Helen',lines:[
  ['A','Hi, Helen! How are you?'],
  ['B','I’m fine, thanks. And you?'],
  ['A','I’m fine, thanks.'],
  ['B','See you tomorrow, Tom!'],
  ['A','Bye, Helen!']
 ]},
 {title:'Знакомство',people:'A — Tom · B — Helen',lines:[
  ['A','Hello! I’m Tom. What’s your name?'],
  ['B','My name is Helen.'],
  ['A','Nice to meet you.'],
  ['B','Nice to meet you.'],
  ['A','See you tomorrow!'],
  ['B','Bye!']
 ]}
];
let dialogOrderVariant=0,dialogOrderSelection=[],dialogOrderBank=[],dialogOrderMessage='',dialogOrderPassed=false,dialogOrderError=-1;
function resetDialogOrder(){const lines=dialogOrderVariants[dialogOrderVariant].lines;dialogOrderBank=shuffle(lines.map((_,i)=>i));if(dialogOrderBank.every((n,i)=>n===i))dialogOrderBank.push(dialogOrderBank.shift());dialogOrderSelection=[];dialogOrderMessage='';dialogOrderPassed=false;dialogOrderError=-1}
function dialogOrderTask(){if(!dialogOrderBank.length)resetDialogOrder();const item=dialogOrderVariants[dialogOrderVariant];return `<section class="dialog-order-task task-panel space" aria-labelledby="dialogOrderTitle"><span class="eyebrow">НОВОЕ ЗАДАНИЕ · СОБЕРИ РАЗГОВОР</span><h2 id="dialogOrderTitle">Что скажут сначала?</h2><p>Нажимай на реплики в правильном порядке. Учитывай смысл и роли A / B.</p><div class="command-tabs">${dialogOrderVariants.map((v,i)=>`<button data-dialogvariant="${i}" class="${i===dialogOrderVariant?'primary':''}" aria-pressed="${i===dialogOrderVariant}">${v.title}</button>`).join('')}</div><p class="muted">${item.people} · ${dialogOrderSelection.length} / ${item.lines.length} реплик</p><div class="dialog-order-columns"><div><h3>Перемешанные реплики</h3><div class="dialog-order-bank">${dialogOrderBank.map(id=>`<button data-dialogline="${id}" class="dialog-line" ${dialogOrderSelection.includes(id)?'disabled':''}><span class="role-chip">${item.lines[id][0]}</span><span>${item.lines[id][1]}</span>${dialogOrderSelection.includes(id)?'<span aria-hidden="true">✓</span>':''}</button>`).join('')}</div></div><div><h3>Твой диалог</h3><ol class="dialog-order-answer">${dialogOrderSelection.map((id,i)=>`<li class="${dialogOrderPassed?'correct':i===dialogOrderError?'wrong':''}"><span class="role-chip">${item.lines[id][0]}</span><span>${item.lines[id][1]}</span><button data-dialogremove="${i}" aria-label="Убрать реплику ${i+1}" title="Убрать эту реплику">×</button></li>`).join('')}${dialogOrderSelection.length?'':'<li class="sort-empty">Выбери реплику, с которой начинается разговор.</li>'}</ol></div></div><div class="row space"><button class="primary" id="checkDialogOrder">Проверить порядок</button><button id="undoDialogOrder" ${dialogOrderSelection.length?'':'disabled'}>← Убрать последнюю</button><button id="resetDialogOrder">Начать заново</button></div><p class="feedback ${dialogOrderMessage&&!dialogOrderPassed?'error':''}" role="status">${dialogOrderMessage}</p><p class="muted">Когда диалог собран, прочитайте его по ролям и поменяйтесь ролями.</p></section>`}
function checkDialogOrder(){const expected=dialogOrderVariants[dialogOrderVariant].lines.length;dialogOrderPassed=false;dialogOrderError=-1;if(dialogOrderSelection.length!==expected){dialogOrderMessage='Сначала добавь все реплики: осталось '+(expected-dialogOrderSelection.length)+'.';return}dialogOrderError=dialogOrderSelection.findIndex((id,i)=>id!==i);dialogOrderPassed=dialogOrderError===-1;dialogOrderMessage=dialogOrderPassed?'Диалог собран верно! Теперь разыграйте его вдвоём.':'Проверь реплику '+(dialogOrderError+1)+': что логично сказать в этот момент? Её можно убрать крестиком и выбрать другую.'}
const screenBeforeDialogOrder=getScreen;
getScreen=function(){let html=screenBeforeDialogOrder();if(routes[page].key!=='phrases')return html;
 const start=html.indexOf('<div class="task-panel space"><span class="eyebrow">СНАЧАЛА С УЧИТЕЛЕМ');
 const end=html.indexOf('<details class="word-bank">',start);
 if(start>=0&&end>start){const model=html.slice(start,end);html=html.slice(0,start)+dialogOrderTask()+`<details class="word-bank"><summary>Посмотреть образец диалога с учителем</summary>${model}</details>`+html.slice(end)}else html+=dialogOrderTask();
 return html;
};
const bindBeforeDialogOrder=bind;
bind=function(){bindBeforeDialogOrder();if(routes[page].key!=='phrases')return;
 document.querySelectorAll('[data-dialogvariant]').forEach(b=>b.onclick=()=>{dialogOrderVariant=+b.dataset.dialogvariant;resetDialogOrder();render()});
 document.querySelectorAll('[data-dialogline]').forEach(b=>b.onclick=()=>{const id=+b.dataset.dialogline;if(dialogOrderSelection.includes(id))return;dialogOrderSelection.push(id);dialogOrderMessage='';dialogOrderPassed=false;dialogOrderError=-1;render()});
 document.querySelectorAll('[data-dialogremove]').forEach(b=>b.onclick=()=>{dialogOrderSelection.splice(+b.dataset.dialogremove,1);dialogOrderMessage='';dialogOrderPassed=false;dialogOrderError=-1;render()});
 $('#checkDialogOrder').onclick=()=>{checkDialogOrder();render()};
 $('#undoDialogOrder').onclick=()=>{dialogOrderSelection.pop();dialogOrderMessage='';dialogOrderPassed=false;dialogOrderError=-1;render()};
 $('#resetDialogOrder').onclick=()=>{resetDialogOrder();render()};
};
const renderBeforeDialogOrder=render;
render=function(){renderBeforeDialogOrder();if(routes[page].key==='phrases')notes.innerHTML+='<div class="note"><h3>Собери диалог</h3><p>Вариант «Как дела?» — 5 реплик; «Знакомство» — 6. Карточки подписаны A / B: две одинаковые Nice to meet you различаются ролью. Сначала при необходимости прочитайте модель, затем закройте её. Дети выбирают последовательность, проверяют и разыгрывают разговор.</p><p>Проверка относится к данным ролям и конкретным репликам, а не к любому возможному диалогу на английском. Если ученик предлагает другой естественный разговор, обсудите его отдельно. На задание отведите дополнительно 4–6 минут или замените им повторение знакомых фраз.</p></div>'};
render();
