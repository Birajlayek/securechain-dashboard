import React, { useState } from 'react';
import { Icons } from '../components/Icons';
import { useToasts } from '../context/ToastContext';
import { simulateVQC, calculateFileHash, simulateDLPI } from '../lib/api';

const LogEntry = ({ log }) => {
    const logIcons = {
        info: <Icons.Info className="text-blue-500" />,
        success: <Icons.Check className="text-green-500" />,
        error: <Icons.AlertCircle className="text-red-500" />
    };
    return (
        <div className="flex items-start text-sm p-2 rounded-md hover:bg-gray-100">
            <span className="mr-3 mt-0.5">{logIcons[log.type]}</span>
            <div className="flex-1">
                <p className="text-gray-700">{log.message}</p>
                <p className="text-xs text-gray-400">{log.time}</p>
            </div>
        </div>
    );
};

const NewVerification = ({ setActiveTab, addVerifiedShipment, pendingShipments, removePendingShipment }) => {
    const [selectedOrderId, setSelectedOrderId] = useState('');
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [logs, setLogs] = useState([]);
    const [status, setStatus] = useState('idle'); // idle, processing, success, error
    const [finalResult, setFinalResult] = useState(null);
    const addToast = useToasts();

    const selectedOrder = pendingShipments.find(p => p.orderId === selectedOrderId);

    const resetForm = () => {
        setSelectedOrderId('');
        setFile(null);
        setPreview(null);
        // Do not reset logs or final result immediately to allow user to see them
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
        }
    };

    const addLog = (message, type) => {
        setLogs(prev => [...prev, { message, type, time: new Date().toLocaleTimeString() }]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file || !selectedOrder) {
            addToast("Please select a pending order and upload an image.", "error");
            return;
        }
        setStatus('processing');
        setLogs([]);
        setFinalResult(null);
        addLog('Verification process initiated...', 'info');

        try {
            const vqcResult = await simulateVQC(file);
            addLog(`VQC Result: ${vqcResult.is_match ? 'Match' : 'Mismatch'} (Score: ${vqcResult.score})`, 'success');

            const evidenceHash = await calculateFileHash(file);
            addLog(`Evidence Hash (SHA-256): ${evidenceHash.substring(0, 32)}...`, 'info');

            const dlpiResult = await simulateDLPI({ orderId: selectedOrder.orderId, hash: evidenceHash });
            addLog(`Blockchain TX Confirmed: ${dlpiResult.tx_id}`, 'success');

            const newShipment = {
                ...selectedOrder,
                date: new Date().toLocaleString(),
                status: "Verified",
                history: [{ state: "SELLER_PACKAGED", actor: "Seller", timestamp: new Date().toLocaleString(), vqc: vqcResult, hash: evidenceHash }]
            };
            addVerifiedShipment(newShipment);
            removePendingShipment(selectedOrder.orderId);
            addToast("Shipment verified and added to ledger!", "success");

            setStatus('success');
            setFinalResult({ ...dlpiResult, evidenceHash });
            resetForm();
            setTimeout(() => setActiveTab('shipment-ledger'), 2500);
        } catch (error) {
            addLog(`Error: ${error.error}`, 'error');
            setStatus('error');
            setFinalResult(error);
            addToast(`Verification failed: ${error.error}`, "error");
        }
    };

    return (
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col lg:flex-row animate-fadeIn">
            <div className="lg:w-1/2 p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Select Pending Order</label>
                        <select onChange={(e) => setSelectedOrderId(e.target.value)} value={selectedOrderId} className="w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500">
                            <option value="">-- Choose an order --</option>
                            {pendingShipments.length > 0 ? pendingShipments.map(p => <option key={p.orderId} value={p.orderId}>{p.orderId} ({p.itemId})</option>) : <option disabled>No pending orders</option>}
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4 h-48">
                        <div className="flex flex-col items-center justify-center w-full h-full px-6 py-4 border-2 border-dashed rounded-lg bg-gray-50">
                            <p className="text-sm font-medium text-gray-700 mb-2">Catalog Image</p>
                            {selectedOrder ? <img src={selectedOrder.imageUrl} className="max-h-32 w-auto object-contain rounded-md" alt="Catalog"/> : <p className="text-xs text-gray-400">Select order to see image</p>}
                        </div>
                        <div onClick={() => document.getElementById('fileUpload').click()} className="flex flex-col items-center justify-center w-full h-full px-6 py-4 border-2 border-dashed rounded-lg cursor-pointer transition-colors border-gray-300 bg-gray-50 hover:border-pink-400">
                            <input id="fileUpload" type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
                            {preview ? <img src={preview} alt="Preview" className="max-h-32 w-auto object-contain rounded-md" /> : (
                                <div className="text-center">
                                    <Icons.UploadCloud />
                                    <p className="mt-1 text-sm text-gray-600">Upload Proof</p>
                                </div>
                            )}
                        </div>
                    </div>

                    <button type="submit" disabled={status === 'processing' || !selectedOrder || !file} className="w-full bg-pink-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-pink-700 flex items-center justify-center disabled:bg-gray-400 disabled:cursor-not-allowed transition-all transform hover:scale-105 active:scale-100">
                        {status === 'processing' ? <Icons.Loader /> : 'Start Verification'}
                    </button>
                </form>
            </div>
            <div className="lg:w-1/2 p-8 bg-gray-50">
                <h3 className="text-xl font-semibold text-gray-700 mb-4 border-b pb-2">Verification Log</h3>
                <div className="space-y-2 h-80 overflow-y-auto pr-2">
                    {logs.length > 0 ? logs.map((log, i) => <LogEntry key={i} log={log} />) : <div className="text-center text-gray-400 pt-16"><p>Logs will appear here...</p></div>}
                </div>
                {status === 'success' && finalResult && (
                    <div className="mt-4 p-4 rounded-lg bg-green-50 text-green-800 flex items-start">
                        <Icons.CheckCircle className="h-6 w-6 mr-3 mt-1 flex-shrink-0" />
                        <div>
                            <h4 className="font-bold">Verification Recorded</h4>
                            <p className="text-xs mt-2 font-mono break-all">TX ID: {finalResult.tx_id}</p>
                            <p className="text-xs mt-1 font-mono break-all">Hash: {finalResult.evidenceHash.substring(0, 40)}...</p>
                        </div>
                    </div>
                )}
                {status === 'error' && finalResult && (
                    <div className="mt-4 p-4 rounded-lg bg-red-50 text-red-800 flex items-start">
                        <Icons.AlertCircle className="h-6 w-6 mr-3 mt-1 flex-shrink-0" />
                        <div>
                            <h4 className="font-bold">Verification Failed</h4>
                            <p className="text-sm">{finalResult.error}</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default NewVerification;