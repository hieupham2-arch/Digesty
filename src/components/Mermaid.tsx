import React, { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

interface MermaidProps {
  chart: string;
}

mermaid.initialize({
  startOnLoad: true,
  theme: 'forest',
  securityLevel: 'loose',
  fontFamily: 'Inter, system-ui, sans-serif'
});

const Mermaid: React.FC<MermaidProps> = ({ chart }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const renderChart = async () => {
      if (ref.current) {
        const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
        try {
          const { svg } = await mermaid.render(id, chart);
          ref.current.innerHTML = svg;
        } catch (error) {
          console.error('Mermaid render error:', error);
          ref.current.innerHTML = `<pre style="color: red; font-size: 0.8rem;">Mermaid Syntax Error</pre>`;
        }
      }
    };
    renderChart();
  }, [chart]);

  return (
    <div 
      className="mermaid-container my-8 flex justify-center cursor-zoom-in group relative"
      onClick={() => {
        const svg = ref.current?.innerHTML;
        if (svg) {
          window.dispatchEvent(new CustomEvent('zoom-diagram', { detail: { svg, chart } }));
        }
      }}
      title="Click to zoom"
      style={{
        transition: 'transform 0.2s',
      }}
    >
      <div 
        ref={ref} 
        className="group-hover:scale-[1.02] transition-transform duration-200"
      />
      <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 backdrop-blur px-2 py-1 rounded text-[0.6rem] font-bold text-slate-500 border border-slate-200 pointer-events-none">
        CLICK TO ZOOM 🔍
      </div>
    </div>
  );
};

export default Mermaid;
