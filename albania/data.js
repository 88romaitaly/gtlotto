// ALBANIA LOTTO - DATA FILE
// ADMIN: Edit this file daily with new results
// Format: Keep only last 30 entries (oldest auto-removed)
// Draw time: 14:00 GMT (21:00 WIB converted)

const albaniaLottoData = {
    // Array of results - MAX 30 ENTRIES
    results: [

        {
            date: "2027-01-01",
            draw: 695,
            numbers: 7, 9, 3, 1],
            time: "14:00"
        },
        {
            date: "2026-12-31",
            draw: 694,
            numbers: 0, 4, 3, 5],
            time: "14:00"
        },
        {
            date: "2026-12-30",
            draw: 693,
            numbers: 9, 3, 5, 1],
            time: "14:00"
        },
        {
            date: "2026-12-29",
            draw: 692,
            numbers: 3, 1, 7, 0],
            time: "14:00"
        },
        {
            date: "2026-12-28",
            draw: 691,
            numbers: 5, 7, 0, 5],
            time: "14:00"
        },
        {
            date: "2026-12-27",
            draw: 690,
            numbers: 0, 3, 4, 0],
            time: "14:00"
        },
        {
            date: "2026-12-26",
            draw: 689,
            numbers: 1, 5, 6, 9],
            time: "14:00"
        },
        {
            date: "2026-12-25",
            draw: 688,
            numbers: 6, 8, 5, 3],
            time: "14:00"
        },
        {
            date: "2026-12-24",
            draw: 687,
            numbers: 9, 0, 9, 3],
            time: "14:00"
        },
        {
            date: "2026-12-23",
            draw: 686,
            numbers: 7, 9, 0, 2],
            time: "14:00"
        },
        {
            date: "2026-12-22",
            draw: 685,
            numbers: 6, 2, 2, 8],
            time: "14:00"
        },
        {
            date: "2026-12-21",
            draw: 684,
            numbers: 6, 3, 3, 0],
            time: "14:00"
        },
        {
            date: "2026-12-20",
            draw: 683,
            numbers: 3, 4, 7, 5],
            time: "14:00"
        },
        {
            date: "2026-12-19",
            draw: 682,
            numbers: 2, 8, 8, 5],
            time: "14:00"
        },
        {
            date: "2026-12-18",
            draw: 681,
            numbers: 3, 0, 1, 4],
            time: "14:00"
        },
        {
            date: "2026-12-17",
            draw: 680,
            numbers: 2, 0, 2, 9],
            time: "14:00"
        },
        {
            date: "2026-12-16",
            draw: 679,
            numbers: 3, 5, 6, 6],
            time: "14:00"
        },
        {
            date: "2026-12-15",
            draw: 679,
            numbers: 4, 3, 0, 2],
            time: "14:00"
        },
        {
            date: "2026-12-14",
            draw: 679,
            numbers: 5, 7, 7, 0],
            time: "14:00"
        },
        {
            date: "2026-12-13",
            draw: 678,
            numbers: 3, 2, 2, 1],
            time: "14:00"
        },
        {
            date: "2026-12-12",
            draw: 677,
            numbers: 8, 0, 6, 8],
            time: "14:00"
        },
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
