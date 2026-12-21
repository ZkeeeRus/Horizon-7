// Prologue: each toy now has its own small interaction, with the same keyboard and touch action.
const roomInit62=initPrologue;
initPrologue=function(){roomInit62();prologueState.items.forEach(o=>{o.steps=0;});};
const roomTrigger62=triggerPrologueItem;
const roomTasks62={board:{verbs:['Поднять скейт','Проверить мотор'],lines:['Скейт поднялся над полом.','Мотор ожил — первая искра!']},ball:{verbs:['Поднять мяч','Подбросить мяч','Поймать мяч'],lines:['Мяч тёплый, словно солнце.','Лови!','Вторая искра вернулась!']},ore:{verbs:['Осмотреть куб','Повернуть куб'],lines:['На грани виден светящийся знак.','Последняя искра найдена!']}};
triggerPrologueItem=function(idx=-1){if(cinema||roomReady)return;const s=prologueState,o=s.items.find(x=>!x.active);if(!o||Math.abs(s.heroX-o.x)>78)return;const task=roomTasks62[o.id];if(!task)return roomTrigger62(idx);o.steps=(o.steps||0)+1;roomTarget=null;showToast(task.lines[o.steps-1]);if(o.steps>=task.verbs.length){roomTrigger62(idx);return;}playChordChime();};
const roomTick62=roomTick;
roomTick=function(dt){roomTick62(dt);const o=prologueState.items.find(x=>!x.active),task=o&&roomTasks62[o.id];if(!roomReady&&task){const verb=task.verbs[o.steps||0];stageBanner.textContent=verb+' · '+((o.steps||0)+1)+'/'+task.verbs.length;$('a2').textContent=verb.toUpperCase();}else if(roomReady)$('a2').textContent='ВОЙТИ';};
