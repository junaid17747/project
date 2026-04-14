import { useState, useRef, useEffect } from 'react';
import { MapPin, ZoomIn, ZoomOut, Layers, Navigation } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

export interface MapMarker {
  id: string;
  x: number; // 0-100 percentage
  y: number; // 0-100 percentage
  label: string;
  type: 'active' | 'incoming' | 'completed' | 'volunteer' | 'nearest';
  priority?: 'High' | 'Medium' | 'Low';
  distance?: string;
  category?: string;
}

interface InteractiveMapProps {
  markers?: MapMarker[];
  onMarkerClick?: (marker: MapMarker) => void;
  height?: string;
  showLegend?: boolean;
  title?: string;
  userLocation?: { x: number; y: number };
}

const markerColors: Record<string, string> = {
  active: '#F97316',
  incoming: '#3B82F6',
  completed: '#22C55E',
  volunteer: '#A855F7',
  nearest: '#EF4444',
};

const markerIcons: Record<string, string> = {
  active: '🔧', incoming: '📋', completed: '✅', volunteer: '👤', nearest: '⭐',
};

const priorityColors: Record<string, string> = {
  High: '#EF4444', Medium: '#F59E0B', Low: '#22C55E',
};

export function InteractiveMap({
  markers = [],
  onMarkerClick,
  height = '400px',
  showLegend = true,
  title = 'Live Map',
  userLocation = { x: 50, y: 50 },
}: InteractiveMapProps) {
  const { effectiveTheme } = useTheme();
  const isDark = effectiveTheme === 'dark';
  const [selectedMarker, setSelectedMarker] = useState<MapMarker | null>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [hoveredMarker, setHoveredMarker] = useState<string | null>(null);
  const [showSatellite, setShowSatellite] = useState(false);
  const [pulse, setPulse] = useState(true);
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => setPulse(p => !p), 1500);
    return () => clearInterval(interval);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setOffset({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  };

  const handleMouseUp = () => setIsDragging(false);

  const handleZoomIn = () => setZoom(z => Math.min(z + 0.3, 2.5));
  const handleZoomOut = () => setZoom(z => Math.max(z - 0.3, 0.5));
  const handleReset = () => { setZoom(1); setOffset({ x: 0, y: 0 }); };

  const bgLight = showSatellite ? '#2d4a1e' : '#e8f0e8';
  const bgDark = showSatellite ? '#1a2d10' : '#1e2a1e';
  const roadColor = showSatellite ? '#3a5a1e' : isDark ? '#334155' : '#c8d8c0';
  const buildingColor = showSatellite ? '#4a7a2e' : isDark ? '#1e3a2e' : '#b8d0b0';
  const parkColor = showSatellite ? '#2d6b1a' : isDark ? '#1a3a1a' : '#90c87a';
  const waterColor = showSatellite ? '#1a3d6b' : isDark ? '#1a2d4a' : '#7ab8d8';
  const mapBg = isDark ? bgDark : bgLight;

  // Grid streets
  const streets = [
    // Horizontal
    { x1: 0, y1: 25, x2: 100, y2: 25 },
    { x1: 0, y1: 50, x2: 100, y2: 50 },
    { x1: 0, y1: 75, x2: 100, y2: 75 },
    // Vertical
    { x1: 25, y1: 0, x2: 25, y2: 100 },
    { x1: 50, y1: 0, x2: 50, y2: 100 },
    { x1: 75, y1: 0, x2: 75, y2: 100 },
    // Diagonal roads
    { x1: 0, y1: 0, x2: 40, y2: 40 },
    { x1: 60, y1: 60, x2: 100, y2: 100 },
  ];

  // Buildings/blocks
  const blocks = [
    { x: 5, y: 5, w: 15, h: 15 }, { x: 30, y: 5, w: 12, h: 18 },
    { x: 55, y: 5, w: 14, h: 12 }, { x: 80, y: 8, w: 15, h: 14 },
    { x: 5, y: 30, w: 16, h: 14 }, { x: 30, y: 28, w: 14, h: 18 },
    { x: 55, y: 30, w: 12, h: 14 }, { x: 80, y: 30, w: 15, h: 16 },
    { x: 5, y: 55, w: 14, h: 16 }, { x: 30, y: 55, w: 16, h: 15 },
    { x: 55, y: 55, w: 14, h: 16 }, { x: 80, y: 55, w: 12, h: 14 },
    { x: 5, y: 80, w: 16, h: 14 }, { x: 30, y: 80, w: 14, h: 15 },
    { x: 55, y: 80, w: 16, h: 14 }, { x: 80, y: 80, w: 14, h: 15 },
  ];

  // Parks
  const parks = [
    { x: 42, y: 42, w: 6, h: 6 },
    { x: 18, y: 18, w: 5, h: 5 },
    { x: 70, y: 18, w: 6, h: 5 },
  ];

  // Water body
  const water = { x: 42, y: 8, w: 8, h: 12 };

  const legendItems = [
    { type: 'active', label: 'Active Tasks', color: markerColors.active },
    { type: 'incoming', label: 'Incoming Issues', color: markerColors.incoming },
    { type: 'completed', label: 'Completed', color: markerColors.completed },
    { type: 'nearest', label: 'Nearest Task', color: markerColors.nearest },
    { type: 'volunteer', label: 'Volunteers', color: markerColors.volunteer },
  ];

  return (
    <div className={`rounded-xl overflow-hidden border ${isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'} shadow-lg`}>
      {/* Map Header */}
      <div className={`flex items-center justify-between px-4 py-3 border-b ${isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-100 bg-white'}`}>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className={`text-sm font-medium ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>{title}</span>
          <span className={`text-xs px-2 py-0.5 rounded-full ${isDark ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-500'}`}>
            {markers.length} pins
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSatellite(!showSatellite)}
            className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs transition-colors ${
              showSatellite
                ? 'bg-green-600 text-white'
                : isDark ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Layers className="w-3 h-3" />
            {showSatellite ? 'Satellite' : 'Street'}
          </button>
        </div>
      </div>

      {/* Map Canvas */}
      <div
        ref={mapRef}
        style={{ height, cursor: isDragging ? 'grabbing' : 'grab', overflow: 'hidden', position: 'relative', backgroundColor: mapBg }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {/* Map Content */}
        <div
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            transform: `scale(${zoom}) translate(${offset.x / zoom}px, ${offset.y / zoom}px)`,
            transformOrigin: 'center',
            transition: isDragging ? 'none' : 'transform 0.2s ease',
          }}
        >
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
            {/* Background */}
            <rect width="100" height="100" fill={mapBg} />

            {/* Water */}
            <rect x={water.x} y={water.y} width={water.w} height={water.h} fill={waterColor} rx="1" />
            <text x={water.x + water.w / 2} y={water.y + water.h / 2 + 1.5} textAnchor="middle" fontSize="2.5" fill={isDark ? '#4a8aaa' : '#5a98b8'} fontFamily="sans-serif">Lake</text>

            {/* Parks */}
            {parks.map((p, i) => (
              <rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} fill={parkColor} rx="0.5" />
            ))}

            {/* Streets/Roads */}
            {streets.map((s, i) => (
              <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={roadColor} strokeWidth={i < 6 ? "2" : "1"} />
            ))}

            {/* Buildings */}
            {blocks.map((b, i) => (
              <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} fill={buildingColor} rx="0.3" opacity={showSatellite ? 0.8 : 0.9} />
            ))}

            {/* Street Labels */}
            {!showSatellite && (
              <>
                <text x="50" y="23" textAnchor="middle" fontSize="2.5" fill={isDark ? '#64748b' : '#6b7280'} fontFamily="sans-serif">Main Street</text>
                <text x="50" y="48" textAnchor="middle" fontSize="2.5" fill={isDark ? '#64748b' : '#6b7280'} fontFamily="sans-serif">Market Road</text>
                <text x="50" y="73" textAnchor="middle" fontSize="2.5" fill={isDark ? '#64748b' : '#6b7280'} fontFamily="sans-serif">Park Avenue</text>
              </>
            )}

            {/* Distance circles from user */}
            <circle cx={userLocation.x} cy={userLocation.y} r="10" fill="none" stroke="#3B82F6" strokeWidth="0.3" strokeDasharray="2,2" opacity="0.5" />
            <circle cx={userLocation.x} cy={userLocation.y} r="20" fill="none" stroke="#3B82F6" strokeWidth="0.2" strokeDasharray="2,2" opacity="0.3" />
          </svg>

          {/* User Location Pin */}
          <div
            style={{
              position: 'absolute',
              left: `${userLocation.x}%`,
              top: `${userLocation.y}%`,
              transform: 'translate(-50%, -50%)',
              zIndex: 20,
            }}
          >
            <div className="relative">
              <div
                style={{
                  width: '18px', height: '18px',
                  background: '#3B82F6',
                  borderRadius: '50%',
                  border: '3px solid white',
                  boxShadow: '0 2px 8px rgba(59,130,246,0.6)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  width: '36px', height: '36px',
                  background: 'rgba(59,130,246,0.2)',
                  borderRadius: '50%',
                  top: '50%', left: '50%',
                  transform: 'translate(-50%,-50%)',
                  animation: 'ping 1.5s cubic-bezier(0,0,0.2,1) infinite',
                }}
              />
            </div>
          </div>

          {/* Task Markers */}
          {markers.map((marker) => {
            const color = markerColors[marker.type] || '#6B7280';
            const isSelected = selectedMarker?.id === marker.id;
            const isHovered = hoveredMarker === marker.id;
            const priorityColor = marker.priority ? priorityColors[marker.priority] : color;

            return (
              <div
                key={marker.id}
                style={{
                  position: 'absolute',
                  left: `${marker.x}%`,
                  top: `${marker.y}%`,
                  transform: 'translate(-50%, -100%)',
                  zIndex: isSelected || isHovered ? 30 : 10,
                  cursor: 'pointer',
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedMarker(selectedMarker?.id === marker.id ? null : marker);
                  onMarkerClick?.(marker);
                }}
                onMouseEnter={() => setHoveredMarker(marker.id)}
                onMouseLeave={() => setHoveredMarker(null)}
              >
                {/* Pulse Ring */}
                {marker.type === 'nearest' && (
                  <div
                    style={{
                      position: 'absolute',
                      width: '32px', height: '32px',
                      background: `${color}30`,
                      borderRadius: '50%',
                      top: '-6px', left: '50%',
                      transform: 'translateX(-50%)',
                      animation: `ping ${pulse ? '1s' : '0s'} ease-in-out`,
                    }}
                  />
                )}
                {/* Marker Pin */}
                <div
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    width: isSelected || isHovered ? '36px' : '28px',
                    height: isSelected || isHovered ? '36px' : '28px',
                    background: priorityColor,
                    borderRadius: '50% 50% 50% 0',
                    transform: 'rotate(-45deg)',
                    border: `2px solid white`,
                    boxShadow: `0 3px 10px ${color}60`,
                    transition: 'all 0.2s ease',
                  }}
                >
                  <span
                    style={{
                      transform: 'rotate(45deg)',
                      fontSize: isSelected || isHovered ? '14px' : '11px',
                    }}
                  >
                    {markerIcons[marker.type]}
                  </span>
                </div>

                {/* Tooltip */}
                {(isSelected || isHovered) && (
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '100%',
                      left: '50%',
                      transform: 'translateX(-50%) translateY(-8px)',
                      background: isDark ? '#1e293b' : 'white',
                      border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
                      borderRadius: '8px',
                      padding: '8px 12px',
                      minWidth: '140px',
                      maxWidth: '200px',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
                      zIndex: 50,
                      whiteSpace: 'nowrap',
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <p style={{ fontSize: '11px', fontWeight: 600, color: isDark ? '#e2e8f0' : '#1e293b', marginBottom: '2px', whiteSpace: 'normal' }}>
                      {marker.label}
                    </p>
                    {marker.category && (
                      <span style={{ fontSize: '10px', color: '#3B82F6', background: '#dbeafe', padding: '1px 6px', borderRadius: '4px', display: 'inline-block', marginBottom: '2px' }}>
                        {marker.category}
                      </span>
                    )}
                    {marker.distance && (
                      <p style={{ fontSize: '10px', color: '#3B82F6', display: 'flex', alignItems: 'center', gap: '2px' }}>
                        📍 {marker.distance} away
                      </p>
                    )}
                    {marker.priority && (
                      <p style={{ fontSize: '10px', color: priorityColors[marker.priority] }}>
                        ● {marker.priority} Priority
                      </p>
                    )}
                    {/* Arrow */}
                    <div style={{
                      position: 'absolute',
                      bottom: '-5px', left: '50%',
                      transform: 'translateX(-50%) rotate(45deg)',
                      width: '10px', height: '10px',
                      background: isDark ? '#1e293b' : 'white',
                      border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
                      borderTop: 'none', borderLeft: 'none',
                    }} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Zoom Controls */}
        <div className="absolute top-3 right-3 flex flex-col gap-1 z-20">
          <button
            onClick={handleZoomIn}
            className={`w-8 h-8 flex items-center justify-center rounded-lg shadow-lg transition-colors ${isDark ? 'bg-gray-800 hover:bg-gray-700 text-gray-200 border border-gray-700' : 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-200'}`}
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={handleZoomOut}
            className={`w-8 h-8 flex items-center justify-center rounded-lg shadow-lg transition-colors ${isDark ? 'bg-gray-800 hover:bg-gray-700 text-gray-200 border border-gray-700' : 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-200'}`}
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={handleReset}
            className={`w-8 h-8 flex items-center justify-center rounded-lg shadow-lg transition-colors ${isDark ? 'bg-gray-800 hover:bg-gray-700 text-gray-200 border border-gray-700' : 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-200'}`}
          >
            <Navigation className="w-4 h-4" />
          </button>
        </div>

        {/* Scale indicator */}
        <div className="absolute bottom-3 left-3 z-20">
          <div className={`flex items-center gap-2 px-2 py-1 rounded-lg text-xs ${isDark ? 'bg-gray-800/80 text-gray-400 border border-gray-700' : 'bg-white/80 text-gray-500 border border-gray-200'} backdrop-blur-sm`}>
            <div className="flex items-center gap-1">
              <div className="w-8 h-0.5 bg-current" />
              <span>500m</span>
            </div>
          </div>
        </div>

        {/* Compass */}
        <div className="absolute top-3 left-3 z-20">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${isDark ? 'bg-gray-800/80 text-gray-200 border border-gray-700' : 'bg-white/80 text-gray-700 border border-gray-200'} backdrop-blur-sm shadow-sm`}>
            N
          </div>
        </div>
      </div>

      {/* Legend */}
      {showLegend && (
        <div className={`px-4 py-3 border-t ${isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-100 bg-gray-50'}`}>
          <p className={`text-xs mb-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Legend</p>
          <div className="flex flex-wrap gap-3">
            {legendItems.filter(item => markers.some(m => m.type === item.type)).map((item) => (
              <div key={item.type} className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full" style={{ background: item.color }} />
                <span className={`text-xs ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{item.label}</span>
              </div>
            ))}
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#3B82F6] border-2 border-white" />
              <span className={`text-xs ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Your Location</span>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes ping {
          0% { transform: translateX(-50%) scale(1); opacity: 0.6; }
          80%, 100% { transform: translateX(-50%) scale(2); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
