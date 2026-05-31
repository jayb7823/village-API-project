import { useState, useEffect } from 'react';
import { locationAPI } from '../../services/api';
import DataTable from '../Common/DataTable';
import Pagination from '../Common/Pagination';

export default function VillageBrowser() {
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [subDistricts, setSubDistricts] = useState([]);
  const [villages, setVillages] = useState([]);
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedSubDistrict, setSelectedSubDistrict] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchStates = async () => {
      try {
        const response = await locationAPI.getStates();
        setStates(response.data.data);
      } catch (error) {
        console.error('Failed to load states:', error);
      }
    };

    fetchStates();
  }, []);

  const loadDistricts = async (stateId) => {
    try {
      const response = await locationAPI.getDistrictsByState(stateId);
      setDistricts(response.data.data);
    } catch (error) {
      console.error('Failed to load districts:', error);
    }
  };

  const loadSubDistricts = async (districtId) => {
    try {
      const response = await locationAPI.getSubDistricts(districtId);
      setSubDistricts(response.data.data);
    } catch (error) {
      console.error('Failed to load sub-districts:', error);
    }
  };

  const loadVillages = async (subDistrictId, pageNum = 1) => {
    setLoading(true);
    try {
      const response = await locationAPI.getVillages(subDistrictId, pageNum);
      setVillages(response.data.data);
      setTotalPages(response.data.meta.pagination.pages);
    } catch (error) {
      console.error('Failed to load villages:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStateChange = (e) => {
    const stateId = e.target.value;
    setSelectedState(stateId);
    setSelectedDistrict('');
    setSelectedSubDistrict('');
    setVillages([]);
    if (stateId) loadDistricts(stateId);
  };

  const handleDistrictChange = (e) => {
    const districtId = e.target.value;
    setSelectedDistrict(districtId);
    setSelectedSubDistrict('');
    setVillages([]);
    if (districtId) loadSubDistricts(districtId);
  };

  const handleSubDistrictChange = (e) => {
    const subDistrictId = e.target.value;
    setSelectedSubDistrict(subDistrictId);
    if (subDistrictId) {
      setPage(1);
      loadVillages(subDistrictId, 1);
    }
  };

  const columns = [
    { header: 'State Name', accessor: 'state.name' },
    { header: 'District Name', accessor: 'district.name' },
    { header: 'Sub-District Name', accessor: 'subDistrict.name' },
    { header: 'Village Code', accessor: 'mddsPlcn' },
    { header: 'Village Name', accessor: 'name' },
    { 
      header: 'Population', 
      accessor: 'totalPopulation',
      render: (row) => row.totalPopulation?.toLocaleString() || 'N/A'
    },
  ];

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4">Village Master List</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium mb-1">State</label>
          <select className="input-field" value={selectedState} onChange={handleStateChange}>
            <option value="">Select State</option>
            {states.map((state) => (
              <option key={state.id} value={state.id}>{state.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">District</label>
          <select className="input-field" value={selectedDistrict} onChange={handleDistrictChange} disabled={!selectedState}>
            <option value="">Select District</option>
            {districts.map((district) => (
              <option key={district.id} value={district.id}>{district.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Sub-District</label>
          <select className="input-field" value={selectedSubDistrict} onChange={handleSubDistrictChange} disabled={!selectedDistrict}>
            <option value="">Select Sub-District</option>
            {subDistricts.map((sd) => (
              <option key={sd.id} value={sd.id}>{sd.name}</option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
        </div>
      ) : (
        <>
          <DataTable columns={columns} data={villages} />
          {totalPages > 1 && (
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={(p) => {
                setPage(p);
                loadVillages(selectedSubDistrict, p);
              }}
            />
          )}
        </>
      )}
    </div>
  );
}
