var currentPhase = "group";
let groups = {
  A: {
    teams: [
      {
        name: "Brazil",
        code: "br",
        points: 0,
        goalsFor: 0,
        goalsAgainst: 0,
      },
      {
        name: "Germany",
        code: "de",
        points: 0,
        goalsFor: 0,
        goalsAgainst: 0,
      },
      {
        name: "Argentina",
        code: "ar",
        points: 0,
        goalsFor: 0,
        goalsAgainst: 0,
      },
      {
        name: "France",
        code: "fr",
        points: 0,
        goalsFor: 0,
        goalsAgainst: 0,
      },
    ],
    matches: [],
  },
  B: {
    teams: [
      {
        name: "Iraq",
        code: "iq",
        points: 0,
        goalsFor: 0,
        goalsAgainst: 0,
      },
      {
        name: "Japan",
        code: "jp",
        points: 0,
        goalsFor: 0,
        goalsAgainst: 0,
      },
      {
        name: "Jordan",
        code: "jo",
        points: 0,
        goalsFor: 0,
        goalsAgainst: 0,
      },
      {
        name: "Türkiye",
        code: "tr",
        points: 0,
        goalsFor: 0,
        goalsAgainst: 0,
      },
    ],
    matches: [],
  },
  C: {
    teams: [
      {
        name: "Qatar",
        code: "qa",
        points: 0,
        goalsFor: 0,
        goalsAgainst: 0,
      },
      {
        name: "Sudan",
        code: "sd",
        points: 0,
        goalsFor: 0,
        goalsAgainst: 0,
      },
      {
        name: "Saudi Arabia",
        code: "sa",
        points: 0,
        goalsFor: 0,
        goalsAgainst: 0,
      },
      {
        name: "Syria",
        code: "sy",
        points: 0,
        goalsFor: 0,
        goalsAgainst: 0,
      },
    ],
    matches: [],
  },
  D: {
    teams: [
      {
        name: "Morocco",
        code: "ma",
        points: 0,
        goalsFor: 0,
        goalsAgainst: 0,
      },
      {
        name: "Egypt",
        code: "eg",
        points: 0,
        goalsFor: 0,
        goalsAgainst: 0,
      },
      {
        name: "Panama",
        code: "pa",
        points: 0,
        goalsFor: 0,
        goalsAgainst: 0,
      },
      {
        name: "Mexico",
        code: "mx",
        points: 0,
        goalsFor: 0,
        goalsAgainst: 0,
      },
    ],
    matches: [],
  },
};

const matchSchedule = {
  A: [
    { date: "Jun 11", time: "20:00", venue: "Estadio Azteca, Mexico City" },
    { date: "Jun 15", time: "17:00", venue: "SoFi Stadium, Los Angeles" },
    { date: "Jun 19", time: "20:00", venue: "MetLife Stadium, New York" },
    { date: "Jun 12", time: "18:00", venue: "AT&T Stadium, Dallas" },
    { date: "Jun 16", time: "21:00", venue: "Hard Rock Stadium, Miami" },
    { date: "Jun 20", time: "18:00", venue: "Levi's Stadium, San Francisco" },
  ],
  B: [
    { date: "Jun 12", time: "17:00", venue: "BMO Field, Toronto" },
    { date: "Jun 16", time: "20:00", venue: "BC Place, Vancouver" },
    { date: "Jun 20", time: "17:00", venue: "Commonwealth Stadium, Edmonton" },
    { date: "Jun 13", time: "20:00", venue: "Allegiant Stadium, Las Vegas" },
    { date: "Jun 17", time: "18:00", venue: "Empower Field, Denver" },
    { date: "Jun 21", time: "20:00", venue: "Soldier Field, Chicago" },
  ],
  C: [
    {
      date: "Jun 13",
      time: "16:00",
      venue: "Lincoln Financial Field, Philadelphia",
    },
    { date: "Jun 17", time: "19:00", venue: "NRG Stadium, Houston" },
    { date: "Jun 21", time: "17:00", venue: "Gillette Stadium, Boston" },
    { date: "Jun 14", time: "18:00", venue: "Mercedes-Benz Stadium, Atlanta" },
    { date: "Jun 18", time: "21:00", venue: "Caesars Superdome, New Orleans" },
    { date: "Jun 22", time: "19:00", venue: "Q2 Stadium, Austin" },
  ],
  D: [
    { date: "Jun 14", time: "19:00", venue: "Estadio BBVA, Monterrey" },
    { date: "Jun 18", time: "17:00", venue: "Estadio Akron, Guadalajara" },
    {
      date: "Jun 22",
      time: "20:00",
      venue: "Estadio Universitario, Monterrey",
    },
    { date: "Jun 15", time: "21:00", venue: "Arrowhead Stadium, Kansas City" },
    { date: "Jun 19", time: "18:00", venue: "UBS Arena, New York" },
    { date: "Jun 23", time: "17:00", venue: "Tropicana Field, Tampa" },
  ],
};

