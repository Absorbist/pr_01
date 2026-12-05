'use strict';
audioMap['How are you?']='how_are_you.mp3';
audioMap['I’m fine']='im_fine.mp3';
audioMap['See you tomorrow!']='see_you_tomorrow.mp3';
let phraseTranslations=true;
const openingPhrases=[
 ['How are you?','Как дела?','How are you?'],
 ['I’m fine, thanks.','У меня всё хорошо, спасибо.','I’m fine'],
 ['And you?','А у тебя?','And you?'],
 ['See you tomorrow!','Увидимся завтра!','See you tomorrow!']
];
function openingPhraseCards(){return `<div class="opening-phrases">${openingPhrases.map(([phrase,ru,audio],i)=>`<article class="card"><span class="eyebrow">${['СПРАШИВАЮ','ОТВЕЧАЮ','СПРАШИВАЮ В ОТВЕТ','ПРОЩАЮСЬ'][i]}</span><h3>${phrase}</h3>${phraseTranslations?`<p class="translation">${ru}</p>`:''}<div class="card-actions">${sound(audio,i===1?'I’m fine':'Послушать')}${i===1?sound('thanks','thanks'):''}</div>${i===2?'<p class="muted">Голос браузера или образец учителя.</p>':''}</article>`).join('')}</div>`}
const greetingsScreen=getScreen;
getScreen=function(){let html=greetingsScreen();const key=routes[page].key;
 if(key==='intro'){const cut=html.indexOf('<div class="grid three space">');if(cut>=0)html=html.slice(0,cut);return html+`<section class="opening-preview"><span class="eyebrow">СЕГОДНЯ ДОБАВИМ В НАШ РАЗГОВОР</span>${openingPhraseCards()}<button class="primary" id="toNewPhrases">Попробуем в диалоге →</button></section>`}
 if(key==='phrases')return heading('НОВЫЕ ФРАЗЫ','Продолжим знакомство','Сначала послушай и пойми. Затем попробуй ответить соседу.')+`<div class="row space"><button id="togglePhraseTranslations">${phraseTranslations?'Скрыть перевод':'Показать перевод'}</button><a href="phrase-cards.html" target="_blank">Карточки новых фраз ↗</a></div>`+openingPhraseCards()+`<div class="task-panel space"><span class="eyebrow">СНАЧАЛА С УЧИТЕЛЕМ · ЗАТЕМ В ПАРЕ</span><div class="dialogue space"><div class="speech"><small>A</small>Hi! How are you?</div><div class="speech"><small>B</small>I’m fine, thanks. And you?</div><div class="speech"><small>A</small>I’m fine, thanks.</div></div><p class="muted">На прощание, если встретитесь завтра: <b>See you tomorrow!</b> Если следующая встреча не завтра, разыграйте воображаемую ситуацию.</p></div><details class="word-bank"><summary>Быстро повторить уже знакомые фразы</summary>${html}</details>`;
 return html;
};
const greetingsBind=bind;
bind=function(){greetingsBind();if(routes[page].key==='intro')$('#toNewPhrases').onclick=()=>go(1);if(routes[page].key==='phrases')$('#togglePhraseTranslations').onclick=()=>{phraseTranslations=!phraseTranslations;render()}};
stages[1][0]='New phrases';stages[1][1]='Новые фразы';
const greetingsRender=render;
render=function(){greetingsRender();if(['intro','phrases'].includes(routes[page].key))notes.innerHTML='<div class="note"><h3>Новые фразы в начале урока</h3><p>На два первых экрана вместе отведено 6 минут. Hello / I’m / My name is / What’s your name / Nice to meet you уже знакомы: повторяем только при необходимости.</p><p>Новые речевые блоки: How are you? — I’m fine, thanks. — And you? — See you tomorrow! Сначала объясните ситуацию, затем покажите обмен репликами и дайте детям поменяться ролями. Не требуйте чтения каждого слова по правилам: это первичное устное освоение фраз.</p><p>Для I’m fine и thanks есть отдельные записи: две кнопки намеренно подписаны частями фразы. Для And you нет MP3 — используется голос браузера с отметкой или ваш образец. В See you tomorrow акцентируйте значение «завтра», не обещая детям неверную дату следующего занятия.</p><p>Если времени мало, активно закрепите How are you? / I’m fine, thanks. Остальные две реплики пока узнаём по ситуации.</p></div>'};
render();
