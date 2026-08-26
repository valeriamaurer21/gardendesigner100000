export type PlantCategory =
  | 'herbaceous-perennials'
  | 'ornamental-grasses'
  | 'vines'
  | 'woody-shrubs'
  | 'evergreen-shrubs'
  | 'ornamental-trees'
  | 'shade-trees'
  | 'evergreen-trees';

export type PlantIconType =
  | 'flower'
  | 'grass'
  | 'vine'
  | 'shrub'
  | 'evergreen-shrub'
  | 'ornamental-tree'
  | 'shade-tree'
  | 'evergreen-tree';

export interface Plant {
  id: string;
  name: string;
  scientificName: string;
  category: PlantCategory;
  iconType: PlantIconType;
  foliage?: string;
  bloom?: string;
  description?: string;
  altText: string;
  image?: string;
}

export const CATEGORIES: { id: PlantCategory; label: string }[] = [
  { id: 'herbaceous-perennials', label: 'Herbaceous & Woody Perennials' },
  { id: 'ornamental-grasses', label: 'Ornamental Grasses' },
  { id: 'vines', label: 'Vines' },
  { id: 'woody-shrubs', label: 'Woody Shrubs' },
  { id: 'evergreen-shrubs', label: 'Evergreen Shrubs' },
  { id: 'ornamental-trees', label: 'Ornamental Trees' },
  { id: 'shade-trees', label: 'Shade Trees' },
  { id: 'evergreen-trees', label: 'Evergreen Trees' },
];

export const PLANTS: Plant[] = [
  // Herbaceous & Woody Perennials
  { id: 'cushion-spurge', name: 'Cushion Spurge', scientificName: 'Euphorbia marginata', category: 'herbaceous-perennials', iconType: 'flower', foliage: '#6b9b5e', bloom: '#5b8fc7', altText: 'replace with alt text', image: '/cushion-spurge.png' },
  { id: 'tennesse-purple-coneflower', name: 'Tennessee Purple Coneflower', scientificName: 'Echinacea purpurea', category: 'herbaceous-perennials', iconType: 'flower', foliage: '#7ba055', bloom: '#f5f0e8', altText: 'replace with alt text', image: '/tennessee-purple-coneflower.png' },

  // Ornamental Grasses
  { id: 'indian-rice', name: 'Indian Rice Grass', scientificName: 'Echinochloa crus-galli', category: 'ornamental-grasses', iconType: 'grass', foliage: '#a8b87a', altText: 'replace with alt text', image: '/indian-rice.png' },

  // Vines
  { id: 'sweet-autumn-clematis', name: 'Sweet Autumn Clematis', scientificName: 'Clematis vitalba', category: 'vines', iconType: 'vine', foliage: '#7ba05e', bloom: '#e8b820', altText: 'replace with alt text', image: '/sweet-autumn-clematis.png' },

  // Woody Shrubs
  { id: 'apache-plume', name: 'Apache Plume', scientificName: 'Pleophragma crassifolium', category: 'woody-shrubs', iconType: 'shrub', foliage: '#7a9e5e', bloom: '#e8e8e8', altText: 'replace with alt text', image: '/apache-plume.png' },

  // Evergreen Shrubs
  { id: 'mugo-pine', name: 'Mugo Pine', scientificName: 'Pinus mugo', category: 'evergreen-shrubs', iconType: 'evergreen-shrub', foliage: '#5a7a4a', altText: 'replace with alt text', image: '/mugo-pine.png' },

  // Ornamental Trees
  { id: 'bigtooth-maple', name: 'Bigtooth Maple', scientificName: 'Acer grandidentatum', category: 'ornamental-trees', iconType: 'ornamental-tree', foliage: '#7ba055', bloom: '#f5f0e8', altText: 'replace with alt text', image: '/bigtooth-maple.png' },

  // Shade Trees
  { id: 'swamp-white-oak', name: 'Swamp White Oak', scientificName: 'Quercus macrocarpa', category: 'shade-trees', iconType: 'shade-tree', foliage: '#6f9050', altText: 'replace with alt text', image: '/swamp-white-oak.png' },

  // Evergreen Trees
  { id: 'bristlecone-pine', name: 'Bristlecone Pine', scientificName: 'Pinus aristata', category: 'evergreen-trees', iconType: 'evergreen-tree', foliage: '#5a8a9a', altText: 'replace with alt text', image: '/bristlecone-pine.png' },
];
