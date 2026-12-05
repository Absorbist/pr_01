'use strict';
// Оформление и методические опоры: номера экранов и материал сохраняются.
let commandPage=0,expandedReading=false,politeTeach=true;
const expeditionScreen=adventureScreen;
adventureScreen=function(key){
 if(key==='polite')return courtesyScreen();
 const html=expeditionScreen(key);
 if(key==='builder'){
  const target=buildSets[buildLevel][buildIndex%buildSets[buildLevel].length];
  const index=['cat','hat','map','tap','mat'].indexOf(target[0]);
  if(index>=0)return html.replace(`<span class="big-symbol">${target[2]}</span>`,`<span class="object-picture" style="--pos:${index*25}%" role="img" aria-label="${target[1]}"></span>`);
 }
 if(key==='missions')return html.replace('<div class="robot-mission">','<div class="mission-companion"><img src="images/reading-robot-v1.png" alt="Робот-исследователь с карточкой задания"><p>Сначала прочитай.<br>Потом выполни.</p></div><div class="robot-mission">');
 return html;
};
function commandScreen(){const subset=commands.slice(commandPage*4,commandPage*4+4);return heading('СЛУШАЕМ И ДЕЙСТВУЕМ','Команды нашей экспедиции','Сначала пойми действие. Затем узнай написанное слово.')+
 `<div class="command-tabs"><button data-commandpage="0" class="${commandPage===0?'primary':''}">1 · listen / look / read / match</button><button data-commandpage="1" class="${commandPage===1?'primary':''}">2 · repeat / say / write / check</button></div>`+
 `<div class="grid four command-grid">${subset.map(c=>`<article class="card"><button class="image-button" data-image="${c.image}" aria-label="Увеличить: ${c.word}"><img src="images/${c.image}" alt="${c.ru}"></button><div class="word">${c.word}</div><p class="translation">${c.ru}</p><div class="card-actions">${sound(c.word,'Послушать')}${c.video?`<button data-video="${c.video}">▷ Видео</button>`:''}</div></article>`).join('')}</div><div class="action-bridge"><span>01 · Послушай</span><span>02 · Выполни</span><span>03 · Прочитай</span><span>04 · Дай команду соседу</span></div><p class="muted">Уже знакомую группу пройдите быстро. Новые команды тренируйте с действием.</p>`}
