// ALBANIA LOTTO - DATA FILE
// ADMIN: Edit this file daily with new results
// Format: Keep only last 30 entries (oldest auto-removed)
// Draw time: 14:00 GMT (21:00 WIB converted)

const albaniaLottoData = {
    // Array of results - MAX 30 ENTRIES
    results: [

        {
            date: "2026-12-11",
            draw: 676,
            numbers: 1, 8, 9, 9],
            time: "14:00"
        },
        {
            date: "2026-12-10",
            draw: 675,
            numbers: 7, 5, 4, 7],
            time: "14:00"
        },
        {
            date: "2026-12-09",
            draw: 674,
            numbers: 1, 9, 1, 2],
            time: "14:00"
        },
        {
            date: "2026-12-08",
            draw: 673,
            numbers: 9, 9, 5, 6],
            time: "14:00"
        },
        {
            date: "2026-12-07",
            draw: 672,
            numbers: 4, 4, 8, 2],
            time: "14:00"
        },
        {
            date: "2026-12-06",
            draw: 671,
            numbers: 7, 0, 5, 0],
            time: "14:00"
        },
        {
            date: "2026-12-05",
            draw: 670,
            numbers: 4, 2, 0, 8],
            time: "14:00"
        },
        {
            date: "2026-12-04",
            draw: 669,
            numbers: 5, 1, 2, 2],
            time: "14:00"
        },
        {
            date: "2026-12-03",
            draw: 668,
            numbers: 6, 2, 4, 9],
            time: "14:00"
        },
        {
            date: "2026-12-02",
            draw: 667,
            numbers: 7, 6, 7, 1],
            time: "14:00"
        }
        // IMPORTANT: Keep only 30 entries maximum
        // Add new results at the TOP, remove from bottom if needed
    ]
};

// Helper function to ensure we only keep last 30 entries
function maintainDataLimit() {
    if (albaniaLottoData.results.length > 30) {
        albaniaLottoData.results = albaniaLottoData.results.slice(0, 30);
    }
}

// Call this initially
maintainDataLimit();
