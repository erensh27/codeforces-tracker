async function getStats() {
    const handle = document.getElementById("handleInput").value;
    const range = document.getElementById("rangeSelect").value;
    const output = document.getElementById("output");

    output.innerHTML = "Loading...";

    const url = `https://codeforces.com/api/user.status?handle=${handle}&from=1&count=100000`;
    const res = await fetch(url);
    const data = await res.json();

    if (data.status !== "OK") {
        output.innerHTML = "Invalid handle.";
        return;
    }

    const submissions = data.result;
    const now = Date.now() / 1000;

    let filtered = submissions;

    if (range !== "all") {
        const days = parseInt(range);
        const cutoff = now - days * 24 * 60 * 60;
        filtered = submissions.filter(s => s.creationTimeSeconds >= cutoff);
    }

    const total = filtered.length;
    const correct = filtered.filter(s => s.verdict === "OK").length;
    const rate = total === 0 ? 0 : ((correct / total) * 100).toFixed(2);

    output.innerHTML = `
        <p>Total Submissions: ${total}</p>
        <p>Correct (AC): ${correct}</p>
        <p>Acceptance Rate: ${rate}%</p>
    `;
}
