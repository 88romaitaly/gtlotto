// ASMAT LOTTO - DATA FILE
// ADMIN: Edit this file daily with new results
// Format: Keep only last 30 entries (oldest auto-removed)
// Draw time: 15:00 WIB (08:00 GMT)

const asmatLottoData = {
    // Array of results - MAX 30 ENTRIES
    results: [
        // New entries go at the TOP
        // Format: { date: "YYYY-MM-DD", draw: XXX, numbers: [X,X,X,X], time: "15:00" }
        
        // January 2026 - Example data

        
        {
            date: "2026-11-06",
            draw: 432,
            numbers: [1, 6, 2, 5],
            time: "15:00"
        },
        {
            date: "2026-11-05",
            draw: 431,
            numbers: [7, 7, 9, 6],
            time: "15:00"
        },
        {
            date: "2026-11-04",
            draw: 430,
            numbers: [0, 8, 7, 9],
            time: "15:00"
        },
        {
            date: "2026-11-03",
            draw: 429,
            numbers: [8, 8, 9, 3],
            time: "15:00"
        },
        {
            date: "2026-11-02",
            draw: 428,
            numbers: [3, 1, 9, 9],
            time: "15:00"
        },
        {
            date: "2026-11-01",
            draw: 427,
            numbers: [8, 9, 2, 9],
            time: "15:00"
        },
        {
            date: "2026-11-30",
            draw: 426,
            numbers: [2, 6, 3, 8],
            time: "15:00"
        }
        // December 2025 - Example continuation
        // IMPORTANT: Keep only 30 entries maximum
        // Add new results at the TOP, remove from bottom if needed
    ]
};

// Helper function to ensure we only keep last 30 entries
function maintainDataLimit() {
    if (asmatLottoData.results.length > 30) {
        asmatLottoData.results = asmatLottoData.results.slice(0, 30);
    }
}

// Call this initially
maintainDataLimit();
