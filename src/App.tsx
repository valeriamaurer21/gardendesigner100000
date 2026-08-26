import { useState, useCallback } from 'react';
import { Upload, MousePointer2, Download, Info, X, ChevronDown, ChevronUp, Image as ImageIcon } from 'lucide-react';
import { PLANTS, type PlantCategory, type Plant } from '@/data/plants';
import DesignCanvas, { type CanvasPlant } from '@/components/DesignCanvas';
import PlantPalette from '@/components/PlantPalette';

export default function App() {
  const [plants, setPlants] = useState<CanvasPlant[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<PlantCategory | 'all'>('all');
  const [search, setSearch] = useState('');
  const [showInstructions, setShowInstructions] = useState(true);
  const [showCredits, setShowCredits] = useState(false);

  const removePlant = (id: string) => {
    setPlants((prev) => prev.filter((p) => p.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  const addPlantToCenter = useCallback((plant: Plant) => {
    const newPlant: CanvasPlant = {
      id: `${plant.id}-${Date.now()}`,
      plantId: plant.id,
      name: plant.name,
      iconType: plant.iconType,
      foliage: plant.foliage,
      bloom: plant.bloom,
      altText: plant.altText,
      image: plant.image,
      x: 200,
      y: 200,
      size: 80,
      rotation: 0,
      flipped: false,
    };
    setPlants((prev) => [...prev, newPlant]);
    setSelectedId(newPlant.id);
  }, [setPlants, setSelectedId]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      <a
        href="#main-canvas"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-hrw-blue focus:text-white focus:rounded-md focus:shadow-lg"
      >
        Skip to main content
      </a>

      <header className="bg-white shadow-md z-30">
        <div className="px-4 lg:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/hrlogo.png"
              alt="Highlands Ranch Water logo"
              className="h-12 lg:h-14 w-auto"
              style={{ objectFit: 'contain' }}
            />
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-tight text-hrw-blue">ColoradoScape Designer</h1>
          </div>
          <button
            onClick={() => setShowInstructions(!showInstructions)}
            className="ada-btn"
            aria-expanded={showInstructions}
            aria-controls="instructions-banner"
            aria-label="How to use this tool"
          >
            <Info className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">How to Use</span>
          </button>
        </div>

        {showInstructions && (
          <section
            id="instructions-banner"
            className="border-t border-white/10 bg-hrw-blue-dark animate-slide-up"
            aria-label="How to use instructions"
          >
            <div className="px-4 lg:px-6 py-3">
              <div className="flex items-start gap-4">
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="flex items-start gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0" aria-hidden="true">
                      <Upload className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">1. Upload Your Photo</p>
                      <p className="text-xs text-white">Select "Upload Yard Photo" to add a picture of your lawn or yard.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0" aria-hidden="true">
                      <MousePointer2 className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">2. Add Plants</p>
                      <p className="text-xs text-white">In the plant selector, filter by category, then select plants to add them to your photo. Resize, rotate, and flip them as needed.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0" aria-hidden="true">
                      <Download className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">3. Export Your Design</p>
                      <p className="text-xs text-white">Select "Export Design" to download your completed landscape design as an image.</p>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setShowInstructions(false)}
                  className="ada-btn flex-shrink-0"
                  aria-label="Close instructions"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>
        )}
      </header>
      <div className="flex flex-col lg:flex-row">
        <main id="main-canvas" className="flex-1 min-w-0 h-[50vh] lg:h-[calc(100vh-64px)] lg:min-h-[600px]">
          <DesignCanvas
            plants={plants}
            setPlants={setPlants}
            onRemove={removePlant}
            selectedId={selectedId}
            setSelectedId={setSelectedId}
            addPlantToCenter={addPlantToCenter}
          />
        </main>

        <aside
          className="w-full lg:w-[340px] flex-shrink-0 border-t lg:border-t-0 lg:border-l border-gray-200 bg-gray-50"
          aria-label="Plant selector"
        >
          <PlantPalette
            plants={PLANTS}
            filter={filter}
            setFilter={setFilter}
            search={search}
            setSearch={setSearch}
            onAddPlant={addPlantToCenter}
          />

          <div className="p-4 border-t border-gray-200">
            <div className="bg-hrw-gold/10 border border-hrw-gold/30 rounded-lg p-3" role="status">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-hrw-gold-dark">Rebate eligibility:</strong> Plant coverage must reach 75% at maturity to 
                qualify for Highlands Ranch Water turf replacement rebates.
              </p>
            </div>
          </div>

          <div className="p-4 border-t border-gray-200">
            <button
              onClick={() => setShowCredits(!showCredits)}
              className="ada-btn w-full"
              aria-expanded={showCredits}
              aria-controls="image-credits-content"
            >
              <ImageIcon className="w-4 h-4" aria-hidden="true" />
              Image Credits
              {showCredits ? <ChevronUp className="w-4 h-4" aria-hidden="true" /> : <ChevronDown className="w-4 h-4" aria-hidden="true" />}
            </button>
            {showCredits && (
              <div id="image-credits-content" className="mt-3 bg-white border border-gray-200 rounded-lg p-4 animate-slide-up" role="region" aria-label="Image credits">
                <ul className="space-y-2 text-sm text-gray-600" role="list">
                  <li><strong>Neptune</strong> - Missouri Gardens</li>
                  <li><strong>Saturn</strong> - Plant Select</li>
                  <li><strong>Mars</strong> - Adobe</li>
                  <li><strong>Venus</strong> - HR Website</li>
                </ul>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
