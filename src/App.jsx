import "./App.css";

const games = [
  {
    id: 1,
    date: "March 2, 2026",
    opponent: "@ Wizards",
    location: "Away",
    time: "7:00 PM ET",
    venue: "Capital One Arena",
    link: "https://www.nba.com/rockets/schedule",
  },


  {
    id: 2,
    date: "March 5, 2026",
    opponent: "vs Warriors",
    location: "Home",
    time: "7:30 PM ET",
    venue: "Toyota Center",
    link: "https://www.nba.com/rockets/schedule",
  },  

  {
    id: 3,
    date: "March 6, 2026",
    opponent: "vs Trail Blazers",
    location: "Home",
    time: "8:00 PM ET",
    venue: "Toyota Center",
    link: "https://www.nba.com/rockets/schedule",
  },

  {
    id: 4,
    date: "March 8, 2026",
    opponent: "@ Spurs",
    location: "Away",
    time: "8:00 PM ET",
    venue: "Frost Bank Center",
    link: "https://www.nba.com/rockets/schedule",
  },

  {
    id: 5,
    date: "March 10, 2026",
    opponent: "vs Raptors",
    location: "Home",
    time: "8:00 PM ET",
    venue: "Toyota Center",
    link: "https://www.nba.com/rockets/schedule",
  },

  {
    id: 6,
    date: "March 11, 2026",
    opponent: "@ Nuggets",
    location: "Away",
    time: "10:00 PM ET",
    venue: "Ball Arena",
    link: "https://www.nba.com/rockets/schedule",
  },

  {
    id: 7,
    date: "March 13, 2026",
    opponent: "vs Pelicans",
    location: "Home",
      time: "8:00 PM ET",
    venue: "Toyota Center",
    link: "https://www.nba.com/rockets/schedule",
  },

  {
    id: 8,
    date: "March 16, 2026",
    opponent: "vs Lakers",
    location: "Home",
    time: "9:30 PM ET",
    venue: "Toyota Center",
    link: "https://www.nba.com/rockets/schedule",
  },

  {
    id: 9,
    date: "March 18, 2026",
    opponent: "vs Lakers",
    location: "Home",
    time: "9:30 PM ET",
    venue: "Toyota Center",
    link: "https://www.nba.com/rockets/schedule",
  },

  {
    id: 10,
    date: "March 20, 2026",
    opponent: "vs Hawks",
    location: "Home",
    time: "8:00 PM ET",
    venue: "Toyota Center",
    link: "https://www.nba.com/rockets/schedule",
  },

];



function GameCard({ date, opponent, location, time, venue, link }) {
  return (
    <article className="card">
      <h3>{opponent}</h3>
      <p>{date}</p>
      <p>{time}</p>
      <p>{location}</p>
      {venue && <p>{venue}</p>}
      <a href={link} target="_blank" rel="noopener noreferrer">
        View Game
      </a>
    </article>
  );
}



function App() {
  return (
    <main className="app">
      <h1>Houston Rockets Next 10 Games</h1>
      <p>Upcoming schedule for Rockets fans.</p>

      <section className="grid">
        {games.map((game) => (
          <GameCard key={game.id} {...game} />
        ))}

      </section>
    </main>
  );
}

export default App;
