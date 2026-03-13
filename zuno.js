(function(){
  const canvas = document.getElementById('mazeCanvas');
  const panel  = canvas.parentElement;

  function resize(){
    canvas.width  = panel.offsetWidth;
    canvas.height = panel.offsetHeight;
    draw();
  }

  function draw(){
    const W = canvas.width, H = canvas.height;
    const ctx = canvas.getContext('2d');

    // ── Maze background color ──
    ctx.fillStyle = '#ccc8c0';
    ctx.fillRect(0, 0, W, H);

    // ── Maze lines color ──
    ctx.strokeStyle = '#a09b93';
    ctx.lineWidth   = 3;
    ctx.lineCap     = 'round';

    const spacing = 22;
    const amp     = 9;

    // wavy horizontal lines
    for(let row = -1; row * spacing < H + spacing*2; row++){
      const y0 = row * spacing;
      ctx.beginPath();
      for(let x = 0; x <= W; x += 4){
        const noise = Math.sin(x*0.025 + row*1.3)*amp
                    + Math.sin(x*0.011 + row*0.7)*amp*0.6
                    + Math.sin(x*0.047 + row*2.1)*amp*0.3;
        const y = y0 + noise;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // wavy vertical lines
    for(let col = -1; col * spacing < W + spacing*2; col++){
      const x0 = col * spacing;
      ctx.beginPath();
      for(let y = 0; y <= H; y += 4){
        const noise = Math.sin(y*0.025 + col*1.3)*amp
                    + Math.sin(y*0.011 + col*0.7)*amp*0.6
                    + Math.sin(y*0.047 + col*2.1)*amp*0.3;
        const x = x0 + noise;
        y === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }

  window.addEventListener('resize', resize);
  resize();
})();