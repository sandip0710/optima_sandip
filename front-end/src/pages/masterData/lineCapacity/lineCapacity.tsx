import React, { useEffect, useState } from "react";
import { useLineCapacityData, useLineCapacityActions } from "store/masterData/lineCapacity.store";
import { VikiTable } from "@components/Table/Table";
import { lineCapacityColumns } from "Config/column/masterdata.column.config";

const plantOptions = ['Chennai', 'Falta'];
const lineOptions = ['Line-1', 'Line-2', 'Line-3', 'Line-4'];
const monthOptions = ['March', 'April', 'May'];

const LineCapacity = () => {
  const allData = useLineCapacityData() ?? [];
  const { getLineCapacityData } = useLineCapacityActions();

  const [plant, setPlant] = useState('');
  const [line, setLine] = useState('');
  const [month, setMonth] = useState('');
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    getLineCapacityData();
  }, []);

  useEffect(() => {
    setFilteredData(allData);
  }, [allData]);

  const handleSearch = () => {
    const filtered = allData.filter(item =>
      (plant ? item.plant === plant : true) &&
      (line ? item.line === line : true) &&
      (month ? item.month === month : true)
    );
    setFilteredData(filtered);
  };

  return (
    <div className="p-6">
      {/* Centered Filter Section */}
      <div className="flex justify-center">
        <div className="flex flex-wrap items-end gap-3 mb-4">
          <div>
            <label className="block text-sm mb-1">Plant</label>
            <select
              value={plant}
              onChange={(e) => setPlant(e.target.value)}
              className="border rounded px-2 py-1 w-32 text-sm"
            >
              <option value="">Select</option>
              {plantOptions.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm mb-1">Line</label>
            <select
              value={line}
              onChange={(e) => setLine(e.target.value)}
              className="border rounded px-2 py-1 w-32 text-sm"
            >
              <option value="">Select</option>
              {lineOptions.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm mb-1">Month</label>
            <select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="border rounded px-2 py-1 w-32 text-sm"
            >
              <option value="">Select</option>
              {monthOptions.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

          <button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-400 text-white font-medium px-3 py-1 rounded text-sm mt-5 cursor-pointer"
          >
            Search
          </button>
        </div>
      </div>

      {/* Table Section */}
      <VikiTable
        title="Line Production Capacity"
        columns={lineCapacityColumns}
        data={filteredData}
      />
    </div>
  );
};

export default LineCapacity;



