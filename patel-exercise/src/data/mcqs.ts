export interface MCQQuestion {
  id: string;
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const MCQ_BANK: Record<string, MCQQuestion[]> = {
  "Cricket Practice": [
    {
      id: "cr-1",
      category: "Cricket Practice",
      question: "How many ball deliveries make up a standard completed over in a professional cricket match?",
      options: ["4 deliveries", "6 deliveries", "8 deliveries", "5 deliveries"],
      correctIndex: 1,
      explanation: "A standard cricket over consists of 6 legal deliveries bowled from one end of the pitch to the other."
    },
    {
      id: "cr-2",
      category: "Cricket Practice",
      question: "Which legendary batsman is universally referred to as the 'Little Master' with 100 international centuries?",
      options: ["Sachin Tendulkar", "Brian Lara", "Ricky Ponting", "Virat Kohli"],
      correctIndex: 0,
      explanation: "Sachin Tendulkar holds the record of 100 international centuries and is famously called the 'Little Master' or 'Master Blaster'."
    },
    {
      id: "cr-3",
      category: "Cricket Practice",
      question: "What are the dimensions of the rectangular pitch in cricket from wicket to wicket?",
      options: ["20 yards", "22 yards", "24 yards", "26 yards"],
      correctIndex: 1,
      explanation: "A standard cricket pitch is 22 yards (20.12 meters) long between the wickets."
    },
    {
      id: "cr-4",
      category: "Cricket Practice",
      question: "In cricket, what is the term used when a bowler dismisses three batsmen with three consecutive deliveries?",
      options: ["Hat-trick", "Triple Strike", "Bowl-out", "Perfect Over"],
      correctIndex: 0,
      explanation: "A bowler gets a 'hat-trick' when they take three wickets in three consecutive deliveries during a match."
    },
    {
      id: "cr-5",
      category: "Cricket Practice",
      question: "Which country won the inaugural ICC Men's T20 World Cup held in South Africa in 2007?",
      options: ["Australia", "Pakistan", "India", "West Indies"],
      correctIndex: 2,
      explanation: "India beat Pakistan in a thrilling final to win the historic inaugural ICC Men's T20 World Cup in 2007."
    }
  ],
  "Football Agility": [
    {
      id: "ft-1",
      category: "Football Agility",
      question: "Which country has won the most FIFA World Cup titles in football history?",
      options: ["Germany", "Italy", "Argentina", "Brazil"],
      correctIndex: 3,
      explanation: "Brazil has won the FIFA World Cup 5 times (1958, 1962, 1970, 1994, 2002), more than any other nation."
    },
    {
      id: "ft-2",
      category: "Football Agility",
      question: "What is the standard length of a professional football (soccer) match, excluding extra time?",
      options: ["80 minutes", "90 minutes", "100 minutes", "120 minutes"],
      correctIndex: 1,
      explanation: "A standard professional association football match lasts exactly 90 minutes, divided into two 45-minute halves."
    },
    {
      id: "ft-3",
      category: "Football Agility",
      question: "Which famous football player is known as 'El Pulga' (The Flea) and has won a record number of Ballon d'Or awards?",
      options: ["Cristiano Ronaldo", "Lionel Messi", "Neymar Jr", "Kylian Mbappé"],
      correctIndex: 1,
      explanation: "Lionel Messi is nicknamed 'El Pulga' for his short stature, low center of gravity, and incredible agile dribbling style."
    },
    {
      id: "ft-4",
      category: "Football Agility",
      question: "What is the distance of the penalty spot from the goal line in a standard football match?",
      options: ["10 yards", "11 meters (12 yards)", "9 meters", "13 yards"],
      correctIndex: 1,
      explanation: "The penalty mark is located exactly 11 meters (or 12 yards) from the center of the goals."
    },
    {
      id: "ft-5",
      category: "Football Agility",
      question: "Which football club won the historic treble of Premier League, FA Cup, and UEFA Champions League in 1999?",
      options: ["Manchester United", "Liverpool FC", "Arsenal FC", "Chelsea FC"],
      correctIndex: 0,
      explanation: "Sir Alex Ferguson led Manchester United to an unprecedented English treble of silverware in the magnificent 1998-1999 season."
    }
  ],
  "Basketball Warmup": [
    {
      id: "bk-1",
      category: "Basketball Warmup",
      question: "How many players from each team are allowed on the court simultaneously during a standard basketball game?",
      options: ["4 players", "5 players", "6 players", "7 players"],
      correctIndex: 1,
      explanation: "A basketball team lists several players, but exactly 5 active players from each team are permitted on the court at once."
    },
    {
      id: "bk-2",
      category: "Basketball Warmup",
      question: "What is the height of a regulation NBA basketball rim from the court floor?",
      options: ["9 feet", "10 feet", "11 feet", "12 feet"],
      correctIndex: 1,
      explanation: "A regulation basketball hoop/rim is positioned exactly 10 feet (3.05 meters) above the gym floor."
    },
    {
      id: "bk-3",
      category: "Basketball Warmup",
      question: "Which legendary player wears the silhouette that forms the official logo of the NBA?",
      options: ["Michael Jordan", "Kobe Bryant", "Jerry West", "Magic Johnson"],
      correctIndex: 2,
      explanation: "Jerry West, the legendary Los Angeles Lakers guard and executive, is the physical silhouette driving the iconic NBA logo design logo."
    },
    {
      id: "bk-4",
      category: "Basketball Warmup",
      question: "How many seconds does a team have to attempt a shot before a shot-clock violation in the NBA?",
      options: ["20 seconds", "24 seconds", "30 seconds", "35 seconds"],
      correctIndex: 1,
      explanation: "The NBA uses a 24-second shot-clock to keep gameplay high-speed and fast-paced."
    },
    {
      id: "bk-5",
      category: "Basketball Warmup",
      question: "Who is the NBA's all-time leading scorer, surpassing Kareem Abdul-Jabbar's long-standing record?",
      options: ["LeBron James", "Michael Jordan", "Wilt Chamberlain", "Stephen Curry"],
      correctIndex: 0,
      explanation: "LeBron James historically broke Kareem Abdul-Jabbar's career scoring record of 38,387 points in February 2023."
    }
  ],
  "Tennis Alignment": [
    {
      id: "tn-1",
      category: "Tennis Alignment",
      question: "Which major tournament represents the only Grand Slam championship played on grass courts?",
      options: ["US Open", "French Open", "Wimbledon", "Australian Open"],
      correctIndex: 2,
      explanation: "Wimbledon, held in London, England, is the oldest tennis tournament in the world and remains the only Slam played on classic grass."
    },
    {
      id: "tn-2",
      category: "Tennis Alignment",
      question: "What is the score name in tennis representing a score of zero?",
      options: ["Nil", "Zero", "Love", "Nought"],
      correctIndex: 2,
      explanation: "In tennis scoring, 'Love' represents a score of zero, likely derived from the French word 'l'oeuf' meaning 'egg' due to its shape."
    },
    {
      id: "tn-3",
      category: "Tennis Alignment",
      question: "Which male player has won the most French Open (Roland Garros) singles titles in tennis history?",
      options: ["Roger Federer", "Rafael Nadal", "Novak Djokovic", "Pete Sampras"],
      correctIndex: 1,
      explanation: "Rafael Nadal has won an astonishing 14 French Open singles titles, cementing his title as the undisputed 'King of Clay'."
    },
    {
      id: "tn-4",
      category: "Tennis Alignment",
      question: "What is it called when a server places a legal serve that is untouched by the receiver, winning the point?",
      options: ["Fault", "Ace", "Let", "Smash"],
      correctIndex: 1,
      explanation: "An 'Ace' is a legal serve that remains completely untouched by the receiver's racket, instantly scoring a point."
    },
    {
      id: "tn-5",
      category: "Tennis Alignment",
      question: "How many consecutive points must a player win to claim a standard game of tennis from 'Deuce'?",
      options: ["1 point", "2 points", "3 points", "4 points"],
      correctIndex: 1,
      explanation: "Once a game reaches the 'Deuce' tie (40-40), a player must win two consecutive points (Advantage and Game Point) to claim it."
    }
  ],
  "Badminton Reflexes": [
    {
      id: "bd-1",
      category: "Badminton Reflexes",
      question: "What is the aerodynamic projectile called that is hit back and forth in badminton?",
      options: ["Ball", "Shuttlecock", "Birdie-ball", "Racket-puck"],
      correctIndex: 1,
      explanation: "Modern badminton uses a cone-shaped shuttlecock (or birdie) made of 16 goose feathers or simple nylon mesh."
    },
    {
      id: "bd-2",
      category: "Badminton Reflexes",
      question: "Which country has historically dominated badminton, winning the most Thomas Cup tournament victories?",
      options: ["China", "Indonesia", "Malaysia", "Denmark"],
      correctIndex: 1,
      explanation: "Indonesia has won the men's team badminton Thomas Cup world championship a record 14 times."
    },
    {
      id: "bd-3",
      category: "Badminton Reflexes",
      question: "What is the standard winning score for a single game in modern professional badminton?",
      options: ["15 points", "21 points", "25 points", "30 points"],
      correctIndex: 1,
      explanation: "Under BWF rules, games are played to 21 points, and a side must win by at least 2 points (capped at 30)."
    },
    {
      id: "bd-4",
      category: "Badminton Reflexes",
      question: "Which of these is the term for a soft, tactical shot hit just barely over the net in badminton?",
      options: ["Smash", "Clear", "Drop shot", "Drive"],
      correctIndex: 2,
      explanation: "A 'Drop shot' is hit softly downward to fall very close to the opponent's net, catching them off guard."
    },
    {
      id: "bd-5",
      category: "Badminton Reflexes",
      question: "Is it legal for a badminton player's racket or body to touch the net during a live rally?",
      options: ["Yes, anytime", "No, it is a fault", "Only if the shuttle is on the opponent's side", "Yes, but only on backhand"],
      correctIndex: 1,
      explanation: "Under international BWF rules, touching the net with the racket, body, or clothing while the shuttle is in play is a fault."
    }
  ]
};

// Return fallback questions if an unrecognized category is selected
export function getMCQQuestionsByCategory(category: string): MCQQuestion[] {
  const norm = category.toLowerCase().trim();

  // Smart matching for user entered terms or shortcut select
  if (norm.includes("cricket")) {
    return MCQ_BANK["Cricket Practice"];
  }
  if (norm.includes("football") || norm.includes("soccer")) {
    return MCQ_BANK["Football Agility"];
  }
  if (norm.includes("basketball")) {
    return MCQ_BANK["Basketball Warmup"];
  }
  if (norm.includes("tennis")) {
    return MCQ_BANK["Tennis Alignment"];
  }
  if (norm.includes("badminton")) {
    return MCQ_BANK["Badminton Reflexes"];
  }

  // Exact lookup matches
  const list = MCQ_BANK[category];
  if (list && list.length > 0) {
    return list;
  }

  // General Sports Fallback if it is an unrecognized custom sport
  return [
    {
      id: "fb-sp1",
      category: "Sports general knowledge",
      question: "How long is a standard marathon race in miles and kilometers?",
      options: ["20 miles / 32 km", "26.2 miles / 42.195 km", "30 miles / 48 km", "22.5 miles / 36 km"],
      correctIndex: 1,
      explanation: "A standard Olympic marathon is exactly 26 miles and 385 yards, which translates to 42.195 kilometers."
    },
    {
      id: "fb-sp2",
      category: "Sports general knowledge",
      question: "In the Olympic Games, what do the five colored rings represent?",
      options: ["Five founding athletes", "Five sports categories", "Five draft regions (Africa, Americas, Asia, Europe, Oceania)", "Five core values"],
      correctIndex: 2,
      explanation: "The Olympic rings represent the five main inhabited continents of the world united by the spirit of sportsmanship."
    },
    {
      id: "fb-sp3",
      category: "Sports general knowledge",
      question: "Which racket sport is considered the fastest on earth, with shuttle speeds reaching over 400 km/h?",
      options: ["Tennis", "Table Tennis", "Squash", "Badminton"],
      correctIndex: 3,
      explanation: "Badminton holds the Guinness record as the fastest sport, with hard smashes clocked at over 400 kilometers per hour."
    },
    {
      id: "fb-sp4",
      category: "Sports general knowledge",
      question: "How many players are on the field for one team in a standard baseball game?",
      options: ["7 players", "9 players", "11 players", "10 players"],
      correctIndex: 1,
      explanation: "A baseball team has exactly nine players in the defensive lineup on the field at any one time."
    },
    {
      id: "fb-sp5",
      category: "Sports general knowledge",
      question: "Which country is credited with the modern invention and early rules of association football?",
      options: ["England", "ancient Greece", "Brazil", "France"],
      correctIndex: 0,
      explanation: "While kicking games occurred historically, the modern rules and Association Football were drafted in England in 1863."
    }
  ];
}
