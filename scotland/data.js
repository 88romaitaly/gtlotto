// SCOTLAND LOTTO - DATA FILE
// ADMIN: Edit this file daily with new results
// Format: Keep only last 30 entries (oldest auto-removed)

const scotlandLottoData = {
    results: [
        // Format: { date: "YYYY-MM-DD", draw: XXX, numbers: [X,X,X,X], time: "18:57" }

        {
            date: "2026-12-05",
            draw: 567,
            numbers: [6, 3, 9, 3],
            time: "11:30"
        },
        {
            date: "2026-12-04",
            draw: 566,
            numbers: [3, 9, 9, 7],
            time: "11:30"
        },
        {
            date: "2026-12-03",
            draw: 565,
            numbers: [3, 8, 2, 8],
            time: "11:30"
        },
        {
            date: "2026-12-02",
            draw: 564,
            numbers: [2, 0, 1, 4],
            time: "11:30"
        },
        {
            date: "2026-12-01",
            draw: 563,
            numbers: [4, 7, 7, 8],
            time: "11:30"
        },
        {
            date: "2026-11-30",
            draw: 562,
            numbers: [0, 2, 1, 2],
            time: "11:30"
        },
        {
            date: "2026-11-29",
            draw: 561,
            numbers: [4, 9, 3, 3],
            time: "11:30"
        }
        // IMPORTANT: Keep only 30 entries maximum
        // Add new results at the TOP, remove from bottom if needed
    ]
};

// Helper function to ensure we only keep last 30 entries
function maintainDataLimit() {
    if (scotlandLottoData.results.length > 30) {
        scotlandLottoData.results = scotlandLottoData.results.slice(0, 30);
    }
}

// Call this initially
maintainDataLimit();