function courtesyScreen(){const c=politeCases[politeIndex],scene=c[1]==='please'?0:c[1]==='thanks'?1:c[1]==='sorry'?2:null;
 const words=[['please','пожалуйста'],['thanks','спасибо'],['sorry','извини'],['yes','да'],['no','нет']];
 let html=heading('ВЕЖЛИВОЕ ОБЩЕНИЕ','Слова, которые помогают дружить','Сначала разберём ситуации. Затем выберем подходящий ответ.')+
 `<div class="command-tabs"><button id="courtesyLearn" class="${politeTeach?'primary':''}">1 · Смотрим и слушаем</button><button id="courtesyPractise" class="${politeTeach?'':'primary'}">2 · Выбираем и разыгрываем</button></div>`;
 if(politeTeach)return html+`<div class="courtesy-scenes">${[['please','Просьба'],['thanks','Благодарность'],['sorry','Извинение']].map(([w,label],i)=>`<article class="scene-card"><div class="courtesy-picture" style="--pos:${i*50}%" role="img" aria-label="${label}: ситуация в классе"></div><div class="scene-caption"><span class="eyebrow">${label}</span><h3>${w}</h3>${sound(w,'Образец')}</div></article>`).join('')}</div><div class="yesno-row"><div><strong>yes</strong><span>да · короткий положительный ответ</span>${sound('yes')}</div><div><strong>no</strong><span>нет · короткий отрицательный ответ</span>${sound('no')}</div></div><div class="hint">Если отказываешься от предложения, можно сказать <b>No, thanks.</b> — «Нет, спасибо».</div><button class="orange" id="courtesyStart">Теперь попробую сам →</button>`;
 return html+`<div class="courtesy-task">${scene===null?'<div class="yesno-prompt" aria-hidden="true">'+(c[1]==='no'?'2 ≠ 3':'✓')+'</div>':`<div class="courtesy-picture practice-scene" style="--pos:${scene*50}%" role="img" aria-label="Ситуация для выбора подходящего слова"></div>`}<div class="task-panel"><span class="eyebrow">СИТУАЦИЯ ${politeIndex+1} / ${politeCases.length}</span><p class="task-prompt space">${c[0]}</p><div class="polite-options">${words.map(([w])=>`<button class="polite-choice" data-polite="${w}">${w}</button>`).join('')}</div><p class="feedback" id="politeFeedback" role="status">${politeSolved?'Подходит! Теперь разыграйте ситуацию вдвоём.':''}</p><button id="nextPolite">Другая ситуация →</button></div></div><p class="muted">В сценке могут звучать несколько реплик. Здесь выбираем слово для той роли, о которой спрашивает учитель.</p>`;
}
const expeditionGetScreen=getScreen;
getScreen=function(){const key=routes[page].key;if(key==='commands'){screenNumber=page;return commandScreen()}let html=expeditionGetScreen();
 if(key==='intro')html=html.replace('images/hello.png','images/reading-robot-v1.png').replace('Мальчик приветствует нас','Робот-помощник приглашает в учебную экспедицию').replace('Hello again.<br><span class="accent">Let’s read!</span>','Let’s explore.<br><span class="accent">Let’s read!</span>').replace('Знакомство — только разминка.<br>Дальше: секретные задания,<br>слова, числа и игры.','У нас есть маршрут и важная миссия:<br>научиться читать слова,<br>понимать команды и общаться.');
 if(key==='reading'){
  html=html.replace('<div><span class="eyebrow">ИЗ НАШЕГО СЛОВАРЯ',`<div class="reading-extension ${expandedReading?'':'hidden'}"><span class="eyebrow">ИЗ НАШЕГО СЛОВАРЯ`);
  html=html.replace('<div class="phonics">',`<div class="reading-extension-control"><button id="readingExtension">${expandedReading?'− Свернуть слова с буквосочетаниями':'+ Знакомые слова с подсказкой учителя'}</button><p class="muted">Основной шаг: am / at / mat / ten. Name / meet / tea / please / repeat доступны по кнопке выше.</p></div><div class="phonics">`);
  if(word==='name')html=html.replace('aria-label="Выделить часть e">e</button>','aria-label="Конечная e: без отдельного звука">e<small class="silent-note">без звука</small></button>');
 }
 if(key==='exit')html=html.replace('Понять и выполнить восемь команд','Самостоятельно выполнить четыре команды').replace('Сегодня я могу…','Что у меня получилось?');
 return html;
};
const expeditionBind=bind;
bind=function(){const key=routes[page].key;
 // На этапе обучения вежливым словам ещё нет кнопок игры.
 if(key==='polite'&&politeTeach){const actual=page;try{page=0;expeditionBind()}finally{page=actual}document.querySelectorAll('[data-say]').forEach(b=>b.onclick=()=>speak(b.dataset.say))}else expeditionBind();
 document.querySelectorAll('[data-commandpage]').forEach(b=>b.onclick=()=>{commandPage=+b.dataset.commandpage;render()});
 if(key==='reading'){$('#readingExtension').onclick=()=>{expandedReading=!expandedReading;if(!expandedReading&&lessonReadingWords[word].group==='known'){word='am';scan=0;joined=false;showReadingMeaning=false}render()};}
 if(key==='polite'){
  $('#courtesyLearn').onclick=()=>{politeTeach=true;render()};$('#courtesyPractise').onclick=()=>{politeTeach=false;render()};
  if(politeTeach)$('#courtesyStart').onclick=()=>{politeTeach=false;render()};
 }
};
const expeditionRender=render;
render=function(){expeditionRender();const key=routes[page].key;
 const progress=[['intro','phrases','commands','match'],['reading','builder','detective'],['pause','numbers','bingo'],['polite','missions','dialogue'],['quiz','memory','ee','exit','home']];
 const group=progress.findIndex(g=>g.includes(key));const names=['Вспоминаем и действуем','Мастерская чтения','Числовая станция','Общаемся и выполняем','Проверяем и закрепляем'];
 const ribbon='<div class="expedition-ribbon"><span class="station-marker">'+String(group+1).padStart(2,'0')+'</span><div><span class="eyebrow">СТАНЦИЯ ЭКСПЕДИЦИИ</span><strong>'+names[group]+'</strong></div><span class="route-kind">'+(['memory','ee'].includes(key)?'Бонус по готовности':'Основной маршрут')+'</span></div>';
 $('#content').innerHTML=ribbon+$('#content').innerHTML;
 // После обновления разметки повторно привязываем действия.
 bind();
 if(key==='reading')notes.innerHTML+='<div class="note"><b>Последовательность:</b> короткие гласные — обязательная практика; пять знакомых слов — узнавание и объяснение с учителем. Не проверяйте все пять способов чтения как усвоенное правило на первом уроке.</div>';
 if(key==='polite')notes.innerHTML+='<div class="note"><b>Новый рисунок:</b> просьба → благодарность → извинение. Сначала дети описывают ситуацию по-русски, вы даёте английское слово. Затем переходят к самостоятельному выбору.</div>';
};
render();