const generateMatches = (teams, groupName) => {
  const matches = [];
  let matchIdx = 0;
  for (let i = 0; i < teams.length; i++) {
    for (let j = i + 1; j < teams.length; j++) {
      const schedule = matchSchedule[groupName][matchIdx];
      matches.push({
        team1: teams[i].name,
        code1: teams[i].code,
        team2: teams[j].name,
        code2: teams[j].code,
        score1: null,
        score2: null,
        played: false,
        date: schedule.date,
        time: schedule.time,
        venue: schedule.venue,
      });
      matchIdx++;
    }
  }
  return matches;
};
const calculateStandings = (teams, matches) => {
  matches.forEach((match) => {
    const team1 = teams.find((team) => team.name === match.team1);
    const team2 = teams.find((team) => team.name === match.team2);
    if (match.played) {
      team1.goalsFor += match.score1;
      team1.goalsAgainst += match.score2;
      team2.goalsFor += match.score2;
      team2.goalsAgainst += match.score1;
      if (match.score1 > match.score2) {
        team1.points += 3;
      } else if (match.score1 < match.score2) {
        team2.points += 3;
      } else {
        team1.points += 1;
        team2.points += 1;
      }
    }
  });
};

const sortTeams = (teams) => {
  teams.sort((team1, team2) => {
    if (team1.points !== team2.points) return team2.points - team1.points;

    const GD1 = team1.goalsFor - team1.goalsAgainst;
    const GD2 = team2.goalsFor - team2.goalsAgainst;

    return GD2 - GD1;
  });
};

let KnockoutRound = {
  round16: [],
  quarters: [],
  final: [],
};

const generateKnockout = (groups) => {
  KnockoutRound.round16 = [
    {
      team1: groups.A.teams[0].name,
      team2: groups.B.teams[1].name,
      score1: null,
      score2: null,
      played: false,
    },
    {
      team1: groups.A.teams[1].name,
      team2: groups.B.teams[0].name,
      score1: null,
      score2: null,
      played: false,
    },
    {
      team1: groups.C.teams[1].name,
      team2: groups.D.teams[0].name,
      score1: null,
      score2: null,
      played: false,
    },
    {
      team1: groups.C.teams[0].name,
      team2: groups.D.teams[1].name,
      score1: null,
      score2: null,
      played: false,
    },
  ];
};

const getWinner = (match) => {
  // return the winner's name after round16
  if (match.score1 > match.score2) return match.team1;
  else return match.team2;
};
const generateNextRound = (currentMatches) => {
  const nextMatches = [];
  for (let i = 0; i < currentMatches.length; i += 2) {
    let teamone = getWinner(currentMatches[i]);
    let teamtwo = getWinner(currentMatches[i + 1]);
    nextMatches.push({
      team1: teamone,
      team2: teamtwo,
      score1: null,
      score2: null,
      played: false,
    });
  }
  return nextMatches;
};

const saveToLocalStorage = () => {
  // save phase, groups and knockout
  localStorage.setItem("groups", JSON.stringify(groups));
  localStorage.setItem("knockout", JSON.stringify(KnockoutRound));
  localStorage.setItem("phase", currentPhase);
};

const loadFromLocalStorage = () => {
  const savedPhase = localStorage.getItem("phase");
  if (savedPhase) {
    currentPhase = savedPhase;
  }
  // load groups — if nothing saved, use default
  const savedGroups = localStorage.getItem("groups");

  if (savedGroups) {
    groups = JSON.parse(savedGroups);
  } else {
    // first time only — generate matches
    Object.keys(groups).forEach((groupName) => {
      groups[groupName].matches = generateMatches(
        groups[groupName].teams,
        groupName,
      );
    });
  }
  // load knockout — if nothing saved, use empty knockout object
  const savedKnockout = localStorage.getItem("knockout");
  if (savedKnockout) {
    KnockoutRound = JSON.parse(savedKnockout);
  }
};
const resetTournament = () => {
  // Stop celebration music
  const audio = document.getElementById("celebration-audio");
  if (audio) {
    audio.pause();
    audio.currentTime = 0;
  }
  localStorage.clear();
  location.reload();
};

