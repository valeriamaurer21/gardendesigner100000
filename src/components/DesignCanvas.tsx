import { useRef, useState, useCallback, useEffect } from 'react';
import { Trash2, RotateCw, Maximize2, Download, Layers } from 'lucide-react';
import type { Plant } from '@/data/plants';
import PlantSvg from './PlantSvg';

export interface CanvasPlant {
  id: string;
  plantId: string;
  name: string;
  iconType: Plant['iconType'];
  foliage: string;
  bloom?: string;
  altText: string;
  image?: string;
  x: number;
  y: number;
  size: number;
  rotation: number;
  flipped: boolean;
}

interface DesignCanvasProps {
  plants: CanvasPlant[];
  setPlants: React.Dispatch<React.SetStateAction<CanvasPlant[]>>;
  onRemove: (id: string) => void;
  selectedId: string | null;
  setSelectedId: (id: string | null) => void;
  addPlantToCenter: (plant: Plant) => void;
}

type DragState = {
  id: string;
  startX: number;
  startY: number;
  plantX: number;
  plantY: number;
  mode: 'move' | 'resize' | 'rotate';
} | null;

export default function DesignCanvas({
  plants,
  setPlants,
  onRemove,
  selectedId,
  setSelectedId,
  addPlantToCenter,
}: DesignCanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [dragState, setDragState] = useState<DragState>(null);
  const [bgImage, setBgImage] = useState<string | null>(null);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => setBgImage(e.target?.result as string);
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const plantJson = e.dataTransfer.getData('application/plant');
    if (!plantJson || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const plant = JSON.parse(plantJson) as Plant;
    const newPlant: CanvasPlant = {
      id: `${plant.id}-${Date.now()}`,
      plantId: plant.id,
      name: plant.name,
      iconType: plant.iconType,
      foliage: plant.foliage,
      bloom: plant.bloom,
      altText: plant.altText,
      image: plant.image,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      size: 80,
      rotation: 0,
      flipped: false,
    };
    setPlants((prev) => [...prev, newPlant]);
    setSelectedId(newPlant.id);
  }, [setPlants, setSelectedId]);

  const startDrag = (e: React.PointerEvent, id: string, mode: 'move' | 'resize' | 'rotate') => {
    e.stopPropagation();
    e.preventDefault();
    const plant = plants.find((p) => p.id === id);
    if (!plant) return;
    setSelectedId(id);
    setDragState({
      id,
      startX: e.clientX,
      startY: e.clientY,
      plantX: plant.x,
      plantY: plant.y,
      mode,
    });
  };

  useEffect(() => {
    if (!dragState) return;
    const handleMove = (e: PointerEvent) => {
      const dx = e.clientX - dragState.startX;
      const dy = e.clientY - dragState.startY;
      setPlants((prev) =>
        prev.map((p) => {
          if (p.id !== dragState.id) return p;
          if (dragState.mode === 'move') {
            return { ...p, x: dragState.plantX + dx, y: dragState.plantY + dy };
          }
          if (dragState.mode === 'resize') {
            const dist = Math.sqrt(dx * dx + dy * dy);
            const sign = dx + dy > 0 ? 1 : -1;
            return { ...p, size: Math.max(30, Math.min(400, p.size + sign * dist * 0.5)) };
          }
          if (dragState.mode === 'rotate') {
            const angle = Math.atan2(dy, dx) * (180 / Math.PI);
            return { ...p, rotation: p.rotation + angle * 0.5 };
          }
          return p;
        })
      );
    };
    const handleUp = () => setDragState(null);
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [dragState, setPlants]);
  useEffect(() => {
  if (!selectedId) return;
  const el = canvasRef.current?.querySelector<HTMLElement>(`[data-plant-id="${selectedId}"]`);
  el?.focus();
  }, [selectedId]);
  const selected = plants.find((p) => p.id === selectedId);

  const exportImage = () => {
    const svg = canvasRef.current;
    if (!svg) return;
    const canvas = document.createElement('canvas');
    const rect = svg.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const c = ctx;
    const canvasEl = svg;

    if (bgImage) {
      const img = new Image();
      img.onload = () => {
        c.drawImage(img, 0, 0, canvas.width, canvas.height);
        drawPlants();
      };
      img.src = bgImage;
    } else {
      c.fillStyle = '#e8eef5';
      c.fillRect(0, 0, canvas.width, canvas.height);
      drawPlants();
    }

    function drawPlants() {
      let loaded = 0;
      const total = plants.length;
      if (total === 0) {
        triggerDownload();
        return;
      }
      plants.forEach((p) => {
        const svgEl = canvasEl.querySelector(`[data-plant-id="${p.id}"] svg`);
        if (!svgEl) {
          loaded++;
          if (loaded === total) triggerDownload();
          return;
        }
        const svgStr = new XMLSerializer().serializeToString(svgEl);
        const img = new Image();
        const blob = new Blob([svgStr], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        img.onload = () => {
          c.save();
          c.translate(p.x, p.y);
          c.rotate((p.rotation * Math.PI) / 180);
          if (p.flipped) c.scale(-1, 1);
          const w = p.size;
          const h = p.size;
          c.drawImage(img, -w / 2, -h / 2, w, h);
          c.restore();
          URL.revokeObjectURL(url);
          loaded++;
          if (loaded === total) triggerDownload();
        };
        img.onerror = () => {
          URL.revokeObjectURL(url);
          loaded++;
          if (loaded === total) triggerDownload();
        };
        img.src = url;
      });
    }

    function triggerDownload() {
      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'my-coloradoscape.png';
        a.click();
        URL.revokeObjectURL(url);
      });
    }
  };

  return (
    <div className="flex flex-col h-full min-h-[50vh] lg:min-h-0">
      <nav className="flex items-center gap-2 px-4 py-2 bg-white border-b border-gray-200 flex-wrap" aria-label="Canvas tools">
        <label className="cursor-pointer">
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
            aria-label="Upload a photo of your yard"
          />
          <span className="ada-btn">
            <Layers className="w-4 h-4" aria-hidden="true" />
            Upload Yard Photo
          </span>
        </label>
        <button
          onClick={exportImage}
          disabled={plants.length === 0}
          className="ada-btn"
          aria-label="Export your design as an image"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          Export Design
        </button>
        {bgImage && (
          <button
            onClick={() => setBgImage(null)}
            className="ada-btn"
            aria-label="Remove background photo"
          >
            Remove Photo
          </button>
        )}
      </nav>
      <div
        ref={canvasRef}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => setSelectedId(null)}
        className="relative flex-1 overflow-hidden bg-gray-100"
        role="application"
        aria-label="Design canvas - select plants here to create your landscape design"
        style={{
          backgroundImage: bgImage ? `url(${bgImage})` : 'none',
          backgroundColor: bgImage ? undefined : '#e8eaed',
          backgroundSize: bgImage ? 'contain' : undefined,
          backgroundRepeat: bgImage ? 'no-repeat' : undefined,
          backgroundPosition: bgImage ? 'center' : undefined,
          touchAction: 'none',
        }}
      >
        {!bgImage && plants.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-8">
            <div className="text-center max-w-md px-8 py-10 border-2 border-dashed border-hrw-blue/30 rounded-2xl bg-white/60">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-hrw-blue/10 flex items-center justify-center" aria-hidden="true">
                <Layers className="w-10 h-10 text-hrw-blue" />
              </div>
              <p className="text-hrw-blue-dark text-lg font-bold mb-1">
                Upload a photo of your yard
              </p>
            </div>
          </div>
        )}

        {plants.map((p) => (
          <div
            key={p.id}
            data-plant-id={p.id}
            onPointerDown={(e) => startDrag(e, p.id, 'move')}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedId(p.id);
            }}
            className={`absolute cursor-move select-none transition-shadow focus:outline-none focus:ring-2 focus:ring-hrw-blue focus:ring-offset-2 rounded-lg ${
              selectedId === p.id ? 'z-20' : 'z-10'
            }`}
            style={{
              left: p.x,
              top: p.y,
              transform: `translate(-50%, -50%) rotate(${p.rotation}deg)${p.flipped ? ' scaleX(-1)' : ''}`,
              touchAction: 'none',
            }}
            role="button"
            aria-label={`${p.name} plant. Use arrow keys to move, plus and minus to resize, bracket keys to rotate, delete to remove.`}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Delete' || e.key === 'Backspace') {
                e.preventDefault();
                onRemove(p.id);
                return;
              }
              const step = e.shiftKey ? 10 : 1;
              if (e.key === 'ArrowUp') { e.preventDefault(); setPlants(prev => prev.map(pl => pl.id === p.id ? { ...pl, y: pl.y - step } : pl)); }
              if (e.key === 'ArrowDown') { e.preventDefault(); setPlants(prev => prev.map(pl => pl.id === p.id ? { ...pl, y: pl.y + step } : pl)); }
              if (e.key === 'ArrowLeft') { e.preventDefault(); setPlants(prev => prev.map(pl => pl.id === p.id ? { ...pl, x: pl.x - step } : pl)); }
              if (e.key === 'ArrowRight') { e.preventDefault(); setPlants(prev => prev.map(pl => pl.id === p.id ? { ...pl, x: pl.x + step } : pl)); }
              if (e.key === '+' || e.key === '=') { e.preventDefault(); setPlants(prev => prev.map(pl => pl.id === p.id ? { ...pl, size: Math.min(400, pl.size + 10) } : pl)); }
              if (e.key === '-' || e.key === '_') { e.preventDefault(); setPlants(prev => prev.map(pl => pl.id === p.id ? { ...pl, size: Math.max(30, pl.size - 10) } : pl)); }
              if (e.key === '[') { e.preventDefault(); setPlants(prev => prev.map(pl => pl.id === p.id ? { ...pl, rotation: pl.rotation - 15 } : pl)); }
              if (e.key === ']') { e.preventDefault(); setPlants(prev => prev.map(pl => pl.id === p.id ? { ...pl, rotation: pl.rotation + 15 } : pl)); }
            }}
          >
            <div
              className={`relative rounded-lg ${selectedId === p.id ? 'ring-2 ring-hrw-blue ring-offset-2' : ''}`}
              style={{ width: p.size, height: p.size }}
            >
              <PlantSvg
                iconType={p.iconType}
                foliage={p.foliage}  
                bloom={p.bloom}
                size={p.size}
                className="drop-shadow-lg"
                altText={p.altText}
                image={p.image}
              />
            </div>
          </div>
        ))}

        <div className="absolute bottom-0 left-0 right-0 bg-gray-900/70 text-white text-base px-4 py-3 text-center pointer-events-none" role="status" aria-label="Scale disclaimer">
          Designs made on this site are not to scale. Use for planning purposes only.
        </div>

        {selected && (
          <div
            className="absolute z-30 flex items-center gap-1 bg-white rounded-lg shadow-lg p-1 border border-gray-200"
            role="toolbar"
            aria-label="Selected plant controls"
            style={{
              left: selected.x,
              top: selected.y - selected.size / 2 - 44,
              transform: 'translateX(-50%)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onPointerDown={(e) => startDrag(e, selected.id, 'rotate')}
              className="ada-btn"
              title="Drag to rotate"
              aria-label="Rotate selected plant"
            >
              <RotateCw className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              onPointerDown={(e) => startDrag(e, selected.id, 'resize')}
              className="ada-btn"
              title="Drag to resize"
              aria-label="Resize selected plant"
            >
              <Maximize2 className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              onClick={() => {
                setPlants((prev) =>
                  prev.map((p) => (p.id === selected.id ? { ...p, flipped: !p.flipped } : p))
                );
              }}
              className="ada-btn"
              title="Flip"
              aria-label="Flip selected plant horizontally"
            >
              ⇄
            </button>
            <span className="w-px h-5 bg-gray-200" role="separator" aria-orientation="vertical" />
            <button
              onClick={() => onRemove(selected.id)}
              className="ada-btn"
              title="Delete"
              aria-label="Delete selected plant"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
