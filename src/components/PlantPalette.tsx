import { Search } from 'lucide-react';
import { CATEGORIES, type Plant, type PlantCategory } from '@/data/plants';
import PlantSvg from './PlantSvg';

interface PlantPaletteProps {
  plants: Plant[];
  filter: PlantCategory | 'all';
  setFilter: (f: PlantCategory | 'all') => void;
  search: string;
  setSearch: (s: string) => void;
  onAddPlant: (plant: Plant) => void;
}

export default function PlantPalette({ plants, filter, setFilter, search, setSearch, onAddPlant }: PlantPaletteProps) {
  const filtered = plants.filter((p) => {
    const matchesCategory = filter === 'all' || p.category === filter;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.scientificName.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="flex flex-col bg-white" aria-label="Plant selection palette">
      <div className="p-3 border-b border-gray-200">
        <label htmlFor="plant-search" className="sr-only">Search plants</label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" aria-hidden="true" />
          <input
            id="plant-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search plants..."
            aria-label="Search plants by name"
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-hrw-blue focus:border-transparent"
          />
        </div>
      </div>

      <fieldset className="p-3 border-b border-gray-200" aria-label="Filter plants by category">
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setFilter('all')}
            className="ada-btn"
            aria-pressed={filter === 'all'}
          >
            All
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className="ada-btn"
              aria-pressed={filter === cat.id}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </fieldset>

      <ul className="overflow-y-auto p-3 max-h-[300px] lg:max-h-[400px] grid grid-cols-2 gap-2" aria-label="Available plants">
        {filtered.length === 0 ? (
          <li className="text-center text-gray-400 text-sm py-8 col-span-2" role="status">No plants found</li>
        ) : (
          filtered.map((plant) => (
              <li
                key={plant.id}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('application/plant', JSON.stringify(plant));
                  e.dataTransfer.effectAllowed = 'copy';
                }}
                onClick={() => onAddPlant(plant)}
                className="group cursor-grab active:cursor-grabbing rounded-lg border-2 border-hrw-blue-dark bg-white hover:bg-hrw-blue-dark transition-all p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-hrw-blue focus-visible:ring-offset-2 list-none"
                aria-label={`${plant.name}, ${plant.scientificName}. Tap to add to your design.`}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onAddPlant(plant);
                  }
                }}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 flex items-center justify-center group-hover:scale-110 transition-transform" aria-hidden="true">
                    <PlantSvg
                      iconType={plant.iconType}
                      foliage={plant.foliage}
                      bloom={plant.bloom}
                      size={64}
                      altText={plant.altText}
                      image={plant.image}
                    />
                  </div>
                  <p className="mt-1 text-xs font-semibold text-gray-800 group-hover:text-white leading-tight">{plant.name}</p>
                  <p className="text-[10px] text-gray-400 group-hover:text-gray-300 italic leading-tight">{plant.scientificName}</p>
                </div>
              </li>
            ))
        )}
      </ul>

      <div className="p-3 border-t border-gray-200 bg-gray-50">
        <p className="text-xs text-gray-400 text-center" aria-hidden="true">
          Select plants to add to your yard photo
        </p>
      </div>
    </section>
  );
}
