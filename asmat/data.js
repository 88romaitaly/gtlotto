// ASMAT LOTTO - DATA FILE
// ADMIN: Edit this file daily with new results
// Format: Keep only last 30 entries (oldest auto-removed)
// Draw time: 15:00 WIB (08:00 GMT)

const asmatLottoData = {
    // Array of results - MAX 30 ENTRIES
    results: [
        // New entries go at the TOP
        // Format: { date: "YYYY-MM-DD", draw: XXX, numbers: [X,X,X,X], time: "15:00" }
        
        // January 2027 - Example data


        
        
        },
        {
            date: "2027-01-01",
            draw: 458,
            numbers: [6, 0, 4, 7],
            time: "15:00"
        
        
        
        
        
        
        
        },
        {
            date: "2027-01-01",
            draw: 457,
            numbers: [5, 8, 7, 8],
            time: "15:00"
        
        
        
        
        
        
        },
        {
            date: "2026-12-31",
            draw: 456,
            numbers: [9, 7, 9, 2],
            time: "15:00"
        
        
        
        
        
        },
        {
            date: "2026-12-30",
            draw: 455,
            numbers: [8, 2, 7, 1],
            time: "15:00"
        
        
        
        
        },
        {
            date: "2026-12-29",
            draw: 455,
            numbers: [8, 2, 7, 1],
            time: "15:00"
        
        
        
        },
        {
            date: "2026-12-29",
            draw: 454,
            numbers: [5, 6, 6, 1],
            time: "15:00"
        
        
        },
        {
            date: "2026-12-28",
            draw: 453,
            numbers: [2, 4, 4, 1],
            time: "15:00"
        
        },
        {
            date: "2026-12-27",
            draw: 453,
            numbers: [2, 9, 8, 6],
            time: "15:00"
        },
        {
            date: "2026-12-26",
            draw: 452,
            numbers: [2, 5, 1, 0],
            time
        {
            date: "2026-12-25",
            draw: 451,
            numbers: [0, 8, 0, 9],
            time: "15:00"
        },
        {
            date: "2026-12-24",
            draw: 450,
            numbers: [7, 4, 2, 9],
            time: "15:00"
        },
        {
            date: "2026-12-23",
            draw: 449,
            numbers: [3, 7, 3, 9],
            time: "15:00"
        },
        {
            date: "2026-12-22",
            draw: 448,
            numbers: [9, 4, 8, 5],
            time: "15:00"
        },
        {
            date: "2026-12-21",
            draw: 447,
            numbers: [8, 4, 5, 8],
            time: "15:00"
        },
        {
            date: "2026-12-20",
            draw: 446,
            numbers: [9, 7, 2, 8],
            time: "15:00"
        },
        {
            date: "2026-12-19",
            draw: 445,
            numbers: [6, 4, 0, 7],
            time: "15:00"
        },
        {
            date: "2026-12-18",
            draw: 444,
            numbers: [9, 7, 4, 9],
            time: "15:00"
        },
        {
            date: "2026-12-17",
            draw: 443,
            numbers: [5, 4, 9, 6],
            time: "15:00"
        },
        {
            date: "2026-12-16",
            draw: 442,
            numbers: [2, 2, 8, 7],
            time: "15:00"
        },
        {
            date: "2026-12-15",
            draw: 441,
            numbers: [8, 2, 9, 0],
            time: "15:00"
        },
        {
            date: "2026-12-14",
            draw: 440,
            numbers: [3, 6, 6, 8],
            time: "15:00"
        },
        {
            date: "2026-12-13",
            draw: 439,
            numbers: [2, 5, 0, 3],
            time: "15:00"
        },
        {
            date: "2026-12-12",
            draw: 438,
            numbers: [0, 5, 5, 2],
            time: "15:00"
        },
        {
            date: "2026-12-11",
            draw: 437,
            numbers: [2, 6, 1, 2],
            time: "15:00"
        },
        {
            date: "2026-12-10",
            draw: 436,
            numbers: [0, 4, 8, 5],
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
