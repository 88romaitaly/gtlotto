// SCOTLAND LOTTO - DATA FILE
// ADMIN: Edit this file daily with new results
// Format: Keep only last 30 entries (oldest auto-removed)

const scotlandLottoData = {
    results: [
        // Format: { date: "YYYY-MM-DD", draw: XXX, numbers: [X,X,X,X], time: "18:57" }

        {
            date: "2026-12-12",
            draw: 574,
            numbers: [2, 3, 8, 9],
            time: "11:30"
        },
        {
            date: "2026-12-11",
            draw: 573,
            numbers: [2, 1, 7, 1],
            time: "11:30"
        },
        {
            date: "2026-12-10",
            draw: 572,
            numbers: [1, 0, 4, 3],
            time: "11:30"
        },
        {
            date: "2026-12-09",
            draw: 571,
            numbers: [1, 1, 0, 8],
            time: "11:30"
        },
        {
            date: "2026-12-08",
            draw: 570,
            numbers: [6, 7, 4, 6],
            time: "11:30"
        },
        {
            date: "2026-12-07",
            draw: 569,
            numbers: [3, 6, 3, 0],
            time: "11:30"
        },
        {
            date: "2026-12-06",
            draw: 568,
            numbers: [0, 7, 3, 1],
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
