import React, { useState, useEffect } from 'react';

const ShipmentLedger = ({ allShipments, openShipmentDetails, initialFilterStatus, onFilterClear }) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [filterStatus, setFilterStatus] = useState(initialFilterStatus || "All");
    const [currentPage, setCurrentPage] = useState(1);
    const [isLoading, setIsLoading] = useState(true);
    const itemsPerPage = 5;

    // Simulate loading
    useEffect(() => {
        setIsLoading(true);
        const timer = setTimeout(() => setIsLoading(false), 500);
        return () => clearTimeout(timer);
    }, [filterStatus, searchTerm, currentPage]);

    useEffect(() => {
        setFilterStatus(initialFilterStatus || "All");
    }, [initialFilterStatus]);

    const filteredShipments = allShipments.filter(s => {
        const lowerSearchTerm = searchTerm.toLowerCase();
        const matchesSearch = s.orderId.toLowerCase().includes(lowerSearchTerm) || s.itemId.toLowerCase().includes(lowerSearchTerm) || s.customer.toLowerCase().includes(lowerSearchTerm);
        const matchesStatus = filterStatus === 'All' || s.status === filterStatus;
        return matchesSearch && matchesStatus;
    });

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredShipments.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredShipments.length / itemsPerPage);

    const FilterButton = ({ status }) => (
        <button onClick={() => { setFilterStatus(status); setCurrentPage(1); if (status !== initialFilterStatus) onFilterClear() }}
            className={`px-4 py-1.5 text-sm font-medium rounded-full transition-colors ${filterStatus === status ? 'bg-pink-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
            {status}
        </button>
    );

    const SkeletonRow = () => (
        <tr className="bg-white border-b animate-pulse">
            <td className="px-6 py-4 flex items-center">
                <div className="h-12 w-12 rounded-lg bg-gray-200 mr-4"></div>
                <div>
                    <div className="h-4 w-32 bg-gray-200 rounded"></div>
                    <div className="h-3 w-24 bg-gray-200 rounded mt-1"></div>
                </div>
            </td>
            <td className="px-6 py-4"><div className="h-4 w-24 bg-gray-200 rounded"></div></td>
            <td className="px-6 py-4"><div className="h-4 w-24 bg-gray-200 rounded"></div></td>
            <td className="px-6 py-4"><div className="h-5 w-16 bg-gray-200 rounded-full"></div></td>
            <td className="px-6 py-4"><div className="h-4 w-20 bg-gray-200 rounded"></div></td>
        </tr>
    );

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg animate-fadeIn">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
                <h3 className="font-semibold text-xl text-gray-800 self-start sm:self-center">Shipment Ledger</h3>
                <div className="flex items-center gap-2 flex-wrap">
                    <input type="text" placeholder="Search..." value={searchTerm} onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }} className="px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 w-full sm:w-48" />
                    <FilterButton status="All" />
                    <FilterButton status="Verified" />
                    <FilterButton status="Disputed" />
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th className="px-6 py-3">Product</th>
                            <th className="px-6 py-3">Customer</th>
                            <th className="px-6 py-3">Date</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ? [...Array(itemsPerPage)].map((_, i) => <SkeletonRow key={i} />) : currentItems.map(s => (
                            <tr key={s.orderId} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 flex items-center">
                                    <img src={s.imageUrl} alt={s.itemId} className="h-12 w-12 rounded-lg object-cover mr-4" />
                                    <div>
                                        <p className="font-medium text-gray-800">{s.itemId}</p>
                                        <p className="text-xs text-gray-500 font-mono">{s.orderId}</p>
                                    </div>
                                </td>
                                <td className="px-6 py-4">{s.customer}</td>
                                <td className="px-6 py-4">{s.date}</td>
                                <td className="px-6 py-4"><span className={`text-xs font-semibold px-2 py-1 rounded-full ${s.status === 'Verified' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{s.status}</span></td>
                                <td className="px-6 py-4"><button onClick={() => openShipmentDetails(s)} className="font-medium text-pink-600 hover:underline">View Details</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {!isLoading && currentItems.length === 0 && <div className="text-center py-12 text-gray-500">No shipments found for your criteria.</div>}
            </div>
            <div className="flex justify-between items-center pt-4">
                <span className="text-sm text-gray-700">Showing {filteredShipments.length > 0 ? indexOfFirstItem + 1 : 0} to {Math.min(indexOfLastItem, filteredShipments.length)} of {filteredShipments.length} results</span>
                <div className="flex gap-1">
                    <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="px-3 py-1 rounded-md bg-white border border-gray-300 disabled:opacity-50">&lt;</button>
                    {totalPages > 1 && [...Array(totalPages).keys()].map(num => (
                        <button key={num + 1} onClick={() => setCurrentPage(num + 1)} className={`px-3 py-1 rounded-md border ${currentPage === num + 1 ? 'bg-pink-600 text-white border-pink-600' : 'bg-white border-gray-300'}`}>{num + 1}</button>
                    ))}
                    <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages || totalPages === 0} className="px-3 py-1 rounded-md bg-white border border-gray-300 disabled:opacity-50">&gt;</button>
                </div>
            </div>
        </div>
    );
};

export default ShipmentLedger;