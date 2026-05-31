import { searchVillages } from '../api';

export const handleVillageSearch = async (query, setSearchResults) => {
  if (query.length < 2) return;
  
  try {
    const result = await searchVillages(query);
    if (result.success && typeof setSearchResults === 'function') {
      setSearchResults(result.data);
    }
  } catch (error) {
    console.error('Search failed:', error);
  }
};