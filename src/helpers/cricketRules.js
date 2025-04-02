
const cricketRules = [
  {
    category: 'Basic Rules',
    title: '🏏 Basic Rules',
    image: require('../../assets/home/basic.png'),
    img: require('../../assets/detailed/basic.png'),
    id: 1,
    rules: [
        
      {
        title: 'Objective of the Game',
        texts: [
          'Cricket is played between two teams of 11 players each.',
          'The aim is to score more runs than the opponent while ensuring the opposing team is all out or fails to chase the target within the allotted overs.'
        ],
      },
      {
        title: 'Match Formats & Duration',
        texts: [
          'Test Cricket – The longest format, played over five days, each team gets two innings.',
          'One Day Internationals (ODIs) – Each team gets 50 overs; the match lasts about 7–8 hours.',
          'T20 Cricket – A fast-paced game where each team gets 20 overs; lasts around 3 hours.',
          'The Hundred & T10 – Newer formats with even fewer overs for faster games.'
        ],
      },
      {
        title: 'Scoring Runs',
        texts: [
          'Runs are scored by running between the wickets or hitting boundaries (4s & 6s).',
          'Extras such as wides, no-balls, and leg-byes add to the team’s total.'
        ],
      },
      {
        title: 'Fielding Positions & Player Roles',
        texts: [
          'Batting team has two players on the pitch at a time.',
          'Bowling team places fielders strategically at positions like Slip, Cover, Mid-Wicket, etc.'
        ],
      }
    ]
  },
  {
    category: 'Batting Rules',
    title: '⚡ Batting Rules',
    image: require('../../assets/home/batting.png'),
    img: require('../../assets/detailed/batting.png'),
    id: 2, 
    rules: [
   
      {
        title: 'Stance & Crease Awareness',
        texts: [
          'Batters must stand behind the crease to avoid being stumped or run out.',
          'Proper grip and stance help play different kinds of shots effectively.'
        ],
      },
      {
        title: 'Types of Shots & Techniques',
        texts: [
          'Defensive Shots: Forward defense, backfoot defense.',
          'Attacking Shots: Cover drive, pull shot, hook shot, sweep shot.',
          'Unorthodox Shots: Reverse sweep, switch hit, scoop shot.'
        ],
      },
      {
        title: 'Running Between the Wickets',
        texts: [
          'Batters must communicate well and decide when to run.',
          'Quick singles, doubles, and triples are essential for rotating the strike.'
        ],
      },
      {
        title: 'No-Ball & Free Hit Rules for Batters',
        texts: [
          'A no-ball occurs due to overstepping, high full tosses, or dangerous deliveries.',
          'Free hits are awarded after a front-foot no-ball, allowing the batter to play freely.'
        ],
      },
      {
        title: 'Handling the Ball Rule',
        texts: [
          'A batter cannot use their hand to stop the ball deliberately, or they can be given out.'
        ],
      }
    ]
  },
  {
    category: 'Bowling Rules',
    title: '🎯 Bowling Rules',
    image: require('../../assets/home/bowling.png'),
    img: require('../../assets/detailed/bowling.png'),
    id: 3, 
    rules: [
  
      {
        title: 'Bowling Action & Fair Delivery',
        texts: [
          'The bowler must not extend their elbow beyond 15 degrees while delivering.',
          'The front foot must land behind the popping crease.'
        ],
      },
      {
        title: 'Types of Bowling',
        texts: [
          'Fast Bowling – Swing, seam, yorkers, bouncers.',
          'Spin Bowling – Off-spin, leg-spin, doosra, googly, carrom ball.'
        ],
      },
      {
        title: 'No-Ball & Wide Ball Rules',
        texts: [
          'A no-ball results in an extra run and a free hit.',
          'A wide ball is when the delivery is too far outside the batter’s reach.'
        ],
      },
      {
        title: 'Bouncers & Beamers',
        texts: [
          'Only one bouncer per over is allowed in ODIs and T20s.',
          'Beamers (waist-high full tosses) are illegal and can lead to penalties for the bowler.'
        ],
      }
    ]
  },
  {
    category: 'Fielding & Wicketkeeping',
    title: '🧤 Fielding & Wicketkeeping',
    image: require('../../assets/home/fielding.png'),
    img: require('../../assets/detailed/fielding.png'),
    id: 4, 
    rules: [
   
      {
        title: 'Fielding Restrictions & Powerplays',
        texts: [
          'Powerplays in ODIs & T20s:',
          'First 10 overs (ODI) & first 6 overs (T20): Only two fielders outside the 30-yard circle.',
          'After Powerplay: More fielders can be placed outside the circle.'
        ],
      },
      {
        title: 'Catching, Stopping & Throwing',
        texts: [
          'Fielders must take catches cleanly before the ball touches the ground.',
          'Overthrows occur if the ball is thrown beyond the wicketkeeper or bowler.'
        ],
      },
      {
        title: 'Wicketkeeper’s Role',
        texts: [
          'Stands behind the stumps to collect deliveries and attempt stumpings or catches.',
          'Cannot move before the ball is bowled; otherwise, it’s called encroachment.'
        ],
      },
      {
        title: 'Stumpings & Caught Behind',
        texts: [
          'A stumping happens when the keeper removes the bails before the batter gets back to the crease.',
          'A caught-behind dismissal occurs when the batter edges the ball, and the wicketkeeper catches it.'
        ],
      }
    ]
  },
  {
    category: 'Special Rules',
    title: '🛠️ Special Rules',
    image: require('../../assets/home/special.png'),
    img: require('../../assets/detailed/special.png'),
    id: 5, 
    rules: [
  
      {
        title: 'Duckworth-Lewis (DLS) Method',
        texts: [
          'Used in rain-affected matches to adjust targets based on resources available.'
        ],
      },
      {
        title: 'Super Over Rules',
        texts: [
          'Used to break ties in limited-overs matches.',
          'Each team gets one over (6 balls) to score as many runs as possible.',
          'If still tied, another Super Over may be played, or the team with more boundaries wins.'
        ],
      },
      {
        title: 'Mankading (Run Out at the Non-Striker\'s End)',
        texts: [
          'If the non-striker leaves the crease before the ball is bowled, the bowler can run them out.'
        ],
      },
      {
        title: 'Powerplays & Fielding Restrictions',
        texts: [
          'Limited-overs matches have Powerplays that restrict fielding placements.'
        ],
      },
      {
        title: 'Timed Out & Other Rare Dismissals',
        texts: [
          'A batter must take their position within 3 minutes, or they are out.',
          'Rare dismissals like hitting the ball twice or obstructing the field can also occur.'
        ],
      },
      {
        title: 'Substitutes & Concussion Replacements',
        texts: [
          'Fielding substitutes can replace an injured player but cannot bat or bowl.',
          'If a player has a concussion, a like-for-like replacement is allowed.'
        ],
      }
    ]
  },
];

export default cricketRules;