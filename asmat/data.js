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
            date: "2026-11-30",
            draw: 426,
            numbers: [2, 6, 3, 8],
            time: "15:00"
        },
        {
            date: "2026-11-29",
            draw: 425,
            numbers: [5, 5, 3, 6],
            time: "15:00"
        },
        {
            date: "2026-11-28",
            draw: 424,
            numbers: [8, 1, 4, 4],
            time: "15:00"
        },
        {
            date: "2026-11-27",
            draw: 423,
            numbers: [2, 0, 4, 0],
            time: "15:00"
        },
        {
            date: "2026-11-26",
            draw: 422,
            numbers: [7, 8, 0, 8],
            time: "15:00"
        },
        {
            date: "2026-11-25",
            draw: 421,
            numbers: [4, 2, 2, 7],
            time: "15:00"
        },
        {
            date: "2026-11-24",
            draw: 420,
            numbers: [5, 3, 6, 5],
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
