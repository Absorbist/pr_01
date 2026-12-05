'use strict';
// Сохраняем положение после всего цикла перерисовки, включая оформление.
const renderBeforeViewport=render;
let viewportPage=page;
render=function(){
 const samePage=viewportPage===page;
 const x=Number(window.scrollX)||0,y=Number(window.scrollY)||0;
 const nav=$('#nav'),navTop=nav?nav.scrollTop:0,navLeft=nav?nav.scrollLeft:0;
 renderBeforeViewport();
 if(nav){nav.scrollTop=navTop;nav.scrollLeft=navLeft;}
 if(samePage)window.scrollTo({left:x,top:y,behavior:'instant'});
 viewportPage=page;
};
