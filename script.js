document.getElementById('calc').addEventListener('click', () => {
    const birthValue = document.getElementById('birthdate').value;
    if (!birthValue) return;

    const birthDate = new Date(birthValue);
    const today = new Date();

    let d1 = birthDate.getDate();
    let m1 = birthDate.getMonth() + 1;
    let y1 = birthDate.getFullYear();

    let d2 = today.getDate();
    let m2 = today.getMonth() + 1;
    let y2 = today.getFullYear();

    let d3, m3, y3;

    // Calculate Years
    y3 = y2 - y1;

    // Calculate Months
    if (m2 >= m1) {
        m3 = m2 - m1;
    } else {
        y3--;
        m3 = 12 + m2 - m1;
    }

    // Calculate Days
    if (d2 >= d1) {
        d3 = d2 - d1;
    } else {
        m3--;
        // Get days in the previous month
        d3 = getDaysInMonth(y1, m1) + d2 - d1;
    }

    // Handle negative months (if borrowing days reduced month to -1)
    if (m3 < 0) {
        m3 = 11;
        y3--;
    }

    document.getElementById('result').innerText = 
        `Age: ${y3} Years, ${m3} Months, and ${d3} Days`;
});

// Helper function to handle month day counts correctly
function getDaysInMonth(year, month) {
    return new Date(year, month, 0).getDate();
}