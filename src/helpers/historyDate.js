const historyDate = [
  {
    id: 1,
    category: 'Famous Cricket Matches in History',
    image: require('../../assets/home/famous.png'),
    img: require('../../assets/detailed/history.png'),
    rules: [
      {
        title: 'Key Milestones in Cricket History',
        texts: [
          '1877 – The first-ever Test match was played between England and Australia in Melbourne.',
          '1882 – The birth of the Ashes rivalry after Australia defeated England at The Oval.',
          '1909 – The International Cricket Council (ICC) was founded.',
          '1971 – The first One Day International (ODI) was played between Australia and England.',
          '1975 – The first-ever Cricket World Cup was held in England, won by West Indies.',
          '2003 – T20 cricket gained popularity, leading to the first T20 World Cup in 2007.',
          '2008 – The Indian Premier League (IPL) revolutionized franchise cricket.',
          '2019 – England won the most dramatic World Cup final, defeating New Zealand on boundary count',
        ],
      },
    ],
  },
  {
    id: 2,
    category: 'Short History',
    image: require('../../assets/home/history.png'),
    rules: [
  {
    id: 1,
    title: '1983 Cricket World Cup Final – India vs. West Indies',
    team1: 'India',
    team2: 'West Indies',
    team1Flag: require('../../assets/history/India.png'),
    team2Flag: require('../../assets/history/WestIndies.png'),
    venue: "Lord’s, England",
    date: 'June 25, 1983',
    winner: 'India (by 43 runs)',
    whyFamous: [
      'India, led by Kapil Dev, stunned the dominant West Indies, who were two-time defending champions.',
      'India posted a modest 183 all out, with Kris Srikkanth top-scoring with 38.',
      'West Indies seemed on track but were bowled out for 140, with Mohinder Amarnath taking crucial wickets.',
      'This victory changed Indian cricket forever, inspiring a new generation.'
    ],
  },
  {
    id: 2,
    title: '2005 Ashes 2nd Test – England vs. Australia (Edgbaston)',
    team1: 'England',
    team2: 'Australia',
    team1Flag: require('../../assets/history/England.png'),
    team2Flag: require('../../assets/history/Australia.png'),
    venue: 'Edgbaston, England',
    date: 'August 4-7, 2005',
    winner: 'England (by 2 runs)',
    whyFamous: [
      'One of the closest Test matches ever!',
      'England set a target of 282 for Australia, and Shane Warne, Brett Lee, and Michael Kasprowicz almost pulled off a miracle chase.',
      'Kasprowicz was dismissed with Australia just 2 runs short, giving England their most dramatic Ashes win.'
    ],
  },
  {
    id: 3,
    title: '1999 Cricket World Cup Semi-final – Australia vs. South Africa',
    team1: 'Australia',
    team2: 'South Africa',
    team1Flag: require('../../assets/history/Australia.png'),
    team2Flag: require('../../assets/history/SouthAfrica.png'),
    venue: 'Edgbaston, England',
    date: 'June 17, 1999',
    winner: 'Match tied (Australia advanced)',
    whyFamous: [
      'One of the most heartbreaking moments in cricket history!',
      'Chasing 214, South Africa needed 1 run from 4 balls with Lance Klusener at the crease.',
      'A mix-up with Allan Donald led to a run-out, and the match ended in a tie.',
      'Australia advanced to the final because they had beaten South Africa in the Super Six stage.'
    ],
  },
  {
    id: 4,
    title: '2019 Cricket World Cup Final – England vs. New Zealand',
    team1: 'England',
    team2: 'New Zealand',
    team1Flag: require('../../assets/history/England.png'),
    team2Flag: require('../../assets/history/NewZealand.png'),
    venue: 'Lord’s, England',
    date: 'July 14, 2019',
    winner: 'England (via boundary count after Super Over tie)',
    whyFamous: [
      'The most dramatic World Cup final in history!',
      'England and New Zealand both scored 241 runs, forcing a Super Over.',
      'The Super Over also ended in a tie, but England won based on the boundary count rule (26 to New Zealand’s 17).',
      'Ben Stokes’ heroic innings and the controversial overthrow deflection added to the drama.'
    ],
  },
  {
    id: 5,
    title: '2001 Kolkata Test – India vs. Australia',
    team1: 'India',
    team2: 'Australia',
    team1Flag: require('../../assets/history/India.png'),
    team2Flag: require('../../assets/history/Australia.png'),
    venue: 'Eden Gardens, India',
    date: 'March 11-15, 2001',
    winner: 'India (by 171 runs)',
    whyFamous: [
      'India was forced to follow-on after trailing by 274 runs.',
      'VVS Laxman (281) & Rahul Dravid (180) scripted a historic comeback with a 376-run partnership.',
      'Harbhajan Singh’s hat-trick helped India bowl out Australia and complete one of the greatest Test match turnarounds.'
    ],
  },
  {
    id: 6,
    title: '2007 T20 World Cup Final – India vs. Pakistan',
    team1: 'India',
    team2: 'Pakistan',
    team1Flag: require('../../assets/history/India.png'),
    team2Flag: require('../../assets/history/Pakistan.png'),
    venue: 'Johannesburg, South Africa',
    date: 'September 24, 2007',
    winner: 'India (by 5 runs)',
    whyFamous: [
      'First-ever T20 World Cup Final between arch-rivals India and Pakistan.',
      'India set 157/5, with Gautam Gambhir scoring 75.',
      'Pakistan needed 13 off the final over, and MS Dhoni gave the ball to Joginder Sharma.',
      'Misbah-ul-Haq’s scoop shot was caught by Sreesanth, sealing India\'s victory.'
    ],
  },
  {
    id: 7,
    title: '438 Game – South Africa vs. Australia (2006)',
    team1: 'South Africa',
    team2: 'Australia',
    team1Flag: require('../../assets/history/SouthAfrica.png'),
    team2Flag: require('../../assets/history/Australia.png'),
    venue: 'Johannesburg, South Africa',
    date: 'March 12, 2006',
    winner: 'South Africa (by 1 wicket)',
    whyFamous: [
      'Highest successful chase in ODI history (438 runs).',
      'Australia posted a world-record 434/4 in 50 overs, with Ricky Ponting scoring 164.',
      'South Africa chased it down with Herschelle Gibbs (175) and Mark Boucher (winning runs).'
    ],
  },
  {
    id: 8,
    title: '2016 T20 World Cup Final – West Indies vs. England',
    team1: 'West Indies',
    team2: 'England',
    team1Flag: require('../../assets/history/WestIndies.png'),
    team2Flag: require('../../assets/history/England.png'),
    venue: 'Kolkata, India',
    date: 'April 3, 2016',
    winner: 'West Indies (by 4 wickets)',
    whyFamous: [
      'England set a target of 156/9.',
      'West Indies needed 19 runs off the final over.',
      'Carlos Brathwaite hit four consecutive sixes off Ben Stokes to win it.',
      '"Remember the name!" – Ian Bishop’s famous commentary line.'
    ],
  },
  {
    id: 9,
    title: 'Pakistan’s 1992 World Cup Triumph',
    team1: 'Pakistan',
    team2: 'England',
    team1Flag: require('../../assets/history/Pakistan.png'),
    team2Flag: require('../../assets/history/England.png'),
    venue: 'Melbourne, Australia',
    date: 'March 25, 1992',
    winner: 'Pakistan (by 22 runs)',
    whyFamous: [
      'Pakistan, led by Imran Khan, won their first World Cup.',
      'Set a target of 250, England was bowled out for 227.',
      'Wasim Akram’s legendary spell (3/49) turned the game.'
    ],
  },
  {
    id: 10,
    title: 'Chennai Test 1986 – India vs. Australia (Tied Test)',
    team1: 'India',
    team2: 'Australia',
    team1Flag: require('../../assets/history/India.png'),
    team2Flag: require('../../assets/history/Australia.png'),
    venue: 'Chepauk, Chennai',
    date: 'September 18-22, 1986',
    winner: 'Tied Test',
    whyFamous: [
      'Only the second tied Test in cricket history.',
      'India needed 4 runs off the last over, with 1 wicket in hand.',
      'Maninder Singh was given out LBW on the penultimate ball, resulting in a historic tie.'
    ],
  },
],
},
];

export default historyDate;
