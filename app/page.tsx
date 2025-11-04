export default function Home() {
  const players = [
    {
      ign: "TenZ",
      realName: "Tyson Ngo",
      nationality: "Canada",
      currentTeam: "Sentinels",
      csTeams: ["Cloud9"],
      role: "Duelist",
      csAchievements: [
        "ESL Pro League Season 9 - Americas participant",
        "DreamHack Open Atlanta 2017 participant",
        "iBUYPOWER Masters 2017 participant"
      ]
    },
    {
      ign: "nitr0",
      realName: "Nick Cannella",
      nationality: "USA",
      currentTeam: "M80 (Retired from Valorant)",
      csTeams: ["Team Liquid"],
      role: "IGL/Controller",
      csAchievements: [
        "Intel Grand Slam Season 1 Winner",
        "ESL One Cologne 2019 Champion",
        "DreamHack Masters Dallas 2019 Champion",
        "CS:GO Major - 2nd Place (ELEAGUE Boston 2018)"
      ]
    },
    {
      ign: "Stewie2K",
      realName: "Jake Yip",
      nationality: "USA",
      currentTeam: "T1 (Retired from Valorant)",
      csTeams: ["Cloud9", "SK Gaming", "Team Liquid", "Evil Geniuses"],
      role: "Initiator/IGL",
      csAchievements: [
        "ELEAGUE Major Boston 2018 Champion",
        "ESL Pro League Season 4 Finals Champion",
        "IEM Sydney 2018 Champion",
        "Intel Grand Slam Season 1 Winner"
      ]
    },
    {
      ign: "ScreaM",
      realName: "Adil Benrlitom",
      nationality: "Belgium",
      currentTeam: "Karmine Corp (Retired)",
      csTeams: ["Titan", "G2 Esports", "EnVyUs"],
      role: "Duelist",
      csAchievements: [
        "DreamHack Masters Malmö 2016 Champion",
        "ECS Season 2 Finals Champion",
        "Multiple major tournament appearances",
        "Known as 'Headshot Machine'"
      ]
    },
    {
      ign: "Ethan",
      realName: "Ethan Arnold",
      nationality: "USA",
      currentTeam: "Evil Geniuses (Retired)",
      csTeams: ["NRG Esports", "Evil Geniuses"],
      role: "Initiator",
      csAchievements: [
        "IEM Season XIV - Chicago Champion",
        "StarSeries i-League Season 7 Champion",
        "ESL One New York 2019 Champion"
      ]
    },
    {
      ign: "autimatic",
      realName: "Timothy Ta",
      nationality: "USA",
      currentTeam: "T1 (Retired from Valorant)",
      csTeams: ["Cloud9", "Gen.G"],
      role: "Sentinel",
      csAchievements: [
        "ELEAGUE Major Boston 2018 Champion",
        "ESL Pro League Season 4 Finals Champion",
        "IEM Sydney 2018 Champion"
      ]
    },
    {
      ign: "brax",
      realName: "Braxton Pierce",
      nationality: "USA",
      currentTeam: "Retired",
      csTeams: ["iBUYPOWER"],
      role: "Sentinel/Controller",
      csAchievements: [
        "Former top NA player before lifetime ban",
        "Multiple ESEA championships",
        "Known as swag in CS:GO"
      ]
    },
    {
      ign: "s0m",
      realName: "Sam Oh",
      nationality: "Canada/USA",
      currentTeam: "NRG Esports",
      csTeams: ["Complexity", "Gen.G"],
      role: "Controller/Duelist",
      csAchievements: [
        "Multiple ESL Pro League appearances",
        "DreamHack Open Winter 2018 Champion"
      ]
    },
    {
      ign: "reltuC",
      realName: "Skyler Cutler",
      nationality: "USA",
      currentTeam: "Evil Geniuses",
      csTeams: ["Complexity", "Extra Salt"],
      role: "Sentinel",
      csAchievements: [
        "Multiple ESL Pro League appearances",
        "DreamHack Open tournament participant"
      ]
    },
    {
      ign: "crashies",
      realName: "Austin Roberts",
      nationality: "USA",
      currentTeam: "NRG Esports",
      csTeams: ["Complexity", "Counter Logic Gaming"],
      role: "Initiator",
      csAchievements: [
        "ESL Pro League participant",
        "DreamHack Open Summer 2018 participant"
      ]
    },
    {
      ign: "FNS",
      realName: "Pujan Mehta",
      nationality: "Canada",
      currentTeam: "Free Agent",
      csTeams: ["Counter Logic Gaming", "Complexity", "Cloud9", "Team Envy"],
      role: "IGL/Sentinel",
      csAchievements: [
        "ESL Pro League Season 5 participant",
        "ESL One Cologne multiple appearances",
        "ELEAGUE Major participant"
      ]
    },
    {
      ign: "hazed",
      realName: "James Cobb",
      nationality: "USA",
      currentTeam: "Retired",
      csTeams: ["Counter Logic Gaming", "Team Liquid"],
      role: "IGL/Initiator",
      csAchievements: [
        "ESL ESEA Pro League Season 1 Champion",
        "Multiple major tournament appearances",
        "Long-time NA tier 1 competitor"
      ]
    },
    {
      ign: "steel",
      realName: "Joshua Nissan",
      nationality: "Canada",
      currentTeam: "T1 (Retired)",
      csTeams: ["iBUYPOWER", "Torqued"],
      role: "IGL/Sentinel",
      csAchievements: [
        "Multiple ESEA championships",
        "Former top NA IGL before lifetime ban"
      ]
    },
    {
      ign: "nAts",
      realName: "Ayaz Akhmetshin",
      nationality: "Russia",
      currentTeam: "Team Liquid",
      csTeams: ["Nemiga Gaming"],
      role: "Sentinel",
      csAchievements: [
        "CIS Pro League participant",
        "Multiple tier 1/2 tournament appearances"
      ]
    },
    {
      ign: "Jamppi",
      realName: "Elias Olkkonen",
      nationality: "Finland",
      currentTeam: "Team Liquid",
      csTeams: ["ENCE Academy", "SJ Gaming"],
      role: "Sentinel/Flex",
      csAchievements: [
        "Rising star in EU CS:GO before VAC ban",
        "Multiple tier 2 tournament wins"
      ]
    },
    {
      ign: "Sayf",
      realName: "Saif Jibraeel",
      nationality: "United Kingdom",
      currentTeam: "Team Vitality",
      csTeams: ["BIG", "Endpoint"],
      role: "Duelist",
      csAchievements: [
        "ESL UK Premiership participant",
        "Various tier 2 EU tournaments"
      ]
    },
    {
      ign: "ANGE1",
      realName: "Kyrylo Karasov",
      nationality: "Ukraine",
      currentTeam: "NAVI",
      csTeams: ["HellRaisers"],
      role: "IGL/Controller",
      csAchievements: [
        "DreamHack Open Winter 2016 Champion",
        "Multiple major tournament appearances",
        "Long-time CIS tier 1 IGL"
      ]
    },
    {
      ign: "Zyppan",
      realName: "Dmitry Solomonov",
      nationality: "Russia",
      currentTeam: "NAVI",
      csTeams: ["Nemiga Gaming"],
      role: "Flex",
      csAchievements: [
        "CIS minor championship appearances",
        "Multiple tier 1/2 CIS tournaments"
      ]
    },
    {
      ign: "Shao",
      realName: "Andrey Kiprsky",
      nationality: "Russia",
      currentTeam: "NAVI",
      csTeams: ["Nemiga Gaming"],
      role: "Initiator",
      csAchievements: [
        "CIS Pro League participant",
        "Multiple tier 1 CIS tournaments"
      ]
    },
    {
      ign: "zyppan",
      realName: "Pontus Eek",
      nationality: "Sweden",
      currentTeam: "Fnatic",
      csTeams: ["Fnatic"],
      role: "Flex",
      csAchievements: [
        "ESL Pro League participant",
        "IEM tournament appearances"
      ]
    },
    {
      ign: "SEIDER",
      realName: "Kevin Larivière",
      nationality: "Canada",
      currentTeam: "M80",
      csTeams: ["Luminosity Gaming", "Envy"],
      role: "Sentinel",
      csAchievements: [
        "ESL Pro League participant",
        "Multiple tier 1 NA tournaments"
      ]
    },
    {
      ign: "zander",
      realName: "Alexander Dinh",
      nationality: "USA",
      currentTeam: "M80",
      csTeams: ["Mythic"],
      role: "Controller/IGL",
      csAchievements: [
        "ESEA Advanced competitor",
        "Multiple tier 2 NA tournaments"
      ]
    },
    {
      ign: "penny",
      realName: "Casey McIlwaine",
      nationality: "USA",
      currentTeam: "M80",
      csTeams: ["Complexity"],
      role: "Duelist",
      csAchievements: [
        "ESL Pro League participant",
        "Rising NA talent in CS:GO"
      ]
    }
  ];

  return (
    <div className="container">
      <header className="header">
        <h1>Valorant Players from CS:GO</h1>
        <p>Professional Valorant players who competed in tier 1 Counter-Strike competitions</p>
      </header>

      <div className="players-grid">
        {players.map((player, index) => (
          <div key={index} className="player-card">
            <div className="player-header">
              <div className="player-name">{player.ign}</div>
              <div className="real-name">{player.realName}</div>
            </div>

            <div className="player-info">
              <div className="info-row">
                <span className="info-label">Nationality</span>
                <span className="info-value">{player.nationality}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Current Team</span>
                <span className="info-value">{player.currentTeam}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Role</span>
                <span className="info-value">{player.role}</span>
              </div>
              <div className="info-row">
                <span className="info-label">CS:GO Teams</span>
                <span className="info-value">{player.csTeams.join(", ")}</span>
              </div>
            </div>

            <div className="cs-achievements">
              <h3>CS:GO Achievements</h3>
              <ul className="achievement-list">
                {player.csAchievements.map((achievement, idx) => (
                  <li key={idx}>{achievement}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="stats-section">
        <h2>Statistics</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{players.length}</div>
            <div className="stat-label">Total Players</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {players.filter(p => p.csAchievements.some(a => a.toLowerCase().includes('champion') || a.toLowerCase().includes('winner'))).length}
            </div>
            <div className="stat-label">Major Champions</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {new Set(players.flatMap(p => p.csTeams)).size}
            </div>
            <div className="stat-label">CS:GO Orgs Represented</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {new Set(players.map(p => p.nationality)).size}
            </div>
            <div className="stat-label">Countries</div>
          </div>
        </div>
      </div>
    </div>
  );
}
