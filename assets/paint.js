(() => {
  const colors = ['#192943','#566985','#b3c7db','#ffffff','#ad5e40','#eda36a','#ffd098','#fff2c1',
                  '#f44b58','#ff8fb4','#ffb034','#ffdf51','#83d955','#29ac84','#44bfff','#9772ea'];
  const names = ['深蓝','灰蓝','银灰','白色','棕色','驼色','杏色','米色',
                 '珊瑚红','粉红','橙色','金黄','嫩绿','青绿','天蓝','紫罗兰'];
  const initial=[
    '................','................','...........bb...','..........bbbb..',
    '.....1....bbbb..','....121....bb...','...12221........','..1111111.......',
    '..1111111..1....','.111111111121...','.1111111112221..','1111111111122211',
    '0000000000000000','2222222222222222','...222..22222...','................'
  ].join('').split('').map(c=>c==='.'?-1:parseInt(c,16));
  const draft=recall('art');
  let cells=Array.isArray(draft)&&draft.length===256&&draft.every(c=>Number.isInteger(c)&&c>=-1&&c<16)?draft:initial;
  let color=14, pointer=null, last, keyboard=0;
  const history=[];
  const board=$('#board'), ctx=board.getContext('2d');
  function paint(context,grid){
    const size=context.canvas.width/16;
    cells.forEach((value,i)=>{
      const x=i%16*size,y=Math.floor(i/16)*size;
      context.fillStyle=colors[value]||'#ffffff';
      context.fillRect(x,y,size,size);
      if(grid){
        context.strokeStyle='#bccada7f';
        context.strokeRect(x+.5,y+.5,size,size);
      }
    });
    if(grid&&board.matches(':focus-visible')){
      context.strokeStyle=colors[color]||'#152136';
      context.lineWidth=3;
      context.strokeRect(keyboard%16*size+2,Math.floor(keyboard/16)*size+2,size-4,size-4);
      context.lineWidth=1;
    }
  }
  function refresh(){
    paint(ctx,true);
    $('#undo').disabled=!history.length;
    $('#clear').disabled=cells.every(c=>c===-1);
    $('#save-status').textContent=remember('art',cells)?'草稿已保存在此浏览器':'浏览器无法保存草稿，请下载 PNG';
  }
  function snapshot(){
    if(history.length>=80)history.shift();
    history.push(cells.slice());
  }
  function select(i){
    color=i;
    all('.swatch').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===color)));
    $('#eraser').setAttribute('aria-pressed',String(color===-1));
  }
  colors.forEach((hex,i)=>{
    const swatch=document.createElement('button');
    swatch.className='swatch';
    swatch.style.backgroundColor=hex;
    swatch.ariaLabel=swatch.title=names[i];
    swatch.onclick=()=>select(i);
    $('#palette').append(swatch);
  });
  $('#eraser').onclick=()=>select(-1);
  $('#undo').onclick=()=>{if(history.length){cells=history.pop();refresh()}};
  $('#clear').onclick=()=>{snapshot();cells.fill(-1);refresh()};
  $('#save').onclick=()=>{
    const out=document.createElement('canvas');
    out.width=out.height=1024;
    paint(out.getContext('2d'),false);
    const link=document.createElement('a');
    link.download='像素画.png';
    link.href=out.toDataURL('image/png');
    link.click();
  };
  function draw(event){
    const rect=board.getBoundingClientRect();
    const x=Math.floor((event.clientX-rect.left)*16/rect.width);
    const y=Math.floor((event.clientY-rect.top)*16/rect.height);
    if(x<0||x>15||y<0||y>15){last=null;return}
    // Interpolate along fast strokes so no cells are skipped.
    const [px,py]=last||[x,y];
    const n=Math.max(Math.abs(x-px),Math.abs(y-py),1);
    for(let i=1;i<=n;i++){
      const col=Math.round(px+(x-px)*i/n),row=Math.round(py+(y-py)*i/n);
      cells[row*16+col]=color;
    }
    last=[x,y];
    paint(ctx,true);
  }
  board.onpointerdown=e=>{
    if(pointer!==null||e.button!==0)return;
    board.setPointerCapture(e.pointerId);
    pointer=e.pointerId;
    last=null;
    snapshot();
    draw(e);
  };
  board.onpointermove=e=>{if(pointer===e.pointerId)draw(e)};
  board.onlostpointercapture=e=>{
    if(e.pointerId===pointer){pointer=null;refresh()}
  };
  board.onfocus=board.onblur=()=>paint(ctx,true);
  board.onkeydown=e=>{
    const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-16,ArrowDown:16};
    if(e.key in step)keyboard=(keyboard+step[e.key]+256)%256;
    else if(e.key===' '||e.key==='Enter'){
      snapshot();
      cells[keyboard]=color;
      refresh();
    }else return;
    e.preventDefault();
    paint(ctx,true);
  };
  select(color);
  refresh();
})();
