
async function updateLeaderboardLong(length) {
    let data = {};
    try {
        const response = await fetch(`http://10.0.30.11:5000/api/leaderboard/top=${length||10}`, { cache: "no-store"});
        data = await response.json();
        console.log(data);
    } catch(error) {
        console.log(error.message);
    }
    const table = document.getElementById("leaderboardDisplay");
    table.innerHTML = "";
    addHeader(table);
    console.log("starting table");
    for (let i = 1; i <= (Object.keys(data).length); i++) {
        console.log("ahhh")
        const row = document.createElement("tr");
        row.id = `row${i}`
        //GET API DATA
        row.innerHTML = `
            <td class="leaderboardScore">${emojiGen(i-1)}</td>
            <td class="leaderboardScore">${data[i-1]["Score"]}</td>
            <td class="leaderboardUsername">${data[i-1]["Name"]}</td>
            <td class="leaderboardTime">${convertTime(data[i-1]["Time"])}</td>

        `;
        table.appendChild(row);
        
    }
    console.log("finished table");
}

function convertTime(sec) {
    let min = Math.floor(sec/60);
    sec = sec % 60
    return min + "m " + sec + "s";
}

function addHeader(table) {
    const leaderboardHeader = document.createElement("tr");
    //leaderboardHeader.className = "milestone";
    leaderboardHeader.innerHTML = `
        <th class=leaderboardPlace">Place</th>
        <th class=leaderboardScore">Score</th>
        <th class="leaderboardUsername">Name</th>
        <th class=leaderboardTime">Time</th>
    `;
    table.appendChild(leaderboardHeader);
}
function emojiGen(rank) {
    const medals = ['👑', '🥈', '🥉'];
  return medals[rank] ?? rank+1;
}
LeaderboardLong(10);
setInterval(LeaderboardLong, 30000)
