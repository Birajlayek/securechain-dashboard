/**
 * Simulates a Visual Quality Check (VQC) API call.
 * Rejects if the filename contains 'fail', otherwise resolves.
 */
export const simulateVQC = (file) => new Promise((resolve, reject) => {
    setTimeout(() => {
        if (file.name.toLowerCase().includes('fail')) {
            reject({ is_match: false, score: 0.71, error: "Item does not match catalog image." });
        } else {
            resolve({ is_match: true, score: 0.98 });
        }
    }, 1500);
});

/**
 * Simulates a Decentralized Ledger Proof Inscription (DLPI) API call.
 */
export const simulateDLPI = (data) => new Promise(resolve => {
    setTimeout(() => {
        resolve({ status: 'SUCCESS', tx_id: `tx_${(Math.random() + 1).toString(36).substring(2)}` });
    }, 2000);
});

/**
 * Calculates the SHA-256 hash of a file.
 * @param {File} file - The file to hash.
 * @returns {Promise<string>} The hex-encoded hash string.
 */
export async function calculateFileHash(file) {
    const buffer = await file.arrayBuffer();
    const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}