const showWarning = (message, element, duration = 3000) => {
  // Remove any existing warning
  const existingWarning = element?.nextElementSibling;
  if (existingWarning && existingWarning.classList.contains("warning-msg")) {
    existingWarning.remove();
  }

  const warningDiv = document.createElement("div");
  warningDiv.className = "warning-msg";
  warningDiv.textContent = message;

  element?.parentNode?.insertBefore(warningDiv, element.nextSibling);

  if (duration > 0) {
    setTimeout(() => {
      warningDiv.style.animation = "slideUp 0.3s ease-out";
      setTimeout(() => warningDiv.remove(), 300);
    }, duration);
  }
};

const renderGroups = () => {
  const isGroupLocked = currentPhase !== "group";
  const container = document.getElementById("groups-container");
  let html = "";

  Object.keys(groups).forEach((groupName) => {
    const group = groups[groupName];
    html += `<div class="group-card">`;
    html += `<h2>Group ${groupName}</h2>`;
    html += `<div class="matches-grid">`;

    group.matches.forEach((match, matchIndex) => {
      html += `
        <div class="match-card">
          <div class="match-info">
              <span>${match.date}</span>
              <span>${match.time}</span>
              <span>${match.venue}</span>
          </div>
          <div class="match-team">
            <img src="images/flags/${match.code1}.svg" width="24" height="18"/>
            <span>${match.team1}</span>
            <input type="number" value="${match.score1 ?? ""}"
              ${isGroupLocked ? "disabled" : ""}
              data-group="${groupName}"
              data-match="${matchIndex}"
              data-team="1"
              min = "0"
              max = "9"
            />
          </div>
          <div class="match-team">
            <img src="images/flags/${match.code2}.svg" width="24" height="18"/>
            <span>${match.team2}</span>
            <input type="number" value="${match.score2 ?? ""}"
              ${isGroupLocked ? "disabled" : ""}
              data-group="${groupName}"
              data-match="${matchIndex}"
              data-team="2"
              min = "0"
              max = "9"
            />
          </div>
        </div>`;
    });

    html += `</div>`;
    html += `</div>`;
  });

  container.innerHTML = html;

  if (isGroupLocked) {
    document.getElementById("finish-group-btn").style.display = "none";
  }

  container.querySelectorAll("input").forEach((input) => {
    input.addEventListener("change", (e) => {
      const group = e.target.dataset.group;
      const matchIndex = Number(e.target.dataset.match);
      const team = e.target.dataset.team;
      const value = e.target.value === "" ? null : Number(e.target.value);

      if (0 > value || value > 9) {
        showWarning("Please enter a number between 0 and 9", e.target, 3000);
        e.target.value = "";
        return;
      }

      const match = groups[group].matches[matchIndex];

      if (team === "1") match.score1 = value;
      else if (team === "2") match.score2 = value;

      if (match.score1 !== null && match.score2 !== null) {
        match.played = true;
      }
      saveToLocalStorage();
    });
  });

  document.getElementById("finish-group-btn").addEventListener("click", () => {
    // step 1 — validate all matches are played
    const allPlayed = Object.keys(groups).every((groupName) =>
      groups[groupName].matches.every((match) => match.played),
    );

    if (!allPlayed) {
      showWarning(
        "Please complete all matches first!",
        document.getElementById("finish-group-btn"),
      );
      return;
    }

    // step 2 — calculate standings
    Object.keys(groups).forEach((groupName) => {
      const group = groups[groupName];
      calculateStandings(group.teams, group.matches);
      sortTeams(group.teams);
    });

    // step 4 — generate knockout
    generateKnockout(groups);
    // step 5 — update phase
    currentPhase = "round16";
    // step 6 — save to local storage
    saveToLocalStorage();
    renderKnockout();
    renderGroups();
  });
};

