import { useState, useMemo } from 'react';
import { Maximize2, Info } from 'lucide-react';
import type { ArchitectureDiagramData, ProjectDiagramNode } from '../../types/portfolio';

interface ArchitectureDiagramProps {
  data: ArchitectureDiagramData;
  onExpand?: () => void;
  compact?: boolean;
}

const LAYER_STYLES: Record<
  ProjectDiagramNode['layer'],
  { fill: string; stroke: string; labelColor: string }
> = {
  source: { fill: '#0F223A', stroke: 'rgba(150,190,230,0.32)', labelColor: '#EAF2FA' },
  transport: { fill: '#122945', stroke: 'rgba(85,189,246,0.45)', labelColor: '#EAF2FA' },
  core: { fill: '#143052', stroke: '#398BFA', labelColor: '#EAF2FA' },
  store: { fill: '#0C1E33', stroke: 'rgba(72,201,154,0.45)', labelColor: '#EAF2FA' },
  external: { fill: '#13243A', stroke: 'rgba(242,185,104,0.48)', labelColor: '#EAF2FA' },
  boundary: { fill: '#162640', stroke: 'rgba(85,189,246,0.4)', labelColor: '#EAF2FA' },
};

export function ArchitectureDiagram({ data, onExpand, compact = false }: ArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(data.nodes[0]?.id ?? '');

  const nodeMap = useMemo(() => {
    const map = new Map<string, ProjectDiagramNode>();
    for (const n of data.nodes) map.set(n.id, n);
    return map;
  }, [data.nodes]);

  const selectedNode = nodeMap.get(selectedId) ?? data.nodes[0];

  const getEdgePoints = (from: ProjectDiagramNode, to: ProjectDiagramNode) => {
    const fcx = from.x + from.width / 2;
    const fcy = from.y + from.height / 2;
    const tcx = to.x + to.width / 2;
    const tcy = to.y + to.height / 2;
    const dx = tcx - fcx;
    const dy = tcy - fcy;

    if (Math.abs(dx) >= Math.abs(dy)) {
      const startX = dx >= 0 ? from.x + from.width : from.x;
      const endX = dx >= 0 ? to.x : to.x + to.width;
      return { x1: startX, y1: fcy, x2: endX, y2: tcy };
    }
    const startY = dy >= 0 ? from.y + from.height : from.y;
    const endY = dy >= 0 ? to.y : to.y + to.height;
    return { x1: fcx, y1: startY, x2: tcx, y2: endY };
  };

  return (
    <div className="surface-panel overflow-hidden">
      <div className="px-5 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-display text-base md:text-lg font-semibold text-[var(--text-primary)] truncate">
            {data.title}
          </h3>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">{data.caption}</p>
        </div>
        {onExpand && (
          <button
            type="button"
            onClick={onExpand}
            className="btn-secondary !py-1.5 !px-3 !text-xs shrink-0"
            aria-label={`Open ${data.title} in fullscreen viewer`}
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Expand</span>
          </button>
        )}
      </div>

      <div className="bg-[#060E1B] engineering-grid-dense p-4 md:p-6 overflow-x-auto">
        <svg
          viewBox={data.viewBox}
          className={`w-full h-auto ${compact ? 'min-w-[600px]' : 'min-w-[680px]'}`}
          role="img"
          aria-label={data.title}
        >
          <defs>
            <marker
              id={`arrow-${data.id}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="rgba(85, 189, 246, 0.72)" />
            </marker>
          </defs>

          {/* Zone backgrounds */}
          {data.zoneLabels?.map((zone) => (
            <g key={zone.text}>
              <rect
                x={zone.x}
                y={zone.y}
                width={zone.width}
                height={zone.height}
                rx={10}
                fill="rgba(16, 34, 57, 0.35)"
                stroke="rgba(150, 190, 230, 0.14)"
                strokeDasharray="4 4"
              />
              <text
                x={zone.x + 12}
                y={zone.y + 20}
                fill="#70869F"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="0.04em"
              >
                {zone.text}
              </text>
            </g>
          ))}

          {/* Edges */}
          {data.edges.map((edge, idx) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;
            const { x1, y1, x2, y2 } = getEdgePoints(from, to);
            const isHighlighted = edge.from === selectedId || edge.to === selectedId;
            const mx = (x1 + x2) / 2;
            const my = (y1 + y2) / 2;

            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={isHighlighted ? '#55BDF6' : 'rgba(150, 190, 230, 0.3)'}
                  strokeWidth={isHighlighted ? 2 : 1.3}
                  strokeDasharray={edge.dashed ? '5 4' : undefined}
                  markerEnd={`url(#arrow-${data.id})`}
                  style={{ transition: 'stroke 180ms ease, stroke-width 180ms ease' }}
                />
                {edge.label && (
                  <g>
                    <rect
                      x={mx - edge.label.length * 3.4 - 6}
                      y={my - 9}
                      width={edge.label.length * 6.8 + 12}
                      height={18}
                      rx={4}
                      fill="#07111F"
                      stroke="rgba(150,190,230,0.16)"
                    />
                    <text
                      x={mx}
                      y={my + 3.5}
                      textAnchor="middle"
                      fill={isHighlighted ? '#55BDF6' : '#A4B5C8'}
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {edge.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {data.nodes.map((node) => {
            const style = LAYER_STYLES[node.layer];
            const isSelected = node.id === selectedId;

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.label}${node.sublabel ? ` — ${node.sublabel}` : ''}`}
                aria-pressed={isSelected}
                onClick={() => setSelectedId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.width}
                  height={node.height}
                  rx={8}
                  fill={isSelected ? '#173659' : style.fill}
                  stroke={isSelected ? '#55BDF6' : style.stroke}
                  strokeWidth={isSelected ? 2 : 1.2}
                  style={{ transition: 'fill 160ms ease, stroke 160ms ease' }}
                />
                <text
                  x={node.x + node.width / 2}
                  y={node.y + (node.sublabel ? node.height / 2 - 4 : node.height / 2 + 4)}
                  textAnchor="middle"
                  fill={style.labelColor}
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="Manrope, Inter, sans-serif"
                >
                  {node.label}
                </text>
                {node.sublabel && (
                  <text
                    x={node.x + node.width / 2}
                    y={node.y + node.height / 2 + 13}
                    textAnchor="middle"
                    fill="#A4B5C8"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {node.sublabel}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected node details bar */}
      {selectedNode && (
        <div className="px-5 py-4 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <Info className="w-4 h-4 text-[var(--accent-secondary)] mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display font-semibold text-sm text-[var(--text-primary)]">
                  {selectedNode.label}
                </span>
                {selectedNode.protocols && selectedNode.protocols.length > 0 && (
                  <span className="text-xs font-mono text-[var(--text-muted)]">
                    · {selectedNode.protocols.join(' / ')}
                  </span>
                )}
              </div>
              <p className="text-sm text-[var(--text-secondary)] mt-1 leading-relaxed max-w-2xl">
                {selectedNode.details}
              </p>
            </div>
          </div>
          <span className="text-[11px] font-mono text-[var(--text-muted)] shrink-0">
            Interactive node
          </span>
        </div>
      )}
    </div>
  );
}
