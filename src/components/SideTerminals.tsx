import React, { useEffect, useRef } from 'react';

/**
 * SideTerminals
 * Fixed lateral ASCII code streams running on widescreen desktop viewports,
 * mirroring the CRT terminal ambiance of tailord.design.
 */
export const SideTerminals: React.FC = () => {
  const leftCanvasRef = useRef<HTMLCanvasElement>(null);
  const rightCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const leftCanvas = leftCanvasRef.current;
    const rightCanvas = rightCanvasRef.current;
    if (!leftCanvas || !rightCanvas) return;

    const leftCtx = leftCanvas.getContext('2d');
    const rightCtx = rightCanvas.getContext('2d');
    if (!leftCtx || !rightCtx) return;

    const width = 160;
    const height = (leftCanvas.height = rightCanvas.height = window.innerHeight);
    leftCanvas.width = rightCanvas.width = width;

    const codeLines = [
      '0x7FFC4A90: mov rax, [rbp-0x18]',
      'CALL gram_os_scheduler_yield',
      'PTR_MAP: 0x00401000..0x00405000',
      'AI_TOKENIZER: BPE_ENCODE_CHUNK',
      'PERPLEXITY: exp(cross_entropy)',
      'GLOVE_ECOMMERCE: INV_SYNC_OK',
      'SOCKET: tcp://127.0.0.1:5173',
      'CRT_FILTER: COLOR_BURST_OK',
      'O_STAR_EMBLEM: 4_POINT_POLYGON',
      '0x7FFC4AA8: test rdi, rdi',
      'JNZ 0x0040182C',
      'STATUS: 200 OK (STABLE)',
      'IO_TELEMETRY: SENSOR_HYSTERESIS',
      'R15_T041..T050: ALL_TESTS_PASS',
      'SYS_MEM: 6442450944 BYTES FREE',
      'CLOCK: 2026.12.01_UTC'
    ];

    let lineOffset = 0;
    let animId: number;

    const render = () => {
      lineOffset += 0.4;
      leftCtx.clearRect(0, 0, width, height);
      rightCtx.clearRect(0, 0, width, height);

      leftCtx.font = '10px "IBM Plex Mono", monospace';
      rightCtx.font = '10px "IBM Plex Mono", monospace';

      const lineHeight = 16;
      const total = Math.ceil(height / lineHeight) + 2;

      for (let i = -1; i < total; i++) {
        const y = i * lineHeight - (lineOffset % lineHeight);
        const idx = Math.abs((Math.floor(lineOffset / lineHeight) + i) % codeLines.length);
        const text = codeLines[idx];

        // Left canvas
        leftCtx.fillStyle = 'rgba(126, 172, 129, 0.22)';
        leftCtx.fillText(text, 10, y);

        // Right canvas (slightly different color & offset)
        rightCtx.fillStyle = 'rgba(187, 123, 252, 0.2)';
        rightCtx.fillText(text, 10, y);
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="fixed inset-y-0 inset-x-0 pointer-events-none z-0 hidden 2xl:block opacity-75">
      {/* Left Stream */}
      <canvas
        ref={leftCanvasRef}
        className="absolute left-2 top-0 bottom-0 w-40 h-full blur-[0.6px]"
      />
      {/* Right Stream */}
      <canvas
        ref={rightCanvasRef}
        className="absolute right-2 top-0 bottom-0 w-40 h-full blur-[0.6px] -scale-x-100"
      />
    </div>
  );
};