const renderKnockout = () => {
  document.getElementById("knockout-title").style.display = "flex";
  const container = document.getElementById("knockout-container");
  let html = "";

  const getTeamFlag = (teamName) => {
    for (const groupName of Object.keys(groups)) {
      const team = groups[groupName].teams.find((t) => t.name === teamName);
      if (team)
        return `<img src="images/flags/${team.code}.svg" width="24" height="18"/>`;
    }
    return "";
  };

  const roundOrder = ["round16", "quarters", "final"];

  roundOrder.forEach((roundName) => {
    const roundMatches = KnockoutRound[roundName];
    if (roundMatches.length === 0) return;

    const isLocked = roundName !== currentPhase;

    html += `<div class="knockout-round ${isLocked ? "locked" : ""}">`;
    html += `<h2>${roundName}</h2>`;
    html += `<table>
    <thead>
      <tr><th></th><th></th><th></th></tr>
    </thead>
    <tbody>`;

    roundMatches.forEach((match, matchIndex) => {
      html += `<tr>
      <td>${getTeamFlag(match.team1)}${match.team1}</td>
      <td>
        <input type="number" value="${match.score1 ?? ""}"
          ${isLocked ? "disabled" : ""}
          data-round="${roundName}"
          data-match="${matchIndex}"
          data-team="1"
          min = "0"
          max = "9"
        />
        <span class="score-sep">—</span>
        <input type="number" value="${match.score2 ?? ""}"
          ${isLocked ? "disabled" : ""}
          data-round="${roundName}"
          data-match="${matchIndex}"
          data-team="2"
          min = "0"
          max = "9"
        />
      </td>
      <td>${getTeamFlag(match.team2)}${match.team2}</td>
    </tr>`;
    });

    html += `</tbody></table>`;
  });

  container.innerHTML = html;

  if (currentPhase === "champion") {
    const champion = getWinner(KnockoutRound.final[0]);
    const flag = getTeamFlag(champion);
    document.getElementById("champion-flag").innerHTML = flag;
    document.getElementById("champion-name").innerHTML = champion;
    document.getElementById("champion-section").style.display = "block";

    // Play celebration music
    const audio = document.getElementById("celebration-audio");
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch((err) => console.log("Audio autoplay blocked:", err));
    }
    return;
  }

  container.querySelectorAll("input").forEach((input) => {
    input.addEventListener("change", (e) => {
      const round = e.target.dataset.round;
      const matchIndex = Number(e.target.dataset.match);
      const team = e.target.dataset.team;
      const value = e.target.value === "" ? null : Number(e.target.value);

      if (0 > value || value > 9) {
        showWarning("Please enter a number between 0 and 9", e.target, 3000);
        e.target.value = "";
        return;
      }

      const match = KnockoutRound[round][matchIndex];
      if (team === "1") match.score1 = value;
      else if (team === "2") match.score2 = value;

      if (match.score1 !== null && match.score2 !== null) {
        if (match.score1 === match.score2) {
          showWarning("No draws allowed in knockout!", e.target, 3000);
          match.score1 = null;
          match.score2 = null;
          match.played = false;
          e.target.value = "";
          return;
        }
        match.played = true;
      }

      const nextPhase = {
        round16: "quarters",
        quarters: "final",
        final: "champion",
      };

      const allPlayed = KnockoutRound[round].every((m) => m.played);
      if (allPlayed) {
        if (nextPhase[round] === "champion") {
          currentPhase = "champion";
        } else {
          KnockoutRound[nextPhase[round]] = generateNextRound(
            KnockoutRound[round],
          );
          currentPhase = nextPhase[round];
        }
        saveToLocalStorage();
        renderKnockout();
      } else {
        saveToLocalStorage();
      }
    });
  });
};

// entry point — runs when page loads
loadFromLocalStorage();
renderGroups();
if (currentPhase !== "group") {
  renderKnockout();
}
document.getElementById("reset-btn").addEventListener("click", resetTournament);

if (!document.getElementById("warning-styles")) {
  const style = document.createElement("style");
  style.id = "warning-styles";
  style.textContent = `
    @keyframes slideDown {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes slideUp {
      from { opacity: 1; transform: translateY(0); }
      to { opacity: 0; transform: translateY(-10px); }
    }
  `;
  document.head.appendChild(style);
}

const targetDate = new Date("2026-06-11T00:00:00").getTime();
const updateCountdown = () => {
  const now = new Date().getTime();
  const diff = targetDate - now;

  if (diff <= 0) {
    document.getElementById("countdown").innerHTML = "Started!";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
};

// update every second
updateCountdown();
setInterval(updateCountdown, 1000);
