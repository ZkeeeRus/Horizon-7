const assert=require('node:assert/strict');
h.go('map');const s=h.state();const btn=get('right2');for(const fn of btn.listeners.pointerdown)fn({pointerId:1,preventDefault(){}});assert(h.state().pressed.includes('right'));tick(12);for(const fn of btn.listeners.pointercancel)fn({pointerId:1,preventDefault(){}});assert(!h.state().pressed.includes('right'));console.log('TOUCH RELEASE PASS');
