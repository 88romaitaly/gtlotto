// SCOTLAND LOTTO - DATA FILE
// ADMIN: Edit this file daily with new results
// Format: Keep only last 30 entries (oldest auto-removed)

const scotlandLottoData = {
    results: [
        // Format: { date: "YYYY-MM-DD", draw: XXX, numbers: [X,X,X,X], time: "18:57" }

        {
            date: "2027-01-01",
            draw: 594,
            numbers: [7, 8, 2, 3],
            time:
        },
        {
            date: "2026-12-31",
            draw: 593,
            numbers: [3, 6, 3, 9],
            time:
        },
        {
            date: "2026-12-30",
            draw: 592,
            numbers: [9, 3, 6, 5],
            time: "11:30"
        },
        {
            date: "2026-12-29",
            draw: 591,
            numbers: [3, 2, 9, 0],
            time: "11:30"
        },
        {
            date: "2026-12-28",
            draw: 590,
            numbers: [6, 2, 8, 9],
            time: "11:30"
        },
        {
            date: "2026-12-27",
            draw: 589,
            numbers: [5, 3, 0, 1],
            time: "11:30"
        },
        {
            date: "2026-12-26",
            draw: 588,
            numbers: [1, 1, 2, 4],
            time: "11:30"
        },
        {
            date: "2026-12-25",
            draw: 587,
            numbers: [8, 4, 8, 1],
            time: "11:30"
        },
        {
            date: "2026-12-24",
            draw: 586,
            numbers: [9, 4, 7, 2],
            time: "11:30"
        },
        {
            date: "2026-12-23",
            draw: 585,
            numbers: [2, 0, 8, 4],
            time: "11:30"
        },
        {
            date: "2026-12-22",
            draw: 584,
            numbers: [4, 5, 0, 4],
            time: "11:30"
        },
        {
            date: "2026-12-21",
            draw: 583,
            numbers: [5, 2, 4, 8],
            time: "11:30"
        },
        {
            date: "2026-12-20",
            draw: 582,
            numbers: [6, 1, 4, 0],
            time: "11:30"
        },
        {
            date: "2026-12-19",
            draw: 581,
            numbers: [2, 6, 4, 6],
            time: "11:30"
        },
        {
            date: "2026-12-18",
            draw: 580,
            numbers: [7, 2, 6, 7],
            time: "11:30"
        },
        {
            date: "2026-12-17",
            draw: 579,
            numbers: [5, 7, 3, 9],
            time: "11:30"
        },
        {
            date: "2026-12-16",
            draw: 578,
            numbers: [4, 2, 2, 3],
            time: "11:30"
        },
        {
            date: "2026-12-15",
            draw: 577,
            numbers: [0, 3, 1, 0],
            time: "11:30"
        },
        {
            date: "2026-12-14",
            draw: 576,
            numbers: [9, 2, 8, 1],
            time: "11:30"
        },
        {
            date: "2026-12-13",
            draw: 575,
            numbers: [9, 1, 2, 2],
            time: "11:30"
        },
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
