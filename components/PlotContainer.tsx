
import React, { useEffect, useMemo, useRef } from 'react';
import { Material, CarrierType, DataPoint, InteractionState, MaterialVisibility, CarrierVisibility } from '../types';
import { generateCurve } from '../services/mobilityData';
import { COLORS } from '../constants';

// Declare plotly globally from script tag
declare const Plotly: any;

interface PlotContainerProps {
  materialVisibility: MaterialVisibility;
  carrierVisibility: CarrierVisibility;
  onInteraction: (state: Partial<InteractionState>) => void;
}

const PlotContainer: React.FC<PlotContainerProps> = ({ 
  materialVisibility, 
  carrierVisibility, 
  onInteraction 
}) => {
  const plotRef = useRef<HTMLDivElement>(null);

  const materials: Material[] = ['Si', 'Ge', 'GaAs'];
  const carriers: CarrierType[] = ['Electron', 'Hole'];

  const allCurves = useMemo(() => {
    const data: any[] = [];
    
    materials.forEach(mat => {
      carriers.forEach(car => {
        const points = generateCurve(mat, car);
        data.push({
          x: points.map(p => p.n),
          y: points.map(p => p.mobility),
          name: `${mat} ${car === 'Electron' ? 'μₙ' : 'μₚ'}`,
          mode: 'lines',
          type: 'scatter',
          line: {
            color: COLORS[mat][car],
            width: 3,
            dash: car === 'Hole' ? 'dash' : 'solid'
          },
          visible: materialVisibility[mat] && carrierVisibility[car] ? true : 'legendonly',
          hovertemplate: 
            `<b>${mat} ${car}</b><br>` +
            `N: %{x:.2e} cm⁻³<br>` +
            `μ: %{y:.1f} cm²/V·s<extra></extra>`,
          customdata: points.map(p => ({ material: p.material, carrier: p.carrier, n: p.n, mobility: p.mobility }))
        });
      });
    });
    return data;
  }, [materialVisibility, carrierVisibility]);

  useEffect(() => {
    if (!plotRef.current) return;

    const isMobile = window.innerWidth < 768;

    const layout = {
      paper_bgcolor: 'rgba(0,0,0,0)',
      plot_bgcolor: 'rgba(0,0,0,0)',
      margin: { 
        t: isMobile ? 30 : 50, 
        r: isMobile ? 20 : 40, 
        b: isMobile ? 50 : 60, 
        l: isMobile ? 50 : 80 
      },
      showlegend: !isMobile,
      legend: {
        font: { color: '#94a3b8', size: 10 },
        bgcolor: 'rgba(15, 23, 42, 0.8)',
        bordercolor: '#334155',
        borderwidth: 1,
        orientation: 'h',
        y: -0.2
      },
      xaxis: {
        type: 'log',
        title: { 
          text: isMobile ? 'N (cm⁻³)' : 'Impurity Concentration (cm⁻³)', 
          font: { color: '#cbd5e1', size: isMobile ? 12 : 14 } 
        },
        tickfont: { color: '#94a3b8', size: 10 },
        gridcolor: '#1e293b',
        zerolinecolor: '#334155',
        showline: true,
        linecolor: '#475569'
      },
      yaxis: {
        type: 'log',
        title: { 
          text: isMobile ? 'μ (cm²/Vs)' : 'Mobility (cm²/V·s)', 
          font: { color: '#cbd5e1', size: isMobile ? 12 : 14 } 
        },
        tickfont: { color: '#94a3b8', size: 10 },
        gridcolor: '#1e293b',
        zerolinecolor: '#334155',
        showline: true,
        linecolor: '#475569'
      },
      hovermode: 'closest',
      hoverlabel: {
        bgcolor: '#1e293b',
        bordercolor: '#475569',
        font: { color: '#f8fafc', family: 'monospace', size: 12 }
      },
      autosize: true
    };

    const config = {
      responsive: true,
      displaylogo: false,
      modeBarButtonsToRemove: ['select2d', 'lasso2d', 'autoScale2d'],
      displayModeBar: !isMobile,
    };

    Plotly.newPlot(plotRef.current, allCurves, layout, config);

    const handleHover = (event: any) => {
      if (event.points && event.points[0]) {
        const pt = event.points[0];
        onInteraction({ hovered: pt.customdata });
      }
    };

    const handleUnhover = () => onInteraction({ hovered: null });

    const handleClick = (event: any) => {
       if (event.points && event.points[0]) {
        onInteraction({ selected: event.points[0].customdata });
      }
    };

    // plotRef.current.on('plotly_hover', handleHover);
    // plotRef.current.on('plotly_unhover', handleUnhover);
    // plotRef.current.on('plotly_click', handleClick);
    (plotRef.current as any).on('plotly_hover', handleHover);
    (plotRef.current as any).on('plotly_unhover', handleUnhover);
    (plotRef.current as any).on('plotly_click', handleClick);

    const resizeObserver = new ResizeObserver(() => {
      Plotly.Plots.resize(plotRef.current);
    });
    resizeObserver.observe(plotRef.current);

    return () => {
      if (plotRef.current) {
        // plotRef.current.removeAllListeners?.('plotly_hover');
        // plotRef.current.removeAllListeners?.('plotly_unhover');
        // plotRef.current.removeAllListeners?.('plotly_click');
        (plotRef.current as any).removeAllListeners('plotly_hover');
        (plotRef.current as any).removeAllListeners('plotly_unhover');
        (plotRef.current as any).removeAllListeners('plotly_click');
      }
      resizeObserver.disconnect();
    };
  }, [allCurves]);

  return <div ref={plotRef} className="w-full h-full min-h-[300px]" />;
};

export default PlotContainer;
