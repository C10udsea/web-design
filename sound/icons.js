const paths={
 arrow:'M4 12h16m-6-6 6 6-6 6',
 open:'M6 18 18 6M6 6h12v12',
 heart:'M20.3 5.7a5.45 5.45 0 0 0-7.7 0l-.6.7-.7-.7a5.45 5.45 0 0 0-7.7 7.7l8.4 8.1 8.3-8.1a5.45 5.45 0 0 0 0-7.7Z',
 folder:'M2 7V5c0-1 .8-2 2-2h5l3 3h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7Zm1 3h18',
 play:'M6.3 4.1Q6.3 2.8 7.5 3.5L20 11.2q1.3.8 0 1.6L7.5 20.5q-1.2.7-1.2-.6Z',
 pause:'M5 4h5v16H5zM14 4h5v16h-5z',
 skip:'M3 4l12 8-12 8zM16.5 4h3v16h-3z',
 video:'M9 8l6 4-6 4zm-5-4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2Z',
 right:'M9 5l7 7-7 7',
 close:'M5 5l14 14M5 19 19 5',
 list:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 queue:'M3 5h17M3 11h10M3 17h7m6-4 6 4-6 4z',
 sound:'M3 9h4l5-5v16l-5-5H3zM16 8q3 4 0 8m3-11q6 7 0 14',
 mute:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m-6 0 6-6',
 loop:'M16 2l3 3-3 3M19 5H7a5 5 0 0 0-5 5v2m6 4-3 3 3 3m-3-3h12a5 5 0 0 0 5-5v-2',
 shuffle:'M3 6h3c5 0 6 12 11 12h4m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q1-3 4-3h3m-3-3 3 3-3 3',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Zm-2 5.5 5 5',
 expand:'M9 4H4v5M15 4h5v5M4 15v5h5m11-5v5h-5',
 disk:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM6 12a6 6 0 0 1 6-6',
 up:'M5 13l7-7 7 7M12 6v14'
};
function icon(k){
 const solid=['play','pause','skip'].includes(k);
 return `<svg class="icon icon-${k}" aria-hidden="true" viewBox="0 0 24 24" fill="${solid?'currentColor':'none'}" stroke="${solid?'none':'currentColor'}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`;
}
document.querySelectorAll('[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i));
