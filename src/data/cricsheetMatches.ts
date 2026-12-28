import type { Match } from "@/types/sports";

// Auto-generated from official Cricsheet ball-by-ball JSON archives (https://cricsheet.org/matches/)
// Total matches indexed across 8 archives: 3571 | Imported full scorecards: 15

export const CRICSHEET_MATCHES: Match[] = [
  {
    "id": "cricsheet-1566850",
    "sport": "cricket",
    "leagueId": "icc",
    "leagueName": "Thailand Tri-Nation T20I Series",
    "leagueShort": "T20I",
    "isInternational": true,
    "source": "cricsheet",
    "status": "FT",
    "startTimeIso": "2026-12-21T14:00:00Z",
    "title": "Philippines vs Thailand — Thailand Tri-Nation T20I Series (Final)",
    "shortScoreA": "132/8",
    "subScoreA": "(20.0 ov)",
    "shortScoreB": "152/7",
    "subScoreB": "(20.0 ov)",
    "statusLine": "Thailand won by 20 runs • 2026-12-21 (Cricsheet Verified)",
    "bubbleTicker": "PHI 132/8 vs THA 152/7",
    "bubbleDetail": "Thailand won by 20 runs",
    "teamA": {
      "code": "PHI",
      "name": "Philippines",
      "shortName": "Philippines",
      "color": "#10b981",
      "accent": "#06b6d4",
      "form": [
        "L",
        "W",
        "L",
        "W",
        "L"
      ]
    },
    "teamB": {
      "code": "THA",
      "name": "Thailand",
      "shortName": "Thailand",
      "color": "#3b82f6",
      "accent": "#8b5cf6",
      "form": [
        "W",
        "W",
        "L",
        "W",
        "W"
      ]
    },
    "winProbA": 0,
    "winProbB": 100,
    "winProbTimeline": [
      {
        "label": "Start",
        "a": 50,
        "b": 50
      },
      {
        "label": "1 ov",
        "a": 40,
        "b": 60
      },
      {
        "label": "4 ov",
        "a": 51,
        "b": 49
      },
      {
        "label": "7 ov",
        "a": 35,
        "b": 65
      },
      {
        "label": "10 ov",
        "a": 22,
        "b": 78
      },
      {
        "label": "13 ov",
        "a": 32,
        "b": 68
      },
      {
        "label": "16 ov",
        "a": 29,
        "b": 71
      },
      {
        "label": "19 ov",
        "a": 24,
        "b": 76
      },
      {
        "label": "FT",
        "a": 0,
        "b": 100
      }
    ],
    "h2h": {
      "played": 0,
      "teamAWins": 0,
      "teamBWins": 1,
      "draws": 0,
      "recent": [
        "Cricsheet #1566850 (2026-12-21)"
      ]
    },
    "meta": {
      "venue": "Terdthai Cricket Ground, Bangkok",
      "city": "Bangkok",
      "weather": "Played 2026-12-21",
      "temp": "Archive",
      "toss": "PHI won toss, chose to Field",
      "officials": "Umpires: ICC/Board",
      "broadcast": [
        "Cricsheet Official Data"
      ],
      "stage": "Final",
      "series": "Thailand Tri-Nation T20I Series"
    },
    "news": [
      "Verified ball-by-ball archive imported from Cricsheet (#1566850).",
      "Player of the Match: J Coetzee (3/26 (4.0 ov)).",
      "Result: Thailand won by 20 runs at Terdthai Cricket Ground, Bangkok."
    ],
    "cricket": {
      "format": "T20I",
      "totalOvers": 20,
      "target": 153,
      "equation": "Thailand won by 20 runs",
      "crr": 6.6,
      "currentOverBalls": [
        "W"
      ],
      "battingTeam": "A",
      "innings": [
        {
          "teamCode": "PHI",
          "teamName": "Philippines",
          "label": "PHI 2nd Innings",
          "runs": 132,
          "wickets": 8,
          "overs": "20.0",
          "ballsFaced": 120,
          "runRate": 6.6,
          "extras": {
            "total": 10,
            "b": 2,
            "lb": 2,
            "w": 5,
            "nb": 1,
            "p": 0
          },
          "batters": [
            {
              "id": "1566850-b-1-0",
              "name": "DC Smith",
              "role": "Batter",
              "dismissal": "c AV Lazarus b J Coetzee",
              "runs": 54,
              "balls": 43,
              "fours": 3,
              "sixes": 3,
              "sr": 125.6,
              "isOut": true,
              "fantasyPts": 71
            },
            {
              "id": "1566850-b-1-1",
              "name": "A Donovan",
              "role": "Batter",
              "dismissal": "lbw b J Coetzee",
              "runs": 12,
              "balls": 7,
              "fours": 3,
              "sixes": 0,
              "sr": 171.4,
              "isOut": true,
              "fantasyPts": 15
            },
            {
              "id": "1566850-b-1-2",
              "name": "N Tanner",
              "role": "Batter",
              "dismissal": "c J Coetzee b C Pengkumta",
              "runs": 2,
              "balls": 6,
              "fours": 0,
              "sixes": 0,
              "sr": 33.3,
              "isOut": true,
              "fantasyPts": 2
            },
            {
              "id": "1566850-b-1-3",
              "name": "J Tuffin",
              "role": "Batter",
              "dismissal": "c N Senamontree b T Buri",
              "runs": 2,
              "balls": 9,
              "fours": 0,
              "sixes": 0,
              "sr": 22.2,
              "isOut": true,
              "fantasyPts": 2
            },
            {
              "id": "1566850-b-1-4",
              "name": "JEA Doctora",
              "role": "Batter",
              "dismissal": "c C Pengkumta b N Senamontree",
              "runs": 22,
              "balls": 32,
              "fours": 2,
              "sixes": 0,
              "sr": 68.8,
              "isOut": true,
              "fantasyPts": 24
            },
            {
              "id": "1566850-b-1-5",
              "name": "R Goodwin",
              "role": "Batter",
              "dismissal": "b J Coetzee",
              "runs": 1,
              "balls": 5,
              "fours": 0,
              "sixes": 0,
              "sr": 20.0,
              "isOut": true,
              "fantasyPts": 1
            },
            {
              "id": "1566850-b-1-6",
              "name": "ASF Sirah",
              "role": "Batter",
              "dismissal": "run out (C Chatphaisan, W Ngowhuad)",
              "runs": 12,
              "balls": 9,
              "fours": 1,
              "sixes": 0,
              "sr": 133.3,
              "isOut": true,
              "fantasyPts": 13
            },
            {
              "id": "1566850-b-1-7",
              "name": "G Chohan",
              "role": "Batter",
              "dismissal": "c C Pengkumta b W Ngowhuad",
              "runs": 16,
              "balls": 7,
              "fours": 0,
              "sixes": 2,
              "sr": 228.6,
              "isOut": true,
              "fantasyPts": 20
            },
            {
              "id": "1566850-b-1-8",
              "name": "H Isorena *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 0,
              "balls": 0,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": false,
              "fantasyPts": 0
            },
            {
              "id": "1566850-b-1-9",
              "name": "CJ Stamp *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 1,
              "balls": 3,
              "fours": 0,
              "sixes": 0,
              "sr": 33.3,
              "isOut": false,
              "fantasyPts": 1
            }
          ],
          "didNotBat": [
            "Huzaifa Mohammed"
          ],
          "bowlers": [
            {
              "id": "1566850-bw-1-0",
              "name": "W Ngowhuad",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 33,
              "wickets": 1,
              "econ": 8.25,
              "dots": 9,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1566850-bw-1-1",
              "name": "J Coetzee",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 26,
              "wickets": 3,
              "econ": 6.5,
              "dots": 9,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 79
            },
            {
              "id": "1566850-bw-1-2",
              "name": "C Pengkumta",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 5,
              "wickets": 1,
              "econ": 2.5,
              "dots": 9,
              "wides": 2,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1566850-bw-1-3",
              "name": "T Buri",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 15,
              "wickets": 1,
              "econ": 7.5,
              "dots": 7,
              "wides": 1,
              "noBalls": 1,
              "fantasyPts": 25
            },
            {
              "id": "1566850-bw-1-4",
              "name": "P Thongsa",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 31,
              "wickets": 0,
              "econ": 7.75,
              "dots": 7,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1566850-bw-1-5",
              "name": "N Senamontree",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 18,
              "wickets": 1,
              "econ": 4.5,
              "dots": 11,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 29
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "14/1",
              "batter": "A Donovan",
              "over": "1.4"
            },
            {
              "wicket": 2,
              "score": "30/2",
              "batter": "N Tanner",
              "over": "4.1"
            },
            {
              "wicket": 3,
              "score": "36/3",
              "batter": "J Tuffin",
              "over": "5.6"
            },
            {
              "wicket": 4,
              "score": "100/4",
              "batter": "JEA Doctora",
              "over": "15.5"
            },
            {
              "wicket": 5,
              "score": "100/5",
              "batter": "DC Smith",
              "over": "16.1"
            },
            {
              "wicket": 6,
              "score": "115/6",
              "batter": "R Goodwin",
              "over": "18.1"
            },
            {
              "wicket": 7,
              "score": "131/7",
              "batter": "ASF Sirah",
              "over": "19.2"
            },
            {
              "wicket": 8,
              "score": "131/8",
              "batter": "G Chohan",
              "over": "19.3"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "A Donovan • DC Smith",
              "runs": 14,
              "balls": 10
            },
            {
              "wickets": "2",
              "batters": "DC Smith • N Tanner",
              "runs": 16,
              "balls": 15
            },
            {
              "wickets": "3",
              "batters": "DC Smith • J Tuffin",
              "runs": 6,
              "balls": 11
            },
            {
              "wickets": "4",
              "batters": "DC Smith • JEA Doctora",
              "runs": 64,
              "balls": 59
            },
            {
              "wickets": "5",
              "batters": "DC Smith • R Goodwin",
              "runs": 0,
              "balls": 2
            },
            {
              "wickets": "6",
              "batters": "ASF Sirah • R Goodwin",
              "runs": 15,
              "balls": 12
            },
            {
              "wickets": "7",
              "batters": "ASF Sirah • G Chohan",
              "runs": 16,
              "balls": 7
            },
            {
              "wickets": "8",
              "batters": "G Chohan • H Isorena",
              "runs": 0,
              "balls": 1
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 9,
              "wickets": 0,
              "cumulative": 9
            },
            {
              "over": 2,
              "runs": 7,
              "wickets": 1,
              "cumulative": 16
            },
            {
              "over": 3,
              "runs": 7,
              "wickets": 0,
              "cumulative": 23
            },
            {
              "over": 4,
              "runs": 7,
              "wickets": 0,
              "cumulative": 30
            },
            {
              "over": 5,
              "runs": 2,
              "wickets": 1,
              "cumulative": 32
            },
            {
              "over": 6,
              "runs": 4,
              "wickets": 1,
              "cumulative": 36
            },
            {
              "over": 7,
              "runs": 3,
              "wickets": 0,
              "cumulative": 39
            },
            {
              "over": 8,
              "runs": 12,
              "wickets": 0,
              "cumulative": 51
            },
            {
              "over": 9,
              "runs": 2,
              "wickets": 0,
              "cumulative": 53
            },
            {
              "over": 10,
              "runs": 3,
              "wickets": 0,
              "cumulative": 56
            },
            {
              "over": 11,
              "runs": 8,
              "wickets": 0,
              "cumulative": 64
            },
            {
              "over": 12,
              "runs": 3,
              "wickets": 0,
              "cumulative": 67
            },
            {
              "over": 13,
              "runs": 11,
              "wickets": 0,
              "cumulative": 78
            },
            {
              "over": 14,
              "runs": 7,
              "wickets": 0,
              "cumulative": 85
            },
            {
              "over": 15,
              "runs": 10,
              "wickets": 0,
              "cumulative": 95
            },
            {
              "over": 16,
              "runs": 5,
              "wickets": 1,
              "cumulative": 100
            },
            {
              "over": 17,
              "runs": 5,
              "wickets": 1,
              "cumulative": 105
            },
            {
              "over": 18,
              "runs": 10,
              "wickets": 0,
              "cumulative": 115
            },
            {
              "over": 19,
              "runs": 9,
              "wickets": 1,
              "cumulative": 124
            },
            {
              "over": 20,
              "runs": 8,
              "wickets": 2,
              "cumulative": 132
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 36,
              "wickets": 3
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 59,
              "wickets": 0
            },
            {
              "name": "Death",
              "overs": "16–20",
              "runs": 37,
              "wickets": 5
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 21,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 33,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 25,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 29,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 24,
              "pct": 18
            }
          ]
        },
        {
          "teamCode": "THA",
          "teamName": "Thailand",
          "label": "THA 1st Innings",
          "runs": 152,
          "wickets": 7,
          "overs": "20.0",
          "ballsFaced": 120,
          "runRate": 7.6,
          "extras": {
            "total": 15,
            "b": 1,
            "lb": 1,
            "w": 13,
            "nb": 0,
            "p": 0
          },
          "batters": [
            {
              "id": "1566850-b-0-0",
              "name": "AP Yadav",
              "role": "Batter",
              "dismissal": "b J Tuffin",
              "runs": 10,
              "balls": 5,
              "fours": 2,
              "sixes": 0,
              "sr": 200.0,
              "isOut": true,
              "fantasyPts": 12
            },
            {
              "id": "1566850-b-0-1",
              "name": "P Suanchuai",
              "role": "Batter",
              "dismissal": "c CJ Stamp b Huzaifa Mohammed",
              "runs": 33,
              "balls": 35,
              "fours": 2,
              "sixes": 1,
              "sr": 94.3,
              "isOut": true,
              "fantasyPts": 41
            },
            {
              "id": "1566850-b-0-2",
              "name": "P Jirapatananukul",
              "role": "Batter",
              "dismissal": "c CJ Stamp b DC Smith",
              "runs": 0,
              "balls": 4,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            },
            {
              "id": "1566850-b-0-3",
              "name": "J Coetzee",
              "role": "Batter",
              "dismissal": "b Huzaifa Mohammed",
              "runs": 37,
              "balls": 25,
              "fours": 5,
              "sixes": 1,
              "sr": 148.0,
              "isOut": true,
              "fantasyPts": 48
            },
            {
              "id": "1566850-b-0-4",
              "name": "AV Lazarus",
              "role": "Batter",
              "dismissal": "c A Donovan b JEA Doctora",
              "runs": 11,
              "balls": 13,
              "fours": 0,
              "sixes": 1,
              "sr": 84.6,
              "isOut": true,
              "fantasyPts": 13
            },
            {
              "id": "1566850-b-0-5",
              "name": "C Chatphaisan",
              "role": "Batter",
              "dismissal": "c ASF Sirah b J Tuffin",
              "runs": 17,
              "balls": 17,
              "fours": 1,
              "sixes": 0,
              "sr": 100.0,
              "isOut": true,
              "fantasyPts": 18
            },
            {
              "id": "1566850-b-0-6",
              "name": "P Thongsa",
              "role": "Batter",
              "dismissal": "c CJ Stamp b J Tuffin",
              "runs": 11,
              "balls": 7,
              "fours": 0,
              "sixes": 1,
              "sr": 157.1,
              "isOut": true,
              "fantasyPts": 13
            },
            {
              "id": "1566850-b-0-7",
              "name": "C Pengkumta *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 12,
              "balls": 11,
              "fours": 0,
              "sixes": 0,
              "sr": 109.1,
              "isOut": false,
              "fantasyPts": 12
            },
            {
              "id": "1566850-b-0-8",
              "name": "N Senamontree *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 6,
              "balls": 3,
              "fours": 1,
              "sixes": 0,
              "sr": 200.0,
              "isOut": false,
              "fantasyPts": 7
            }
          ],
          "didNotBat": [
            "T Buri",
            "W Ngowhuad"
          ],
          "bowlers": [
            {
              "id": "1566850-bw-0-0",
              "name": "DC Smith",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 28,
              "wickets": 1,
              "econ": 9.33,
              "dots": 9,
              "wides": 6,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1566850-bw-0-1",
              "name": "J Tuffin",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 24,
              "wickets": 3,
              "econ": 6.0,
              "dots": 9,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 79
            },
            {
              "id": "1566850-bw-0-2",
              "name": "N Tanner",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 29,
              "wickets": 0,
              "econ": 9.67,
              "dots": 4,
              "wides": 3,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1566850-bw-0-3",
              "name": "ASF Sirah",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 33,
              "wickets": 0,
              "econ": 8.25,
              "dots": 6,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1566850-bw-0-4",
              "name": "Huzaifa Mohammed",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 20,
              "wickets": 2,
              "econ": 5.0,
              "dots": 12,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 54
            },
            {
              "id": "1566850-bw-0-5",
              "name": "JEA Doctora",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 16,
              "wickets": 1,
              "econ": 8.0,
              "dots": 2,
              "wides": 2,
              "noBalls": 0,
              "fantasyPts": 25
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "21/1",
              "batter": "AP Yadav",
              "over": "1.6"
            },
            {
              "wicket": 2,
              "score": "22/2",
              "batter": "P Jirapatananukul",
              "over": "2.5"
            },
            {
              "wicket": 3,
              "score": "90/3",
              "batter": "J Coetzee",
              "over": "11.1"
            },
            {
              "wicket": 4,
              "score": "91/4",
              "batter": "P Suanchuai",
              "over": "11.4"
            },
            {
              "wicket": 5,
              "score": "111/5",
              "batter": "AV Lazarus",
              "over": "15.2"
            },
            {
              "wicket": 6,
              "score": "133/6",
              "batter": "P Thongsa",
              "over": "17.2"
            },
            {
              "wicket": 7,
              "score": "136/7",
              "batter": "C Chatphaisan",
              "over": "17.6"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "AP Yadav • P Suanchuai",
              "runs": 21,
              "balls": 12
            },
            {
              "wickets": "2",
              "batters": "P Jirapatananukul • P Suanchuai",
              "runs": 1,
              "balls": 5
            },
            {
              "wickets": "3",
              "batters": "J Coetzee • P Suanchuai",
              "runs": 68,
              "balls": 50
            },
            {
              "wickets": "4",
              "batters": "AV Lazarus • P Suanchuai",
              "runs": 1,
              "balls": 3
            },
            {
              "wickets": "5",
              "batters": "AV Lazarus • C Chatphaisan",
              "runs": 20,
              "balls": 22
            },
            {
              "wickets": "6",
              "batters": "C Chatphaisan • P Thongsa",
              "runs": 22,
              "balls": 12
            },
            {
              "wickets": "7",
              "batters": "C Chatphaisan • C Pengkumta",
              "runs": 3,
              "balls": 4
            },
            {
              "wickets": "8*",
              "batters": "C Pengkumta • N Senamontree",
              "runs": 16,
              "balls": 12
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 18,
              "wickets": 0,
              "cumulative": 18
            },
            {
              "over": 2,
              "runs": 3,
              "wickets": 1,
              "cumulative": 21
            },
            {
              "over": 3,
              "runs": 1,
              "wickets": 1,
              "cumulative": 22
            },
            {
              "over": 4,
              "runs": 7,
              "wickets": 0,
              "cumulative": 29
            },
            {
              "over": 5,
              "runs": 9,
              "wickets": 0,
              "cumulative": 38
            },
            {
              "over": 6,
              "runs": 6,
              "wickets": 0,
              "cumulative": 44
            },
            {
              "over": 7,
              "runs": 8,
              "wickets": 0,
              "cumulative": 52
            },
            {
              "over": 8,
              "runs": 7,
              "wickets": 0,
              "cumulative": 59
            },
            {
              "over": 9,
              "runs": 18,
              "wickets": 0,
              "cumulative": 77
            },
            {
              "over": 10,
              "runs": 3,
              "wickets": 0,
              "cumulative": 80
            },
            {
              "over": 11,
              "runs": 10,
              "wickets": 0,
              "cumulative": 90
            },
            {
              "over": 12,
              "runs": 2,
              "wickets": 2,
              "cumulative": 92
            },
            {
              "over": 13,
              "runs": 2,
              "wickets": 0,
              "cumulative": 94
            },
            {
              "over": 14,
              "runs": 8,
              "wickets": 0,
              "cumulative": 102
            },
            {
              "over": 15,
              "runs": 6,
              "wickets": 0,
              "cumulative": 108
            },
            {
              "over": 16,
              "runs": 7,
              "wickets": 1,
              "cumulative": 115
            },
            {
              "over": 17,
              "runs": 16,
              "wickets": 0,
              "cumulative": 131
            },
            {
              "over": 18,
              "runs": 5,
              "wickets": 2,
              "cumulative": 136
            },
            {
              "over": 19,
              "runs": 7,
              "wickets": 0,
              "cumulative": 143
            },
            {
              "over": 20,
              "runs": 9,
              "wickets": 0,
              "cumulative": 152
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 44,
              "wickets": 2
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 64,
              "wickets": 2
            },
            {
              "name": "Death",
              "overs": "16–20",
              "runs": 44,
              "wickets": 3
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 24,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 38,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 29,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 33,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 27,
              "pct": 18
            }
          ]
        }
      ],
      "mvp": {
        "name": "J Coetzee",
        "team": "PHI",
        "summary": "3/26 (4.0 ov)",
        "points": 98
      }
    },
    "commentary": [
      {
        "id": "1566850-i1-w8",
        "stamp": "19.3",
        "overNumber": 20,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! G Chohan — c C Pengkumta b W Ngowhuad",
        "text": "W Ngowhuad breaks through! PHI 131/8 (19.3 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1566850-i1-w7",
        "stamp": "19.2",
        "overNumber": 20,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! ASF Sirah — run out (C Chatphaisan, W Ngowhuad)",
        "text": "W Ngowhuad breaks through! PHI 131/7 (19.2 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1566850-i1-o20-d0",
        "stamp": "19.1",
        "overNumber": 20,
        "badge": "6",
        "tone": "emerald",
        "title": "W Ngowhuad to G Chohan — SIX!",
        "text": "G Chohan finds the boundary off W Ngowhuad! PHI now 130/6.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1566850-i1-o19-d3",
        "stamp": "18.4",
        "overNumber": 19,
        "badge": "6",
        "tone": "emerald",
        "title": "J Coetzee to G Chohan — SIX!",
        "text": "G Chohan finds the boundary off J Coetzee! PHI now 123/6.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1566850-i1-w6",
        "stamp": "18.1",
        "overNumber": 19,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! R Goodwin — b J Coetzee",
        "text": "J Coetzee breaks through! PHI 115/6 (18.1 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1566850-i1-o18-d4",
        "stamp": "17.5",
        "overNumber": 18,
        "badge": "4",
        "tone": "cyan",
        "title": "W Ngowhuad to ASF Sirah — FOUR!",
        "text": "ASF Sirah finds the boundary off W Ngowhuad! PHI now 113/5.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1566850-i1-w5",
        "stamp": "16.1",
        "overNumber": 17,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! DC Smith — c AV Lazarus b J Coetzee",
        "text": "J Coetzee breaks through! PHI 100/5 (16.1 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1566850-i1-w4",
        "stamp": "15.5",
        "overNumber": 16,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! JEA Doctora — c C Pengkumta b N Senamontree",
        "text": "N Senamontree breaks through! PHI 100/4 (15.5 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1566850-i1-o15-d4",
        "stamp": "14.5",
        "overNumber": 15,
        "badge": "6",
        "tone": "emerald",
        "title": "P Thongsa to DC Smith — SIX!",
        "text": "DC Smith finds the boundary off P Thongsa! PHI now 93/3.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1566850-i1-o14-d3",
        "stamp": "13.4",
        "overNumber": 14,
        "badge": "4",
        "tone": "cyan",
        "title": "N Senamontree to JEA Doctora — FOUR!",
        "text": "JEA Doctora finds the boundary off N Senamontree! PHI now 83/3.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1566850-i1-o13-d2",
        "stamp": "12.3",
        "overNumber": 13,
        "badge": "6",
        "tone": "emerald",
        "title": "P Thongsa to DC Smith — SIX!",
        "text": "DC Smith finds the boundary off P Thongsa! PHI now 75/3.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1566850-i1-o11-d4",
        "stamp": "10.5",
        "overNumber": 11,
        "badge": "4",
        "tone": "cyan",
        "title": "P Thongsa to DC Smith — FOUR!",
        "text": "DC Smith finds the boundary off P Thongsa! PHI now 63/3.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1566850-i1-o8-d6",
        "stamp": "7.6",
        "overNumber": 8,
        "badge": "4",
        "tone": "cyan",
        "title": "T Buri to JEA Doctora — FOUR!",
        "text": "JEA Doctora finds the boundary off T Buri! PHI now 51/3.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1566850-i1-o8-d0",
        "stamp": "7.1",
        "overNumber": 8,
        "badge": "6",
        "tone": "emerald",
        "title": "T Buri to DC Smith — SIX!",
        "text": "DC Smith finds the boundary off T Buri! PHI now 45/3.",
        "category": "boundary",
        "team": "B"
      }
    ],
    "gender": "men"
  },
  {
    "id": "cricsheet-1561127",
    "sport": "cricket",
    "leagueId": "icc",
    "leagueName": "ICC Cricket World Cup Qualifier Play-off",
    "leagueShort": "ODI",
    "isInternational": true,
    "source": "cricsheet",
    "status": "FT",
    "startTimeIso": "2026-12-21T14:00:00Z",
    "title": "Uganda vs Canada — ICC Cricket World Cup Qualifier Play-off (Match 28)",
    "shortScoreA": "168/10",
    "subScoreA": "(32.1 ov)",
    "shortScoreB": "264/9",
    "subScoreB": "(50.0 ov)",
    "statusLine": "Canada won by 96 runs • 2026-12-21 (Cricsheet Verified)",
    "bubbleTicker": "UGA 168/10 vs CAN 264/9",
    "bubbleDetail": "Canada won by 96 runs",
    "teamA": {
      "code": "UGA",
      "name": "Uganda",
      "shortName": "Uganda",
      "color": "#10b981",
      "accent": "#06b6d4",
      "form": [
        "L",
        "W",
        "L",
        "W",
        "L"
      ]
    },
    "teamB": {
      "code": "CAN",
      "name": "Canada",
      "shortName": "Canada",
      "color": "#3b82f6",
      "accent": "#8b5cf6",
      "form": [
        "W",
        "W",
        "L",
        "W",
        "W"
      ]
    },
    "winProbA": 0,
    "winProbB": 100,
    "winProbTimeline": [
      {
        "label": "Start",
        "a": 50,
        "b": 50
      },
      {
        "label": "1 ov",
        "a": 48,
        "b": 52
      },
      {
        "label": "6 ov",
        "a": 48,
        "b": 52
      },
      {
        "label": "11 ov",
        "a": 56,
        "b": 44
      },
      {
        "label": "16 ov",
        "a": 65,
        "b": 35
      },
      {
        "label": "21 ov",
        "a": 52,
        "b": 48
      },
      {
        "label": "26 ov",
        "a": 58,
        "b": 42
      },
      {
        "label": "31 ov",
        "a": 60,
        "b": 40
      },
      {
        "label": "FT",
        "a": 0,
        "b": 100
      }
    ],
    "h2h": {
      "played": 0,
      "teamAWins": 0,
      "teamBWins": 1,
      "draws": 0,
      "recent": [
        "Cricsheet #1561127 (2026-12-21)"
      ]
    },
    "meta": {
      "venue": "Mulpani Cricket Ground",
      "city": "Kathmandu",
      "weather": "Played 2026-12-21",
      "temp": "Archive",
      "toss": "UGA won toss, chose to Field",
      "officials": "Umpires: I Chabi, Rizwan Akram",
      "broadcast": [
        "Cricsheet Official Data"
      ],
      "stage": "Match 28",
      "series": "ICC Cricket World Cup Qualifier Play-off"
    },
    "news": [
      "Verified ball-by-ball archive imported from Cricsheet (#1561127).",
      "Player of the Match: Shivam Sharma (3/28 (6.1 ov)).",
      "Result: Canada won by 96 runs at Mulpani Cricket Ground."
    ],
    "cricket": {
      "format": "ODI",
      "totalOvers": 50,
      "target": 265,
      "equation": "Canada won by 96 runs",
      "crr": 5.22,
      "currentOverBalls": [
        "W"
      ],
      "battingTeam": "A",
      "innings": [
        {
          "teamCode": "UGA",
          "teamName": "Uganda",
          "label": "UGA 2nd Innings",
          "runs": 168,
          "wickets": 10,
          "overs": "32.1",
          "ballsFaced": 193,
          "runRate": 5.22,
          "extras": {
            "total": 5,
            "b": 0,
            "lb": 1,
            "w": 4,
            "nb": 0,
            "p": 0
          },
          "batters": [
            {
              "id": "1561127-b-1-0",
              "name": "Raghav Dhawan",
              "role": "Batter",
              "dismissal": "c Hamza Tariq b Kaleem Sana",
              "runs": 0,
              "balls": 1,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            },
            {
              "id": "1561127-b-1-1",
              "name": "J Miyaji",
              "role": "Batter",
              "dismissal": "b Zahid Shirzad",
              "runs": 20,
              "balls": 17,
              "fours": 3,
              "sixes": 1,
              "sr": 117.6,
              "isOut": true,
              "fantasyPts": 25
            },
            {
              "id": "1561127-b-1-2",
              "name": "C Musemez",
              "role": "Batter",
              "dismissal": "b Sheel Patel",
              "runs": 27,
              "balls": 25,
              "fours": 5,
              "sixes": 0,
              "sr": 108.0,
              "isOut": true,
              "fantasyPts": 32
            },
            {
              "id": "1561127-b-1-3",
              "name": "SL Verma",
              "role": "Batter",
              "dismissal": "c Zahid Shirzad b Sukhjinder Singh",
              "runs": 8,
              "balls": 10,
              "fours": 1,
              "sixes": 0,
              "sr": 80.0,
              "isOut": true,
              "fantasyPts": 9
            },
            {
              "id": "1561127-b-1-4",
              "name": "Olipa Gerald",
              "role": "Batter",
              "dismissal": "lbw b Warren Campbell",
              "runs": 26,
              "balls": 29,
              "fours": 4,
              "sixes": 0,
              "sr": 89.7,
              "isOut": true,
              "fantasyPts": 30
            },
            {
              "id": "1561127-b-1-5",
              "name": "Riazat Ali Shah",
              "role": "Batter",
              "dismissal": "c TE Albert b Shivam Sharma",
              "runs": 51,
              "balls": 47,
              "fours": 3,
              "sixes": 2,
              "sr": 108.5,
              "isOut": true,
              "fantasyPts": 66
            },
            {
              "id": "1561127-b-1-6",
              "name": "AR Ramjani",
              "role": "Batter",
              "dismissal": "c Hamza Tariq b Warren Campbell",
              "runs": 0,
              "balls": 1,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            },
            {
              "id": "1561127-b-1-7",
              "name": "DM Nakrani",
              "role": "Batter",
              "dismissal": "st Hamza Tariq b Shivam Sharma",
              "runs": 5,
              "balls": 14,
              "fours": 0,
              "sixes": 0,
              "sr": 35.7,
              "isOut": true,
              "fantasyPts": 5
            },
            {
              "id": "1561127-b-1-8",
              "name": "J Baguma *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 23,
              "balls": 34,
              "fours": 3,
              "sixes": 0,
              "sr": 67.6,
              "isOut": false,
              "fantasyPts": 26
            },
            {
              "id": "1561127-b-1-9",
              "name": "Bilal Hassun",
              "role": "Batter",
              "dismissal": "b Sheel Patel",
              "runs": 1,
              "balls": 8,
              "fours": 0,
              "sixes": 0,
              "sr": 12.5,
              "isOut": true,
              "fantasyPts": 1
            },
            {
              "id": "1561127-b-1-10",
              "name": "M Musinguzi",
              "role": "Batter",
              "dismissal": "st Hamza Tariq b Shivam Sharma",
              "runs": 2,
              "balls": 7,
              "fours": 0,
              "sixes": 0,
              "sr": 28.6,
              "isOut": true,
              "fantasyPts": 2
            }
          ],
          "didNotBat": [],
          "bowlers": [
            {
              "id": "1561127-bw-1-0",
              "name": "Kaleem Sana",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 21,
              "wickets": 1,
              "econ": 7.0,
              "dots": 10,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1561127-bw-1-1",
              "name": "Zahid Shirzad",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 22,
              "wickets": 1,
              "econ": 7.33,
              "dots": 12,
              "wides": 3,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1561127-bw-1-2",
              "name": "Sheel Patel",
              "overs": "8.0",
              "ballsBowled": 48,
              "maidens": 0,
              "runs": 46,
              "wickets": 2,
              "econ": 5.75,
              "dots": 23,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 54
            },
            {
              "id": "1561127-bw-1-3",
              "name": "Sukhjinder Singh",
              "overs": "7.0",
              "ballsBowled": 42,
              "maidens": 0,
              "runs": 19,
              "wickets": 1,
              "econ": 2.71,
              "dots": 25,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1561127-bw-1-4",
              "name": "Warren Campbell",
              "overs": "5.0",
              "ballsBowled": 30,
              "maidens": 0,
              "runs": 31,
              "wickets": 2,
              "econ": 6.2,
              "dots": 17,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 54
            },
            {
              "id": "1561127-bw-1-5",
              "name": "Shivam Sharma",
              "overs": "6.1",
              "ballsBowled": 37,
              "maidens": 0,
              "runs": 28,
              "wickets": 3,
              "econ": 4.54,
              "dots": 21,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 79
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "0/1",
              "batter": "Raghav Dhawan",
              "over": "0.1"
            },
            {
              "wicket": 2,
              "score": "43/2",
              "batter": "J Miyaji",
              "over": "5.4"
            },
            {
              "wicket": 3,
              "score": "53/3",
              "batter": "SL Verma",
              "over": "7.5"
            },
            {
              "wicket": 4,
              "score": "67/4",
              "batter": "C Musemez",
              "over": "10.4"
            },
            {
              "wicket": 5,
              "score": "98/5",
              "batter": "Olipa Gerald",
              "over": "16.4"
            },
            {
              "wicket": 6,
              "score": "98/6",
              "batter": "AR Ramjani",
              "over": "16.5"
            },
            {
              "wicket": 7,
              "score": "114/7",
              "batter": "DM Nakrani",
              "over": "20.4"
            },
            {
              "wicket": 8,
              "score": "145/8",
              "batter": "Riazat Ali Shah",
              "over": "26.1"
            },
            {
              "wicket": 9,
              "score": "150/9",
              "batter": "Bilal Hassun",
              "over": "29.4"
            },
            {
              "wicket": 10,
              "score": "168/10",
              "batter": "M Musinguzi",
              "over": "32.1"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "J Miyaji • Raghav Dhawan",
              "runs": 0,
              "balls": 1
            },
            {
              "wickets": "2",
              "batters": "C Musemez • J Miyaji",
              "runs": 43,
              "balls": 33
            },
            {
              "wickets": "3",
              "batters": "C Musemez • SL Verma",
              "runs": 10,
              "balls": 13
            },
            {
              "wickets": "4",
              "batters": "C Musemez • Olipa Gerald",
              "runs": 14,
              "balls": 17
            },
            {
              "wickets": "5",
              "batters": "Olipa Gerald • Riazat Ali Shah",
              "runs": 31,
              "balls": 36
            },
            {
              "wickets": "6",
              "batters": "AR Ramjani • Riazat Ali Shah",
              "runs": 0,
              "balls": 1
            },
            {
              "wickets": "7",
              "batters": "DM Nakrani • Riazat Ali Shah",
              "runs": 16,
              "balls": 23
            },
            {
              "wickets": "8",
              "batters": "J Baguma • Riazat Ali Shah",
              "runs": 31,
              "balls": 33
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 8,
              "wickets": 1,
              "cumulative": 8
            },
            {
              "over": 2,
              "runs": 8,
              "wickets": 0,
              "cumulative": 16
            },
            {
              "over": 3,
              "runs": 2,
              "wickets": 0,
              "cumulative": 18
            },
            {
              "over": 4,
              "runs": 4,
              "wickets": 0,
              "cumulative": 22
            },
            {
              "over": 5,
              "runs": 11,
              "wickets": 0,
              "cumulative": 33
            },
            {
              "over": 6,
              "runs": 11,
              "wickets": 1,
              "cumulative": 44
            },
            {
              "over": 7,
              "runs": 7,
              "wickets": 0,
              "cumulative": 51
            },
            {
              "over": 8,
              "runs": 2,
              "wickets": 1,
              "cumulative": 53
            },
            {
              "over": 9,
              "runs": 11,
              "wickets": 0,
              "cumulative": 64
            },
            {
              "over": 10,
              "runs": 2,
              "wickets": 0,
              "cumulative": 66
            },
            {
              "over": 11,
              "runs": 2,
              "wickets": 1,
              "cumulative": 68
            },
            {
              "over": 12,
              "runs": 2,
              "wickets": 0,
              "cumulative": 70
            },
            {
              "over": 13,
              "runs": 9,
              "wickets": 0,
              "cumulative": 79
            },
            {
              "over": 14,
              "runs": 3,
              "wickets": 0,
              "cumulative": 82
            },
            {
              "over": 15,
              "runs": 10,
              "wickets": 0,
              "cumulative": 92
            },
            {
              "over": 16,
              "runs": 1,
              "wickets": 0,
              "cumulative": 93
            },
            {
              "over": 17,
              "runs": 5,
              "wickets": 2,
              "cumulative": 98
            },
            {
              "over": 18,
              "runs": 3,
              "wickets": 0,
              "cumulative": 101
            },
            {
              "over": 19,
              "runs": 2,
              "wickets": 0,
              "cumulative": 103
            },
            {
              "over": 20,
              "runs": 6,
              "wickets": 0,
              "cumulative": 109
            },
            {
              "over": 21,
              "runs": 5,
              "wickets": 1,
              "cumulative": 114
            },
            {
              "over": 22,
              "runs": 1,
              "wickets": 0,
              "cumulative": 115
            },
            {
              "over": 23,
              "runs": 5,
              "wickets": 0,
              "cumulative": 120
            },
            {
              "over": 24,
              "runs": 13,
              "wickets": 0,
              "cumulative": 133
            },
            {
              "over": 25,
              "runs": 8,
              "wickets": 0,
              "cumulative": 141
            },
            {
              "over": 26,
              "runs": 4,
              "wickets": 0,
              "cumulative": 145
            },
            {
              "over": 27,
              "runs": 2,
              "wickets": 1,
              "cumulative": 147
            },
            {
              "over": 28,
              "runs": 1,
              "wickets": 0,
              "cumulative": 148
            },
            {
              "over": 29,
              "runs": 1,
              "wickets": 0,
              "cumulative": 149
            },
            {
              "over": 30,
              "runs": 1,
              "wickets": 1,
              "cumulative": 150
            },
            {
              "over": 31,
              "runs": 7,
              "wickets": 0,
              "cumulative": 157
            },
            {
              "over": 32,
              "runs": 11,
              "wickets": 0,
              "cumulative": 168
            },
            {
              "over": 33,
              "runs": 0,
              "wickets": 1,
              "cumulative": 168
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–10",
              "runs": 66,
              "wickets": 3
            },
            {
              "name": "Middle",
              "overs": "11–40",
              "runs": 102,
              "wickets": 7
            },
            {
              "name": "Death",
              "overs": "41–33",
              "runs": 0,
              "wickets": 0
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 27,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 42,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 32,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 37,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 30,
              "pct": 18
            }
          ]
        },
        {
          "teamCode": "CAN",
          "teamName": "Canada",
          "label": "CAN 1st Innings",
          "runs": 264,
          "wickets": 9,
          "overs": "50.0",
          "ballsFaced": 300,
          "runRate": 5.28,
          "extras": {
            "total": 15,
            "b": 4,
            "lb": 2,
            "w": 9,
            "nb": 0,
            "p": 0
          },
          "batters": [
            {
              "id": "1561127-b-0-0",
              "name": "YS Samra",
              "role": "Batter",
              "dismissal": "c C Musemez b J Miyaji",
              "runs": 34,
              "balls": 31,
              "fours": 6,
              "sixes": 0,
              "sr": 109.7,
              "isOut": true,
              "fantasyPts": 44
            },
            {
              "id": "1561127-b-0-1",
              "name": "TE Albert",
              "role": "Batter",
              "dismissal": "c J Baguma b SL Verma",
              "runs": 17,
              "balls": 17,
              "fours": 2,
              "sixes": 1,
              "sr": 100.0,
              "isOut": true,
              "fantasyPts": 21
            },
            {
              "id": "1561127-b-0-2",
              "name": "Ali Nadeem",
              "role": "Batter",
              "dismissal": "lbw b J Baguma",
              "runs": 38,
              "balls": 46,
              "fours": 5,
              "sixes": 1,
              "sr": 82.6,
              "isOut": true,
              "fantasyPts": 49
            },
            {
              "id": "1561127-b-0-3",
              "name": "Hamza Tariq",
              "role": "Batter",
              "dismissal": "st C Musemez b M Musinguzi",
              "runs": 38,
              "balls": 48,
              "fours": 1,
              "sixes": 2,
              "sr": 79.2,
              "isOut": true,
              "fantasyPts": 47
            },
            {
              "id": "1561127-b-0-4",
              "name": "NR Kirton",
              "role": "Batter",
              "dismissal": "lbw b DM Nakrani",
              "runs": 58,
              "balls": 76,
              "fours": 4,
              "sixes": 2,
              "sr": 76.3,
              "isOut": true,
              "fantasyPts": 74
            },
            {
              "id": "1561127-b-0-5",
              "name": "Warren Campbell",
              "role": "Batter",
              "dismissal": "run out (C Musemez, Riazat Ali Shah)",
              "runs": 2,
              "balls": 6,
              "fours": 0,
              "sixes": 0,
              "sr": 33.3,
              "isOut": true,
              "fantasyPts": 2
            },
            {
              "id": "1561127-b-0-6",
              "name": "Shivam Sharma",
              "role": "Batter",
              "dismissal": "c Riazat Ali Shah b DM Nakrani",
              "runs": 46,
              "balls": 62,
              "fours": 3,
              "sixes": 1,
              "sr": 74.2,
              "isOut": true,
              "fantasyPts": 55
            },
            {
              "id": "1561127-b-0-7",
              "name": "Sheel Patel",
              "role": "Batter",
              "dismissal": "c & b DM Nakrani",
              "runs": 5,
              "balls": 5,
              "fours": 0,
              "sixes": 0,
              "sr": 100.0,
              "isOut": true,
              "fantasyPts": 5
            },
            {
              "id": "1561127-b-0-8",
              "name": "Kaleem Sana *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 5,
              "balls": 4,
              "fours": 1,
              "sixes": 0,
              "sr": 125.0,
              "isOut": false,
              "fantasyPts": 6
            },
            {
              "id": "1561127-b-0-9",
              "name": "Sukhjinder Singh",
              "role": "Batter",
              "dismissal": "c Riazat Ali Shah b J Miyaji",
              "runs": 2,
              "balls": 2,
              "fours": 0,
              "sixes": 0,
              "sr": 100.0,
              "isOut": true,
              "fantasyPts": 2
            },
            {
              "id": "1561127-b-0-10",
              "name": "Zahid Shirzad *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 4,
              "balls": 3,
              "fours": 0,
              "sixes": 0,
              "sr": 133.3,
              "isOut": false,
              "fantasyPts": 4
            }
          ],
          "didNotBat": [],
          "bowlers": [
            {
              "id": "1561127-bw-0-0",
              "name": "Bilal Hassun",
              "overs": "5.0",
              "ballsBowled": 30,
              "maidens": 0,
              "runs": 39,
              "wickets": 0,
              "econ": 7.8,
              "dots": 14,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 4
            },
            {
              "id": "1561127-bw-0-1",
              "name": "J Miyaji",
              "overs": "10.0",
              "ballsBowled": 60,
              "maidens": 0,
              "runs": 61,
              "wickets": 2,
              "econ": 6.1,
              "dots": 28,
              "wides": 2,
              "noBalls": 0,
              "fantasyPts": 54
            },
            {
              "id": "1561127-bw-0-2",
              "name": "SL Verma",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 15,
              "wickets": 1,
              "econ": 3.75,
              "dots": 15,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1561127-bw-0-3",
              "name": "AR Ramjani",
              "overs": "6.0",
              "ballsBowled": 36,
              "maidens": 0,
              "runs": 24,
              "wickets": 0,
              "econ": 4.0,
              "dots": 21,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 4
            },
            {
              "id": "1561127-bw-0-4",
              "name": "M Musinguzi",
              "overs": "10.0",
              "ballsBowled": 60,
              "maidens": 0,
              "runs": 39,
              "wickets": 1,
              "econ": 3.9,
              "dots": 37,
              "wides": 5,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1561127-bw-0-5",
              "name": "J Baguma",
              "overs": "8.0",
              "ballsBowled": 48,
              "maidens": 1,
              "runs": 40,
              "wickets": 1,
              "econ": 5.0,
              "dots": 28,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 41
            },
            {
              "id": "1561127-bw-0-6",
              "name": "DM Nakrani",
              "overs": "7.0",
              "ballsBowled": 42,
              "maidens": 1,
              "runs": 40,
              "wickets": 3,
              "econ": 5.71,
              "dots": 23,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 91
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "47/1",
              "batter": "TE Albert",
              "over": "6.5"
            },
            {
              "wicket": 2,
              "score": "57/2",
              "batter": "YS Samra",
              "over": "9.3"
            },
            {
              "wicket": 3,
              "score": "104/3",
              "batter": "Ali Nadeem",
              "over": "19.4"
            },
            {
              "wicket": 4,
              "score": "139/4",
              "batter": "Hamza Tariq",
              "over": "26.3"
            },
            {
              "wicket": 5,
              "score": "144/5",
              "batter": "Warren Campbell",
              "over": "28.4"
            },
            {
              "wicket": 6,
              "score": "238/6",
              "batter": "NR Kirton",
              "over": "46.5"
            },
            {
              "wicket": 7,
              "score": "252/7",
              "batter": "Shivam Sharma",
              "over": "48.2"
            },
            {
              "wicket": 8,
              "score": "257/8",
              "batter": "Sheel Patel",
              "over": "48.6"
            },
            {
              "wicket": 9,
              "score": "260/9",
              "batter": "Sukhjinder Singh",
              "over": "49.3"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "TE Albert • YS Samra",
              "runs": 47,
              "balls": 41
            },
            {
              "wickets": "2",
              "batters": "Ali Nadeem • YS Samra",
              "runs": 10,
              "balls": 16
            },
            {
              "wickets": "3",
              "batters": "Ali Nadeem • Hamza Tariq",
              "runs": 47,
              "balls": 61
            },
            {
              "wickets": "4",
              "batters": "Hamza Tariq • NR Kirton",
              "runs": 35,
              "balls": 41
            },
            {
              "wickets": "5",
              "batters": "NR Kirton • Warren Campbell",
              "runs": 5,
              "balls": 13
            },
            {
              "wickets": "6",
              "batters": "NR Kirton • Shivam Sharma",
              "runs": 94,
              "balls": 109
            },
            {
              "wickets": "7",
              "batters": "Sheel Patel • Shivam Sharma",
              "runs": 14,
              "balls": 9
            },
            {
              "wickets": "8",
              "batters": "Kaleem Sana • Sheel Patel",
              "runs": 5,
              "balls": 4
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 6,
              "wickets": 0,
              "cumulative": 6
            },
            {
              "over": 2,
              "runs": 7,
              "wickets": 0,
              "cumulative": 13
            },
            {
              "over": 3,
              "runs": 7,
              "wickets": 0,
              "cumulative": 20
            },
            {
              "over": 4,
              "runs": 3,
              "wickets": 0,
              "cumulative": 23
            },
            {
              "over": 5,
              "runs": 11,
              "wickets": 0,
              "cumulative": 34
            },
            {
              "over": 6,
              "runs": 8,
              "wickets": 0,
              "cumulative": 42
            },
            {
              "over": 7,
              "runs": 5,
              "wickets": 1,
              "cumulative": 47
            },
            {
              "over": 8,
              "runs": 5,
              "wickets": 0,
              "cumulative": 52
            },
            {
              "over": 9,
              "runs": 1,
              "wickets": 0,
              "cumulative": 53
            },
            {
              "over": 10,
              "runs": 4,
              "wickets": 1,
              "cumulative": 57
            },
            {
              "over": 11,
              "runs": 2,
              "wickets": 0,
              "cumulative": 59
            },
            {
              "over": 12,
              "runs": 4,
              "wickets": 0,
              "cumulative": 63
            },
            {
              "over": 13,
              "runs": 1,
              "wickets": 0,
              "cumulative": 64
            },
            {
              "over": 14,
              "runs": 6,
              "wickets": 0,
              "cumulative": 70
            },
            {
              "over": 15,
              "runs": 4,
              "wickets": 0,
              "cumulative": 74
            },
            {
              "over": 16,
              "runs": 6,
              "wickets": 0,
              "cumulative": 80
            },
            {
              "over": 17,
              "runs": 3,
              "wickets": 0,
              "cumulative": 83
            },
            {
              "over": 18,
              "runs": 7,
              "wickets": 0,
              "cumulative": 90
            },
            {
              "over": 19,
              "runs": 12,
              "wickets": 0,
              "cumulative": 102
            },
            {
              "over": 20,
              "runs": 2,
              "wickets": 1,
              "cumulative": 104
            },
            {
              "over": 21,
              "runs": 5,
              "wickets": 0,
              "cumulative": 109
            },
            {
              "over": 22,
              "runs": 7,
              "wickets": 0,
              "cumulative": 116
            },
            {
              "over": 23,
              "runs": 1,
              "wickets": 0,
              "cumulative": 117
            },
            {
              "over": 24,
              "runs": 2,
              "wickets": 0,
              "cumulative": 119
            },
            {
              "over": 25,
              "runs": 6,
              "wickets": 0,
              "cumulative": 125
            },
            {
              "over": 26,
              "runs": 13,
              "wickets": 0,
              "cumulative": 138
            },
            {
              "over": 27,
              "runs": 1,
              "wickets": 1,
              "cumulative": 139
            },
            {
              "over": 28,
              "runs": 3,
              "wickets": 0,
              "cumulative": 142
            },
            {
              "over": 29,
              "runs": 3,
              "wickets": 1,
              "cumulative": 145
            },
            {
              "over": 30,
              "runs": 0,
              "wickets": 0,
              "cumulative": 145
            },
            {
              "over": 31,
              "runs": 3,
              "wickets": 0,
              "cumulative": 148
            },
            {
              "over": 32,
              "runs": 9,
              "wickets": 0,
              "cumulative": 157
            },
            {
              "over": 33,
              "runs": 9,
              "wickets": 0,
              "cumulative": 166
            },
            {
              "over": 34,
              "runs": 5,
              "wickets": 0,
              "cumulative": 171
            },
            {
              "over": 35,
              "runs": 1,
              "wickets": 0,
              "cumulative": 172
            },
            {
              "over": 36,
              "runs": 2,
              "wickets": 0,
              "cumulative": 174
            },
            {
              "over": 37,
              "runs": 2,
              "wickets": 0,
              "cumulative": 176
            },
            {
              "over": 38,
              "runs": 0,
              "wickets": 0,
              "cumulative": 176
            },
            {
              "over": 39,
              "runs": 2,
              "wickets": 0,
              "cumulative": 178
            },
            {
              "over": 40,
              "runs": 5,
              "wickets": 0,
              "cumulative": 183
            },
            {
              "over": 41,
              "runs": 8,
              "wickets": 0,
              "cumulative": 191
            },
            {
              "over": 42,
              "runs": 10,
              "wickets": 0,
              "cumulative": 201
            },
            {
              "over": 43,
              "runs": 6,
              "wickets": 0,
              "cumulative": 207
            },
            {
              "over": 44,
              "runs": 9,
              "wickets": 0,
              "cumulative": 216
            },
            {
              "over": 45,
              "runs": 9,
              "wickets": 0,
              "cumulative": 225
            },
            {
              "over": 46,
              "runs": 4,
              "wickets": 0,
              "cumulative": 229
            },
            {
              "over": 47,
              "runs": 11,
              "wickets": 1,
              "cumulative": 240
            },
            {
              "over": 48,
              "runs": 10,
              "wickets": 0,
              "cumulative": 250
            },
            {
              "over": 49,
              "runs": 7,
              "wickets": 2,
              "cumulative": 257
            },
            {
              "over": 50,
              "runs": 7,
              "wickets": 1,
              "cumulative": 264
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–10",
              "runs": 57,
              "wickets": 2
            },
            {
              "name": "Middle",
              "overs": "11–40",
              "runs": 126,
              "wickets": 3
            },
            {
              "name": "Death",
              "overs": "41–50",
              "runs": 81,
              "wickets": 4
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 42,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 66,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 50,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 58,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 48,
              "pct": 18
            }
          ]
        }
      ],
      "mvp": {
        "name": "Shivam Sharma",
        "team": "UGA",
        "summary": "3/28 (6.1 ov)",
        "points": 98
      }
    },
    "commentary": [
      {
        "id": "1561127-i1-w10",
        "stamp": "32.1",
        "overNumber": 33,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! M Musinguzi — st Hamza Tariq b Shivam Sharma",
        "text": "Shivam Sharma breaks through! UGA 168/10 (32.1 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1561127-i1-o32-d2",
        "stamp": "31.3",
        "overNumber": 32,
        "badge": "4",
        "tone": "cyan",
        "title": "Sheel Patel to J Baguma — FOUR!",
        "text": "J Baguma finds the boundary off Sheel Patel! UGA now 165/9.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1561127-i1-o32-d0",
        "stamp": "31.1",
        "overNumber": 32,
        "badge": "4",
        "tone": "cyan",
        "title": "Sheel Patel to J Baguma — FOUR!",
        "text": "J Baguma finds the boundary off Sheel Patel! UGA now 161/9.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1561127-i1-o31-d0",
        "stamp": "30.1",
        "overNumber": 31,
        "badge": "4",
        "tone": "cyan",
        "title": "Shivam Sharma to J Baguma — FOUR!",
        "text": "J Baguma finds the boundary off Shivam Sharma! UGA now 154/9.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1561127-i1-w9",
        "stamp": "29.4",
        "overNumber": 30,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! Bilal Hassun — b Sheel Patel",
        "text": "Sheel Patel breaks through! UGA 150/9 (29.4 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1561127-i1-w8",
        "stamp": "26.1",
        "overNumber": 27,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! Riazat Ali Shah — c TE Albert b Shivam Sharma",
        "text": "Shivam Sharma breaks through! UGA 145/8 (26.1 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1561127-i1-o25-d5",
        "stamp": "24.6",
        "overNumber": 25,
        "badge": "6",
        "tone": "emerald",
        "title": "Shivam Sharma to Riazat Ali Shah — SIX!",
        "text": "Riazat Ali Shah finds the boundary off Shivam Sharma! UGA now 141/7.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1561127-i1-o24-d1",
        "stamp": "23.2",
        "overNumber": 24,
        "badge": "6",
        "tone": "emerald",
        "title": "Warren Campbell to Riazat Ali Shah — SIX!",
        "text": "Riazat Ali Shah finds the boundary off Warren Campbell! UGA now 130/7.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1561127-i1-o24-d0",
        "stamp": "23.1",
        "overNumber": 24,
        "badge": "4",
        "tone": "cyan",
        "title": "Warren Campbell to Riazat Ali Shah — FOUR!",
        "text": "Riazat Ali Shah finds the boundary off Warren Campbell! UGA now 124/7.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1561127-i1-w7",
        "stamp": "20.4",
        "overNumber": 21,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! DM Nakrani — st Hamza Tariq b Shivam Sharma",
        "text": "Shivam Sharma breaks through! UGA 114/7 (20.4 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1561127-i1-o21-d0",
        "stamp": "20.1",
        "overNumber": 21,
        "badge": "4",
        "tone": "cyan",
        "title": "Shivam Sharma to Riazat Ali Shah — FOUR!",
        "text": "Riazat Ali Shah finds the boundary off Shivam Sharma! UGA now 113/6.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1561127-i1-w6",
        "stamp": "16.5",
        "overNumber": 17,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! AR Ramjani — c Hamza Tariq b Warren Campbell",
        "text": "Warren Campbell breaks through! UGA 98/6 (16.5 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1561127-i1-w5",
        "stamp": "16.4",
        "overNumber": 17,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! Olipa Gerald — lbw b Warren Campbell",
        "text": "Warren Campbell breaks through! UGA 98/5 (16.4 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1561127-i1-o17-d1",
        "stamp": "16.2",
        "overNumber": 17,
        "badge": "4",
        "tone": "cyan",
        "title": "Warren Campbell to Riazat Ali Shah — FOUR!",
        "text": "Riazat Ali Shah finds the boundary off Warren Campbell! UGA now 97/4.",
        "category": "boundary",
        "team": "B"
      }
    ],
    "gender": "men"
  },
  {
    "id": "cricsheet-1561126",
    "sport": "cricket",
    "leagueId": "icc",
    "leagueName": "ICC Cricket World Cup Qualifier Play-off",
    "leagueShort": "ODI",
    "isInternational": true,
    "source": "cricsheet",
    "status": "FT",
    "startTimeIso": "2026-12-21T14:00:00Z",
    "title": "Kuwait vs Nepal — ICC Cricket World Cup Qualifier Play-off (Match 27)",
    "shortScoreA": "69/10",
    "subScoreA": "(22.3 ov)",
    "shortScoreB": "279/6",
    "subScoreB": "(50.0 ov)",
    "statusLine": "Nepal won by 210 runs • 2026-12-21 (Cricsheet Verified)",
    "bubbleTicker": "KUW 69/10 vs NEP 279/6",
    "bubbleDetail": "Nepal won by 210 runs",
    "teamA": {
      "code": "KUW",
      "name": "Kuwait",
      "shortName": "Kuwait",
      "color": "#10b981",
      "accent": "#06b6d4",
      "form": [
        "L",
        "W",
        "L",
        "W",
        "L"
      ]
    },
    "teamB": {
      "code": "NEP",
      "name": "Nepal",
      "shortName": "Nepal",
      "color": "#3b82f6",
      "accent": "#8b5cf6",
      "form": [
        "W",
        "W",
        "L",
        "W",
        "W"
      ]
    },
    "winProbA": 0,
    "winProbB": 100,
    "winProbTimeline": [
      {
        "label": "Start",
        "a": 50,
        "b": 50
      },
      {
        "label": "1 ov",
        "a": 49,
        "b": 51
      },
      {
        "label": "4 ov",
        "a": 51,
        "b": 49
      },
      {
        "label": "7 ov",
        "a": 55,
        "b": 45
      },
      {
        "label": "10 ov",
        "a": 58,
        "b": 42
      },
      {
        "label": "13 ov",
        "a": 60,
        "b": 40
      },
      {
        "label": "16 ov",
        "a": 37,
        "b": 63
      },
      {
        "label": "19 ov",
        "a": 35,
        "b": 65
      },
      {
        "label": "22 ov",
        "a": 30,
        "b": 70
      },
      {
        "label": "FT",
        "a": 0,
        "b": 100
      }
    ],
    "h2h": {
      "played": 0,
      "teamAWins": 0,
      "teamBWins": 1,
      "draws": 0,
      "recent": [
        "Cricsheet #1561126 (2026-12-21)"
      ]
    },
    "meta": {
      "venue": "Tribhuvan University International Cricket Ground, Kirtipur",
      "city": "Kirtipur",
      "weather": "Played 2026-12-21",
      "temp": "Archive",
      "toss": "KUW won toss, chose to Field",
      "officials": "Umpires: Ahmed Shah Pakteen, Christopher Taylor",
      "broadcast": [
        "Cricsheet Official Data"
      ],
      "stage": "Match 27",
      "series": "ICC Cricket World Cup Qualifier Play-off"
    },
    "news": [
      "Verified ball-by-ball archive imported from Cricsheet (#1561126).",
      "Player of the Match: Basir Ahamad (88 (80) • SR 110.0).",
      "Result: Nepal won by 210 runs at Tribhuvan University International Cricket Ground, Kirtipur."
    ],
    "cricket": {
      "format": "ODI",
      "totalOvers": 50,
      "target": 280,
      "equation": "Nepal won by 210 runs",
      "crr": 3.07,
      "currentOverBalls": [
        "W"
      ],
      "battingTeam": "A",
      "innings": [
        {
          "teamCode": "KUW",
          "teamName": "Kuwait",
          "label": "KUW 2nd Innings",
          "runs": 69,
          "wickets": 10,
          "overs": "22.3",
          "ballsFaced": 135,
          "runRate": 3.07,
          "extras": {
            "total": 9,
            "b": 4,
            "lb": 2,
            "w": 3,
            "nb": 0,
            "p": 0
          },
          "batters": [
            {
              "id": "1561126-b-1-0",
              "name": "R Sandaruwan",
              "role": "Batter",
              "dismissal": "c K Bhurtel b NK Yadav",
              "runs": 0,
              "balls": 3,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            },
            {
              "id": "1561126-b-1-1",
              "name": "CV Anto",
              "role": "Batter",
              "dismissal": "b S Lamichhane",
              "runs": 27,
              "balls": 37,
              "fours": 3,
              "sixes": 1,
              "sr": 73.0,
              "isOut": true,
              "fantasyPts": 32
            },
            {
              "id": "1561126-b-1-2",
              "name": "Meet Bhavsar",
              "role": "Batter",
              "dismissal": "b NK Yadav",
              "runs": 4,
              "balls": 8,
              "fours": 1,
              "sixes": 0,
              "sr": 50.0,
              "isOut": true,
              "fantasyPts": 5
            },
            {
              "id": "1561126-b-1-3",
              "name": "Muhammad Umar",
              "role": "Batter",
              "dismissal": "c D Khanal b NK Yadav",
              "runs": 0,
              "balls": 2,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            },
            {
              "id": "1561126-b-1-4",
              "name": "MNM Aslam",
              "role": "Batter",
              "dismissal": "c Basir Ahamad b Abhishesh Gautam",
              "runs": 6,
              "balls": 20,
              "fours": 1,
              "sixes": 0,
              "sr": 30.0,
              "isOut": true,
              "fantasyPts": 7
            },
            {
              "id": "1561126-b-1-5",
              "name": "Nimish Lathief",
              "role": "Batter",
              "dismissal": "b Gulsan Jha",
              "runs": 3,
              "balls": 25,
              "fours": 0,
              "sixes": 0,
              "sr": 12.0,
              "isOut": true,
              "fantasyPts": 3
            },
            {
              "id": "1561126-b-1-6",
              "name": "Bilal Tahir",
              "role": "Batter",
              "dismissal": "b S Lamichhane",
              "runs": 0,
              "balls": 2,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            },
            {
              "id": "1561126-b-1-7",
              "name": "Shiraz Khan",
              "role": "Batter",
              "dismissal": "b S Lamichhane",
              "runs": 0,
              "balls": 1,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            },
            {
              "id": "1561126-b-1-8",
              "name": "Yasin Patel",
              "role": "Batter",
              "dismissal": "b S Lamichhane",
              "runs": 7,
              "balls": 10,
              "fours": 0,
              "sixes": 1,
              "sr": 70.0,
              "isOut": true,
              "fantasyPts": 9
            },
            {
              "id": "1561126-b-1-9",
              "name": "Ansal Nazar",
              "role": "Batter",
              "dismissal": "c Arjun Kumal b NK Yadav",
              "runs": 13,
              "balls": 25,
              "fours": 1,
              "sixes": 1,
              "sr": 52.0,
              "isOut": true,
              "fantasyPts": 16
            },
            {
              "id": "1561126-b-1-10",
              "name": "Mohamed Shafeeq *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 0,
              "balls": 2,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": false,
              "fantasyPts": 0
            }
          ],
          "didNotBat": [],
          "bowlers": [
            {
              "id": "1561126-bw-1-0",
              "name": "NK Yadav",
              "overs": "6.3",
              "ballsBowled": 39,
              "maidens": 0,
              "runs": 21,
              "wickets": 4,
              "econ": 3.23,
              "dots": 30,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 104
            },
            {
              "id": "1561126-bw-1-1",
              "name": "Rashid Khan",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 13,
              "wickets": 0,
              "econ": 4.33,
              "dots": 13,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 4
            },
            {
              "id": "1561126-bw-1-2",
              "name": "Abhishesh Gautam",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 13,
              "wickets": 1,
              "econ": 3.25,
              "dots": 16,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1561126-bw-1-3",
              "name": "LN Rajbanshi",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 1,
              "runs": 2,
              "wickets": 0,
              "econ": 0.67,
              "dots": 16,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 16
            },
            {
              "id": "1561126-bw-1-4",
              "name": "S Lamichhane",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 2,
              "runs": 7,
              "wickets": 4,
              "econ": 1.75,
              "dots": 22,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 128
            },
            {
              "id": "1561126-bw-1-5",
              "name": "Gulsan Jha",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 7,
              "wickets": 1,
              "econ": 3.5,
              "dots": 9,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 29
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "6/1",
              "batter": "R Sandaruwan",
              "over": "0.6"
            },
            {
              "wicket": 2,
              "score": "12/2",
              "batter": "Meet Bhavsar",
              "over": "2.5"
            },
            {
              "wicket": 3,
              "score": "18/3",
              "batter": "Muhammad Umar",
              "over": "4.1"
            },
            {
              "wicket": 4,
              "score": "35/4",
              "batter": "MNM Aslam",
              "over": "9.4"
            },
            {
              "wicket": 5,
              "score": "48/5",
              "batter": "CV Anto",
              "over": "15.3"
            },
            {
              "wicket": 6,
              "score": "48/6",
              "batter": "Bilal Tahir",
              "over": "15.5"
            },
            {
              "wicket": 7,
              "score": "48/7",
              "batter": "Shiraz Khan",
              "over": "15.6"
            },
            {
              "wicket": 8,
              "score": "48/8",
              "batter": "Nimish Lathief",
              "over": "16.2"
            },
            {
              "wicket": 9,
              "score": "61/9",
              "batter": "Yasin Patel",
              "over": "19.6"
            },
            {
              "wicket": 10,
              "score": "69/10",
              "batter": "Ansal Nazar",
              "over": "22.3"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "CV Anto • R Sandaruwan",
              "runs": 6,
              "balls": 6
            },
            {
              "wickets": "2",
              "batters": "CV Anto • Meet Bhavsar",
              "runs": 6,
              "balls": 11
            },
            {
              "wickets": "3",
              "batters": "CV Anto • Muhammad Umar",
              "runs": 6,
              "balls": 8
            },
            {
              "wickets": "4",
              "batters": "CV Anto • MNM Aslam",
              "runs": 17,
              "balls": 33
            },
            {
              "wickets": "5",
              "batters": "CV Anto • Nimish Lathief",
              "runs": 13,
              "balls": 35
            },
            {
              "wickets": "6",
              "batters": "Bilal Tahir • Nimish Lathief",
              "runs": 0,
              "balls": 2
            },
            {
              "wickets": "7",
              "batters": "Nimish Lathief • Shiraz Khan",
              "runs": 0,
              "balls": 1
            },
            {
              "wickets": "8",
              "batters": "Nimish Lathief • Yasin Patel",
              "runs": 0,
              "balls": 2
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 6,
              "wickets": 1,
              "cumulative": 6
            },
            {
              "over": 2,
              "runs": 2,
              "wickets": 0,
              "cumulative": 8
            },
            {
              "over": 3,
              "runs": 4,
              "wickets": 1,
              "cumulative": 12
            },
            {
              "over": 4,
              "runs": 6,
              "wickets": 0,
              "cumulative": 18
            },
            {
              "over": 5,
              "runs": 1,
              "wickets": 1,
              "cumulative": 19
            },
            {
              "over": 6,
              "runs": 6,
              "wickets": 0,
              "cumulative": 25
            },
            {
              "over": 7,
              "runs": 1,
              "wickets": 0,
              "cumulative": 26
            },
            {
              "over": 8,
              "runs": 5,
              "wickets": 0,
              "cumulative": 31
            },
            {
              "over": 9,
              "runs": 3,
              "wickets": 0,
              "cumulative": 34
            },
            {
              "over": 10,
              "runs": 5,
              "wickets": 1,
              "cumulative": 39
            },
            {
              "over": 11,
              "runs": 1,
              "wickets": 0,
              "cumulative": 40
            },
            {
              "over": 12,
              "runs": 4,
              "wickets": 0,
              "cumulative": 44
            },
            {
              "over": 13,
              "runs": 1,
              "wickets": 0,
              "cumulative": 45
            },
            {
              "over": 14,
              "runs": 3,
              "wickets": 0,
              "cumulative": 48
            },
            {
              "over": 15,
              "runs": 0,
              "wickets": 0,
              "cumulative": 48
            },
            {
              "over": 16,
              "runs": 0,
              "wickets": 3,
              "cumulative": 48
            },
            {
              "over": 17,
              "runs": 1,
              "wickets": 1,
              "cumulative": 49
            },
            {
              "over": 18,
              "runs": 0,
              "wickets": 0,
              "cumulative": 49
            },
            {
              "over": 19,
              "runs": 6,
              "wickets": 0,
              "cumulative": 55
            },
            {
              "over": 20,
              "runs": 6,
              "wickets": 1,
              "cumulative": 61
            },
            {
              "over": 21,
              "runs": 7,
              "wickets": 0,
              "cumulative": 68
            },
            {
              "over": 22,
              "runs": 1,
              "wickets": 0,
              "cumulative": 69
            },
            {
              "over": 23,
              "runs": 0,
              "wickets": 1,
              "cumulative": 69
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–10",
              "runs": 39,
              "wickets": 4
            },
            {
              "name": "Middle",
              "overs": "11–40",
              "runs": 30,
              "wickets": 6
            },
            {
              "name": "Death",
              "overs": "41–23",
              "runs": 0,
              "wickets": 0
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 11,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 17,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 13,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 15,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 12,
              "pct": 18
            }
          ]
        },
        {
          "teamCode": "NEP",
          "teamName": "Nepal",
          "label": "NEP 1st Innings",
          "runs": 279,
          "wickets": 6,
          "overs": "50.0",
          "ballsFaced": 300,
          "runRate": 5.58,
          "extras": {
            "total": 18,
            "b": 4,
            "lb": 1,
            "w": 12,
            "nb": 1,
            "p": 0
          },
          "batters": [
            {
              "id": "1561126-b-0-0",
              "name": "Arjun Kumal",
              "role": "Batter",
              "dismissal": "b Meet Bhavsar",
              "runs": 9,
              "balls": 23,
              "fours": 0,
              "sixes": 0,
              "sr": 39.1,
              "isOut": true,
              "fantasyPts": 9
            },
            {
              "id": "1561126-b-0-1",
              "name": "K Bhurtel",
              "role": "Batter",
              "dismissal": "c & b Meet Bhavsar",
              "runs": 51,
              "balls": 67,
              "fours": 3,
              "sixes": 3,
              "sr": 76.1,
              "isOut": true,
              "fantasyPts": 68
            },
            {
              "id": "1561126-b-0-2",
              "name": "D Khanal",
              "role": "Batter",
              "dismissal": "c Shiraz Khan b Meet Bhavsar",
              "runs": 1,
              "balls": 6,
              "fours": 0,
              "sixes": 0,
              "sr": 16.7,
              "isOut": true,
              "fantasyPts": 1
            },
            {
              "id": "1561126-b-0-3",
              "name": "RK Paudel",
              "role": "Batter",
              "dismissal": "c Yasin Patel b MNM Aslam",
              "runs": 58,
              "balls": 81,
              "fours": 3,
              "sixes": 0,
              "sr": 71.6,
              "isOut": true,
              "fantasyPts": 69
            },
            {
              "id": "1561126-b-0-4",
              "name": "Basir Ahamad",
              "role": "Batter",
              "dismissal": "c CV Anto b Yasin Patel",
              "runs": 88,
              "balls": 80,
              "fours": 4,
              "sixes": 5,
              "sr": 110.0,
              "isOut": true,
              "fantasyPts": 110
            },
            {
              "id": "1561126-b-0-5",
              "name": "Rashid Khan",
              "role": "Batter",
              "dismissal": "b Yasin Patel",
              "runs": 32,
              "balls": 31,
              "fours": 4,
              "sixes": 0,
              "sr": 103.2,
              "isOut": true,
              "fantasyPts": 40
            },
            {
              "id": "1561126-b-0-6",
              "name": "Gulsan Jha *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 21,
              "balls": 11,
              "fours": 2,
              "sixes": 1,
              "sr": 190.9,
              "isOut": false,
              "fantasyPts": 25
            },
            {
              "id": "1561126-b-0-7",
              "name": "NK Yadav *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 1,
              "balls": 2,
              "fours": 0,
              "sixes": 0,
              "sr": 50.0,
              "isOut": false,
              "fantasyPts": 1
            }
          ],
          "didNotBat": [
            "Abhishesh Gautam",
            "S Lamichhane",
            "LN Rajbanshi"
          ],
          "bowlers": [
            {
              "id": "1561126-bw-0-0",
              "name": "Yasin Patel",
              "overs": "10.0",
              "ballsBowled": 60,
              "maidens": 2,
              "runs": 50,
              "wickets": 2,
              "econ": 5.0,
              "dots": 36,
              "wides": 4,
              "noBalls": 0,
              "fantasyPts": 78
            },
            {
              "id": "1561126-bw-0-1",
              "name": "Mohamed Shafeeq",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 44,
              "wickets": 0,
              "econ": 11.0,
              "dots": 10,
              "wides": 3,
              "noBalls": 1,
              "fantasyPts": 4
            },
            {
              "id": "1561126-bw-0-2",
              "name": "Meet Bhavsar",
              "overs": "10.0",
              "ballsBowled": 60,
              "maidens": 0,
              "runs": 27,
              "wickets": 3,
              "econ": 2.7,
              "dots": 39,
              "wides": 2,
              "noBalls": 0,
              "fantasyPts": 79
            },
            {
              "id": "1561126-bw-0-3",
              "name": "MNM Aslam",
              "overs": "10.0",
              "ballsBowled": 60,
              "maidens": 0,
              "runs": 40,
              "wickets": 1,
              "econ": 4.0,
              "dots": 30,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1561126-bw-0-4",
              "name": "Shiraz Khan",
              "overs": "1.0",
              "ballsBowled": 6,
              "maidens": 0,
              "runs": 14,
              "wickets": 0,
              "econ": 14.0,
              "dots": 2,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1561126-bw-0-5",
              "name": "Nimish Lathief",
              "overs": "9.0",
              "ballsBowled": 54,
              "maidens": 0,
              "runs": 67,
              "wickets": 0,
              "econ": 7.44,
              "dots": 20,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 4
            },
            {
              "id": "1561126-bw-0-6",
              "name": "Ansal Nazar",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 12,
              "wickets": 0,
              "econ": 4.0,
              "dots": 10,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 4
            },
            {
              "id": "1561126-bw-0-7",
              "name": "Bilal Tahir",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 20,
              "wickets": 0,
              "econ": 6.67,
              "dots": 6,
              "wides": 2,
              "noBalls": 0,
              "fantasyPts": 0
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "22/1",
              "batter": "Arjun Kumal",
              "over": "5.4"
            },
            {
              "wicket": 2,
              "score": "24/2",
              "batter": "D Khanal",
              "over": "7.6"
            },
            {
              "wicket": 3,
              "score": "87/3",
              "batter": "K Bhurtel",
              "over": "22.3"
            },
            {
              "wicket": 4,
              "score": "152/4",
              "batter": "RK Paudel",
              "over": "36.3"
            },
            {
              "wicket": 5,
              "score": "225/5",
              "batter": "Rashid Khan",
              "over": "46.3"
            },
            {
              "wicket": 6,
              "score": "255/6",
              "batter": "Basir Ahamad",
              "over": "48.3"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "Arjun Kumal • K Bhurtel",
              "runs": 22,
              "balls": 34
            },
            {
              "wickets": "2",
              "batters": "D Khanal • K Bhurtel",
              "runs": 2,
              "balls": 14
            },
            {
              "wickets": "3",
              "batters": "K Bhurtel • RK Paudel",
              "runs": 63,
              "balls": 87
            },
            {
              "wickets": "4",
              "batters": "Basir Ahamad • RK Paudel",
              "runs": 65,
              "balls": 84
            },
            {
              "wickets": "5",
              "batters": "Basir Ahamad • Rashid Khan",
              "runs": 73,
              "balls": 60
            },
            {
              "wickets": "6",
              "batters": "Basir Ahamad • Gulsan Jha",
              "runs": 30,
              "balls": 12
            },
            {
              "wickets": "7*",
              "batters": "Gulsan Jha • NK Yadav",
              "runs": 24,
              "balls": 9
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 3,
              "wickets": 0,
              "cumulative": 3
            },
            {
              "over": 2,
              "runs": 1,
              "wickets": 0,
              "cumulative": 4
            },
            {
              "over": 3,
              "runs": 3,
              "wickets": 0,
              "cumulative": 7
            },
            {
              "over": 4,
              "runs": 10,
              "wickets": 0,
              "cumulative": 17
            },
            {
              "over": 5,
              "runs": 3,
              "wickets": 0,
              "cumulative": 20
            },
            {
              "over": 6,
              "runs": 2,
              "wickets": 1,
              "cumulative": 22
            },
            {
              "over": 7,
              "runs": 0,
              "wickets": 0,
              "cumulative": 22
            },
            {
              "over": 8,
              "runs": 2,
              "wickets": 1,
              "cumulative": 24
            },
            {
              "over": 9,
              "runs": 0,
              "wickets": 0,
              "cumulative": 24
            },
            {
              "over": 10,
              "runs": 5,
              "wickets": 0,
              "cumulative": 29
            },
            {
              "over": 11,
              "runs": 3,
              "wickets": 0,
              "cumulative": 32
            },
            {
              "over": 12,
              "runs": 1,
              "wickets": 0,
              "cumulative": 33
            },
            {
              "over": 13,
              "runs": 3,
              "wickets": 0,
              "cumulative": 36
            },
            {
              "over": 14,
              "runs": 5,
              "wickets": 0,
              "cumulative": 41
            },
            {
              "over": 15,
              "runs": 4,
              "wickets": 0,
              "cumulative": 45
            },
            {
              "over": 16,
              "runs": 4,
              "wickets": 0,
              "cumulative": 49
            },
            {
              "over": 17,
              "runs": 3,
              "wickets": 0,
              "cumulative": 52
            },
            {
              "over": 18,
              "runs": 2,
              "wickets": 0,
              "cumulative": 54
            },
            {
              "over": 19,
              "runs": 14,
              "wickets": 0,
              "cumulative": 68
            },
            {
              "over": 20,
              "runs": 5,
              "wickets": 0,
              "cumulative": 73
            },
            {
              "over": 21,
              "runs": 3,
              "wickets": 0,
              "cumulative": 76
            },
            {
              "over": 22,
              "runs": 10,
              "wickets": 0,
              "cumulative": 86
            },
            {
              "over": 23,
              "runs": 1,
              "wickets": 1,
              "cumulative": 87
            },
            {
              "over": 24,
              "runs": 3,
              "wickets": 0,
              "cumulative": 90
            },
            {
              "over": 25,
              "runs": 2,
              "wickets": 0,
              "cumulative": 92
            },
            {
              "over": 26,
              "runs": 6,
              "wickets": 0,
              "cumulative": 98
            },
            {
              "over": 27,
              "runs": 3,
              "wickets": 0,
              "cumulative": 101
            },
            {
              "over": 28,
              "runs": 6,
              "wickets": 0,
              "cumulative": 107
            },
            {
              "over": 29,
              "runs": 3,
              "wickets": 0,
              "cumulative": 110
            },
            {
              "over": 30,
              "runs": 2,
              "wickets": 0,
              "cumulative": 112
            },
            {
              "over": 31,
              "runs": 6,
              "wickets": 0,
              "cumulative": 118
            },
            {
              "over": 32,
              "runs": 13,
              "wickets": 0,
              "cumulative": 131
            },
            {
              "over": 33,
              "runs": 2,
              "wickets": 0,
              "cumulative": 133
            },
            {
              "over": 34,
              "runs": 5,
              "wickets": 0,
              "cumulative": 138
            },
            {
              "over": 35,
              "runs": 4,
              "wickets": 0,
              "cumulative": 142
            },
            {
              "over": 36,
              "runs": 8,
              "wickets": 0,
              "cumulative": 150
            },
            {
              "over": 37,
              "runs": 2,
              "wickets": 1,
              "cumulative": 152
            },
            {
              "over": 38,
              "runs": 7,
              "wickets": 0,
              "cumulative": 159
            },
            {
              "over": 39,
              "runs": 7,
              "wickets": 0,
              "cumulative": 166
            },
            {
              "over": 40,
              "runs": 11,
              "wickets": 0,
              "cumulative": 177
            },
            {
              "over": 41,
              "runs": 4,
              "wickets": 0,
              "cumulative": 181
            },
            {
              "over": 42,
              "runs": 3,
              "wickets": 0,
              "cumulative": 184
            },
            {
              "over": 43,
              "runs": 11,
              "wickets": 0,
              "cumulative": 195
            },
            {
              "over": 44,
              "runs": 8,
              "wickets": 0,
              "cumulative": 203
            },
            {
              "over": 45,
              "runs": 13,
              "wickets": 0,
              "cumulative": 216
            },
            {
              "over": 46,
              "runs": 7,
              "wickets": 0,
              "cumulative": 223
            },
            {
              "over": 47,
              "runs": 4,
              "wickets": 1,
              "cumulative": 227
            },
            {
              "over": 48,
              "runs": 20,
              "wickets": 0,
              "cumulative": 247
            },
            {
              "over": 49,
              "runs": 10,
              "wickets": 1,
              "cumulative": 257
            },
            {
              "over": 50,
              "runs": 22,
              "wickets": 0,
              "cumulative": 279
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–10",
              "runs": 29,
              "wickets": 2
            },
            {
              "name": "Middle",
              "overs": "11–40",
              "runs": 148,
              "wickets": 2
            },
            {
              "name": "Death",
              "overs": "41–50",
              "runs": 102,
              "wickets": 2
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 45,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 70,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 53,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 61,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 50,
              "pct": 18
            }
          ]
        }
      ],
      "mvp": {
        "name": "Basir Ahamad",
        "team": "NEP",
        "summary": "88 (80) • SR 110.0",
        "points": 98
      }
    },
    "commentary": [
      {
        "id": "1561126-i1-w10",
        "stamp": "22.3",
        "overNumber": 23,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! Ansal Nazar — c Arjun Kumal b NK Yadav",
        "text": "NK Yadav breaks through! KUW 69/10 (22.3 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1561126-i1-o21-d0",
        "stamp": "20.1",
        "overNumber": 21,
        "badge": "6",
        "tone": "emerald",
        "title": "NK Yadav to Ansal Nazar — SIX!",
        "text": "Ansal Nazar finds the boundary off NK Yadav! KUW now 67/9.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1561126-i1-w9",
        "stamp": "19.6",
        "overNumber": 20,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! Yasin Patel — b S Lamichhane",
        "text": "S Lamichhane breaks through! KUW 61/9 (19.6 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1561126-i1-o20-d4",
        "stamp": "19.5",
        "overNumber": 20,
        "badge": "6",
        "tone": "emerald",
        "title": "S Lamichhane to Yasin Patel — SIX!",
        "text": "Yasin Patel finds the boundary off S Lamichhane! KUW now 61/8.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1561126-i1-o19-d5",
        "stamp": "18.5",
        "overNumber": 19,
        "badge": "4",
        "tone": "cyan",
        "title": "Gulsan Jha to Ansal Nazar — FOUR!",
        "text": "Ansal Nazar finds the boundary off Gulsan Jha! KUW now 55/8.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1561126-i1-w8",
        "stamp": "16.2",
        "overNumber": 17,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! Nimish Lathief — b Gulsan Jha",
        "text": "Gulsan Jha breaks through! KUW 48/8 (16.2 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1561126-i1-w7",
        "stamp": "15.6",
        "overNumber": 16,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! Shiraz Khan — b S Lamichhane",
        "text": "S Lamichhane breaks through! KUW 48/7 (15.6 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1561126-i1-w6",
        "stamp": "15.5",
        "overNumber": 16,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! Bilal Tahir — b S Lamichhane",
        "text": "S Lamichhane breaks through! KUW 48/6 (15.5 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1561126-i1-w5",
        "stamp": "15.3",
        "overNumber": 16,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! CV Anto — b S Lamichhane",
        "text": "S Lamichhane breaks through! KUW 48/5 (15.3 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1561126-i1-o12-d1",
        "stamp": "11.2",
        "overNumber": 12,
        "badge": "4",
        "tone": "cyan",
        "title": "Abhishesh Gautam to CV Anto — FOUR!",
        "text": "CV Anto finds the boundary off Abhishesh Gautam! KUW now 44/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1561126-i1-w4",
        "stamp": "9.4",
        "overNumber": 10,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! MNM Aslam — c Basir Ahamad b Abhishesh Gautam",
        "text": "Abhishesh Gautam breaks through! KUW 35/4 (9.4 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1561126-i1-o8-d4",
        "stamp": "7.5",
        "overNumber": 8,
        "badge": "4",
        "tone": "cyan",
        "title": "Abhishesh Gautam to MNM Aslam — FOUR!",
        "text": "MNM Aslam finds the boundary off Abhishesh Gautam! KUW now 31/3.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1561126-i1-o6-d3",
        "stamp": "5.3",
        "overNumber": 6,
        "badge": "4",
        "tone": "cyan",
        "title": "Rashid Khan to CV Anto — FOUR!",
        "text": "CV Anto finds the boundary off Rashid Khan! KUW now 24/3.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1561126-i1-w3",
        "stamp": "4.1",
        "overNumber": 5,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! Muhammad Umar — c D Khanal b NK Yadav",
        "text": "NK Yadav breaks through! KUW 18/3 (4.1 ov).",
        "category": "wicket",
        "team": "A"
      }
    ],
    "gender": "men"
  },
  {
    "id": "cricsheet-1566849",
    "sport": "cricket",
    "leagueId": "icc",
    "leagueName": "Thailand Tri-Nation T20I Series",
    "leagueShort": "T20I",
    "isInternational": true,
    "source": "cricsheet",
    "status": "FT",
    "startTimeIso": "2026-12-20T14:00:00Z",
    "title": "Philippines vs Singapore — Thailand Tri-Nation T20I Series (Match 6)",
    "shortScoreA": "167/4",
    "subScoreA": "(19.0 ov)",
    "shortScoreB": "165/5",
    "subScoreB": "(20.0 ov)",
    "statusLine": "Philippines won by 6 wickets • 2026-12-20 (Cricsheet Verified)",
    "bubbleTicker": "PHI 167/4 vs SIN 165/5",
    "bubbleDetail": "Philippines won by 6 wickets",
    "teamA": {
      "code": "PHI",
      "name": "Philippines",
      "shortName": "Philippines",
      "color": "#10b981",
      "accent": "#06b6d4",
      "form": [
        "W",
        "W",
        "L",
        "W",
        "W"
      ]
    },
    "teamB": {
      "code": "SIN",
      "name": "Singapore",
      "shortName": "Singapore",
      "color": "#3b82f6",
      "accent": "#8b5cf6",
      "form": [
        "L",
        "W",
        "L",
        "W",
        "L"
      ]
    },
    "winProbA": 100,
    "winProbB": 0,
    "winProbTimeline": [
      {
        "label": "Start",
        "a": 50,
        "b": 50
      },
      {
        "label": "1 ov",
        "a": 49,
        "b": 51
      },
      {
        "label": "4 ov",
        "a": 58,
        "b": 42
      },
      {
        "label": "7 ov",
        "a": 58,
        "b": 42
      },
      {
        "label": "10 ov",
        "a": 49,
        "b": 51
      },
      {
        "label": "13 ov",
        "a": 49,
        "b": 51
      },
      {
        "label": "16 ov",
        "a": 34,
        "b": 66
      },
      {
        "label": "19 ov",
        "a": 63,
        "b": 37
      },
      {
        "label": "FT",
        "a": 100,
        "b": 0
      }
    ],
    "h2h": {
      "played": 0,
      "teamAWins": 1,
      "teamBWins": 0,
      "draws": 0,
      "recent": [
        "Cricsheet #1566849 (2026-12-20)"
      ]
    },
    "meta": {
      "venue": "Terdthai Cricket Ground, Bangkok",
      "city": "Bangkok",
      "weather": "Played 2026-12-20",
      "temp": "Archive",
      "toss": "SIN won toss, chose to Bat",
      "officials": "Umpires: AK Rana, Rajesh Pillai",
      "broadcast": [
        "Cricsheet Official Data"
      ],
      "stage": "Match 6",
      "series": "Thailand Tri-Nation T20I Series"
    },
    "news": [
      "Verified ball-by-ball archive imported from Cricsheet (#1566849).",
      "Player of the Match: N Tanner (91* (54) • SR 168.5).",
      "Result: Philippines won by 6 wickets at Terdthai Cricket Ground, Bangkok."
    ],
    "cricket": {
      "format": "T20I",
      "totalOvers": 20,
      "target": 166,
      "equation": "Philippines won by 6 wickets",
      "crr": 8.79,
      "currentOverBalls": [
        "W"
      ],
      "battingTeam": "A",
      "innings": [
        {
          "teamCode": "PHI",
          "teamName": "Philippines",
          "label": "PHI 2nd Innings",
          "runs": 167,
          "wickets": 4,
          "overs": "19.0",
          "ballsFaced": 114,
          "runRate": 8.79,
          "extras": {
            "total": 8,
            "b": 0,
            "lb": 1,
            "w": 7,
            "nb": 0,
            "p": 0
          },
          "batters": [
            {
              "id": "1566849-b-1-0",
              "name": "A Donovan",
              "role": "Batter",
              "dismissal": "c IP Swaney b Manpreet Singh",
              "runs": 20,
              "balls": 16,
              "fours": 3,
              "sixes": 0,
              "sr": 125.0,
              "isOut": true,
              "fantasyPts": 23
            },
            {
              "id": "1566849-b-1-1",
              "name": "DC Smith",
              "role": "Batter",
              "dismissal": "c RR Naik b V Gupta",
              "runs": 12,
              "balls": 11,
              "fours": 2,
              "sixes": 0,
              "sr": 109.1,
              "isOut": true,
              "fantasyPts": 14
            },
            {
              "id": "1566849-b-1-2",
              "name": "N Tanner *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 91,
              "balls": 54,
              "fours": 4,
              "sixes": 8,
              "sr": 168.5,
              "isOut": false,
              "fantasyPts": 119
            },
            {
              "id": "1566849-b-1-3",
              "name": "J Tuffin",
              "role": "Batter",
              "dismissal": "run out (Manpreet Singh)",
              "runs": 25,
              "balls": 24,
              "fours": 2,
              "sixes": 0,
              "sr": 104.2,
              "isOut": true,
              "fantasyPts": 27
            },
            {
              "id": "1566849-b-1-4",
              "name": "JEA Doctora",
              "role": "Batter",
              "dismissal": "b K Venkatraman",
              "runs": 10,
              "balls": 8,
              "fours": 0,
              "sixes": 1,
              "sr": 125.0,
              "isOut": true,
              "fantasyPts": 12
            },
            {
              "id": "1566849-b-1-5",
              "name": "R Goodwin *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 1,
              "balls": 1,
              "fours": 0,
              "sixes": 0,
              "sr": 100.0,
              "isOut": false,
              "fantasyPts": 1
            }
          ],
          "didNotBat": [
            "ASF Sirah",
            "CJ Stamp",
            "G Chohan",
            "Huzaifa Mohammed",
            "H Isorena"
          ],
          "bowlers": [
            {
              "id": "1566849-bw-1-0",
              "name": "V Gupta",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 34,
              "wickets": 1,
              "econ": 8.5,
              "dots": 8,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1566849-bw-1-1",
              "name": "K Venkatraman",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 41,
              "wickets": 1,
              "econ": 10.25,
              "dots": 9,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1566849-bw-1-2",
              "name": "Manpreet Singh",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 20,
              "wickets": 1,
              "econ": 5.0,
              "dots": 14,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1566849-bw-1-3",
              "name": "IP Swaney",
              "overs": "1.0",
              "ballsBowled": 6,
              "maidens": 0,
              "runs": 11,
              "wickets": 0,
              "econ": 11.0,
              "dots": 3,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1566849-bw-1-4",
              "name": "A Chaudhary",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 33,
              "wickets": 0,
              "econ": 11.0,
              "dots": 2,
              "wides": 6,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1566849-bw-1-5",
              "name": "A Vuthandam",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 27,
              "wickets": 0,
              "econ": 9.0,
              "dots": 3,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "17/1",
              "batter": "DC Smith",
              "over": "2.5"
            },
            {
              "wicket": 2,
              "score": "45/2",
              "batter": "A Donovan",
              "over": "5.2"
            },
            {
              "wicket": 3,
              "score": "110/3",
              "batter": "J Tuffin",
              "over": "15.2"
            },
            {
              "wicket": 4,
              "score": "160/4",
              "batter": "JEA Doctora",
              "over": "18.4"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "A Donovan • DC Smith",
              "runs": 17,
              "balls": 17
            },
            {
              "wickets": "2",
              "batters": "A Donovan • N Tanner",
              "runs": 28,
              "balls": 15
            },
            {
              "wickets": "3",
              "batters": "J Tuffin • N Tanner",
              "runs": 65,
              "balls": 60
            },
            {
              "wickets": "4",
              "batters": "JEA Doctora • N Tanner",
              "runs": 50,
              "balls": 20
            },
            {
              "wickets": "5*",
              "batters": "N Tanner • R Goodwin",
              "runs": 7,
              "balls": 2
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 5,
              "wickets": 0,
              "cumulative": 5
            },
            {
              "over": 2,
              "runs": 6,
              "wickets": 0,
              "cumulative": 11
            },
            {
              "over": 3,
              "runs": 10,
              "wickets": 1,
              "cumulative": 21
            },
            {
              "over": 4,
              "runs": 13,
              "wickets": 0,
              "cumulative": 34
            },
            {
              "over": 5,
              "runs": 11,
              "wickets": 0,
              "cumulative": 45
            },
            {
              "over": 6,
              "runs": 6,
              "wickets": 1,
              "cumulative": 51
            },
            {
              "over": 7,
              "runs": 11,
              "wickets": 0,
              "cumulative": 62
            },
            {
              "over": 8,
              "runs": 4,
              "wickets": 0,
              "cumulative": 66
            },
            {
              "over": 9,
              "runs": 6,
              "wickets": 0,
              "cumulative": 72
            },
            {
              "over": 10,
              "runs": 2,
              "wickets": 0,
              "cumulative": 74
            },
            {
              "over": 11,
              "runs": 8,
              "wickets": 0,
              "cumulative": 82
            },
            {
              "over": 12,
              "runs": 8,
              "wickets": 0,
              "cumulative": 90
            },
            {
              "over": 13,
              "runs": 7,
              "wickets": 0,
              "cumulative": 97
            },
            {
              "over": 14,
              "runs": 5,
              "wickets": 0,
              "cumulative": 102
            },
            {
              "over": 15,
              "runs": 8,
              "wickets": 0,
              "cumulative": 110
            },
            {
              "over": 16,
              "runs": 2,
              "wickets": 1,
              "cumulative": 112
            },
            {
              "over": 17,
              "runs": 22,
              "wickets": 0,
              "cumulative": 134
            },
            {
              "over": 18,
              "runs": 12,
              "wickets": 0,
              "cumulative": 146
            },
            {
              "over": 19,
              "runs": 21,
              "wickets": 1,
              "cumulative": 167
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 51,
              "wickets": 2
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 59,
              "wickets": 0
            },
            {
              "name": "Death",
              "overs": "16–19",
              "runs": 57,
              "wickets": 2
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 27,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 42,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 32,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 37,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 30,
              "pct": 18
            }
          ]
        },
        {
          "teamCode": "SIN",
          "teamName": "Singapore",
          "label": "SIN 1st Innings",
          "runs": 165,
          "wickets": 5,
          "overs": "20.0",
          "ballsFaced": 120,
          "runRate": 8.25,
          "extras": {
            "total": 6,
            "b": 1,
            "lb": 2,
            "w": 3,
            "nb": 0,
            "p": 0
          },
          "batters": [
            {
              "id": "1566849-b-0-0",
              "name": "A Kappala",
              "role": "Batter",
              "dismissal": "run out (DC Smith)",
              "runs": 29,
              "balls": 23,
              "fours": 2,
              "sixes": 1,
              "sr": 126.1,
              "isOut": true,
              "fantasyPts": 33
            },
            {
              "id": "1566849-b-0-1",
              "name": "A Vuthandam",
              "role": "Batter",
              "dismissal": "b DC Smith",
              "runs": 4,
              "balls": 4,
              "fours": 1,
              "sixes": 0,
              "sr": 100.0,
              "isOut": true,
              "fantasyPts": 5
            },
            {
              "id": "1566849-b-0-2",
              "name": "RR Naik",
              "role": "Batter",
              "dismissal": "c N Tanner b Huzaifa Mohammed",
              "runs": 52,
              "balls": 41,
              "fours": 3,
              "sixes": 2,
              "sr": 126.8,
              "isOut": true,
              "fantasyPts": 67
            },
            {
              "id": "1566849-b-0-3",
              "name": "Manpreet Singh",
              "role": "Batter",
              "dismissal": "c A Donovan b Huzaifa Mohammed",
              "runs": 21,
              "balls": 20,
              "fours": 1,
              "sixes": 0,
              "sr": 105.0,
              "isOut": true,
              "fantasyPts": 22
            },
            {
              "id": "1566849-b-0-4",
              "name": "IP Swaney",
              "role": "Batter",
              "dismissal": "c G Chohan b JEA Doctora",
              "runs": 12,
              "balls": 9,
              "fours": 2,
              "sixes": 0,
              "sr": 133.3,
              "isOut": true,
              "fantasyPts": 14
            },
            {
              "id": "1566849-b-0-5",
              "name": "G Gune *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 19,
              "balls": 12,
              "fours": 1,
              "sixes": 1,
              "sr": 158.3,
              "isOut": false,
              "fantasyPts": 22
            },
            {
              "id": "1566849-b-0-6",
              "name": "R Sharma *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 22,
              "balls": 11,
              "fours": 2,
              "sixes": 1,
              "sr": 200.0,
              "isOut": false,
              "fantasyPts": 26
            }
          ],
          "didNotBat": [
            "K Sathish",
            "A Chaudhary",
            "K Venkatraman",
            "V Gupta"
          ],
          "bowlers": [
            {
              "id": "1566849-bw-0-0",
              "name": "DC Smith",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 39,
              "wickets": 1,
              "econ": 9.75,
              "dots": 4,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 25
            },
            {
              "id": "1566849-bw-0-1",
              "name": "J Tuffin",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 36,
              "wickets": 0,
              "econ": 9.0,
              "dots": 8,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 4
            },
            {
              "id": "1566849-bw-0-2",
              "name": "N Tanner",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 16,
              "wickets": 0,
              "econ": 8.0,
              "dots": 5,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1566849-bw-0-3",
              "name": "ASF Sirah",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 34,
              "wickets": 0,
              "econ": 8.5,
              "dots": 3,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1566849-bw-0-4",
              "name": "Huzaifa Mohammed",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 24,
              "wickets": 2,
              "econ": 6.0,
              "dots": 6,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 50
            },
            {
              "id": "1566849-bw-0-5",
              "name": "JEA Doctora",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 13,
              "wickets": 1,
              "econ": 6.5,
              "dots": 3,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 25
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "5/1",
              "batter": "A Vuthandam",
              "over": "0.5"
            },
            {
              "wicket": 2,
              "score": "68/2",
              "batter": "A Kappala",
              "over": "8.5"
            },
            {
              "wicket": 3,
              "score": "100/3",
              "batter": "RR Naik",
              "over": "13.4"
            },
            {
              "wicket": 4,
              "score": "122/4",
              "batter": "Manpreet Singh",
              "over": "15.6"
            },
            {
              "wicket": 5,
              "score": "122/5",
              "batter": "IP Swaney",
              "over": "16.1"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "A Kappala • A Vuthandam",
              "runs": 5,
              "balls": 5
            },
            {
              "wickets": "2",
              "batters": "A Kappala • RR Naik",
              "runs": 63,
              "balls": 48
            },
            {
              "wickets": "3",
              "batters": "Manpreet Singh • RR Naik",
              "runs": 32,
              "balls": 29
            },
            {
              "wickets": "4",
              "batters": "IP Swaney • Manpreet Singh",
              "runs": 22,
              "balls": 14
            },
            {
              "wickets": "5",
              "batters": "G Gune • IP Swaney",
              "runs": 0,
              "balls": 1
            },
            {
              "wickets": "6*",
              "batters": "G Gune • R Sharma",
              "runs": 43,
              "balls": 23
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 6,
              "wickets": 1,
              "cumulative": 6
            },
            {
              "over": 2,
              "runs": 3,
              "wickets": 0,
              "cumulative": 9
            },
            {
              "over": 3,
              "runs": 11,
              "wickets": 0,
              "cumulative": 20
            },
            {
              "over": 4,
              "runs": 7,
              "wickets": 0,
              "cumulative": 27
            },
            {
              "over": 5,
              "runs": 10,
              "wickets": 0,
              "cumulative": 37
            },
            {
              "over": 6,
              "runs": 8,
              "wickets": 0,
              "cumulative": 45
            },
            {
              "over": 7,
              "runs": 10,
              "wickets": 0,
              "cumulative": 55
            },
            {
              "over": 8,
              "runs": 8,
              "wickets": 0,
              "cumulative": 63
            },
            {
              "over": 9,
              "runs": 6,
              "wickets": 1,
              "cumulative": 69
            },
            {
              "over": 10,
              "runs": 6,
              "wickets": 0,
              "cumulative": 75
            },
            {
              "over": 11,
              "runs": 12,
              "wickets": 0,
              "cumulative": 87
            },
            {
              "over": 12,
              "runs": 5,
              "wickets": 0,
              "cumulative": 92
            },
            {
              "over": 13,
              "runs": 6,
              "wickets": 0,
              "cumulative": 98
            },
            {
              "over": 14,
              "runs": 3,
              "wickets": 1,
              "cumulative": 101
            },
            {
              "over": 15,
              "runs": 10,
              "wickets": 0,
              "cumulative": 111
            },
            {
              "over": 16,
              "runs": 11,
              "wickets": 1,
              "cumulative": 122
            },
            {
              "over": 17,
              "runs": 4,
              "wickets": 1,
              "cumulative": 126
            },
            {
              "over": 18,
              "runs": 14,
              "wickets": 0,
              "cumulative": 140
            },
            {
              "over": 19,
              "runs": 12,
              "wickets": 0,
              "cumulative": 152
            },
            {
              "over": 20,
              "runs": 13,
              "wickets": 0,
              "cumulative": 165
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 45,
              "wickets": 1
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 66,
              "wickets": 2
            },
            {
              "name": "Death",
              "overs": "16–20",
              "runs": 54,
              "wickets": 2
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 26,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 41,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 31,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 36,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 30,
              "pct": 18
            }
          ]
        }
      ],
      "mvp": {
        "name": "N Tanner",
        "team": "PHI",
        "summary": "91* (54) • SR 168.5",
        "points": 98
      }
    },
    "commentary": [
      {
        "id": "1566849-i1-o19-d6",
        "stamp": "18.6",
        "overNumber": 19,
        "badge": "6",
        "tone": "emerald",
        "title": "K Venkatraman to N Tanner — SIX!",
        "text": "N Tanner finds the boundary off K Venkatraman! PHI now 167/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1566849-i1-w4",
        "stamp": "18.4",
        "overNumber": 19,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! JEA Doctora — b K Venkatraman",
        "text": "K Venkatraman breaks through! PHI 160/4 (18.4 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1566849-i1-o19-d1",
        "stamp": "18.2",
        "overNumber": 19,
        "badge": "6",
        "tone": "emerald",
        "title": "K Venkatraman to N Tanner — SIX!",
        "text": "N Tanner finds the boundary off K Venkatraman! PHI now 158/3.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1566849-i1-o19-d0",
        "stamp": "18.1",
        "overNumber": 19,
        "badge": "6",
        "tone": "emerald",
        "title": "K Venkatraman to N Tanner — SIX!",
        "text": "N Tanner finds the boundary off K Venkatraman! PHI now 152/3.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1566849-i1-o18-d1",
        "stamp": "17.2",
        "overNumber": 18,
        "badge": "6",
        "tone": "emerald",
        "title": "A Vuthandam to N Tanner — SIX!",
        "text": "N Tanner finds the boundary off A Vuthandam! PHI now 141/3.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1566849-i1-o17-d6",
        "stamp": "16.5",
        "overNumber": 17,
        "badge": "6",
        "tone": "emerald",
        "title": "A Chaudhary to N Tanner — SIX!",
        "text": "N Tanner finds the boundary off A Chaudhary! PHI now 132/3.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1566849-i1-o17-d2",
        "stamp": "16.2",
        "overNumber": 17,
        "badge": "6",
        "tone": "emerald",
        "title": "A Chaudhary to JEA Doctora — SIX!",
        "text": "JEA Doctora finds the boundary off A Chaudhary! PHI now 120/3.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1566849-i1-w3",
        "stamp": "15.2",
        "overNumber": 16,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! J Tuffin — run out (Manpreet Singh)",
        "text": "K Venkatraman breaks through! PHI 110/3 (15.2 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1566849-i1-o15-d3",
        "stamp": "14.4",
        "overNumber": 15,
        "badge": "4",
        "tone": "cyan",
        "title": "A Vuthandam to N Tanner — FOUR!",
        "text": "N Tanner finds the boundary off A Vuthandam! PHI now 109/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1566849-i1-o13-d1",
        "stamp": "12.2",
        "overNumber": 13,
        "badge": "4",
        "tone": "cyan",
        "title": "A Vuthandam to N Tanner — FOUR!",
        "text": "N Tanner finds the boundary off A Vuthandam! PHI now 95/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1566849-i1-o12-d5",
        "stamp": "11.6",
        "overNumber": 12,
        "badge": "6",
        "tone": "emerald",
        "title": "Manpreet Singh to N Tanner — SIX!",
        "text": "N Tanner finds the boundary off Manpreet Singh! PHI now 90/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1566849-i1-o11-d5",
        "stamp": "10.6",
        "overNumber": 11,
        "badge": "4",
        "tone": "cyan",
        "title": "V Gupta to J Tuffin — FOUR!",
        "text": "J Tuffin finds the boundary off V Gupta! PHI now 82/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1566849-i1-o7-d4",
        "stamp": "6.5",
        "overNumber": 7,
        "badge": "4",
        "tone": "cyan",
        "title": "IP Swaney to N Tanner — FOUR!",
        "text": "N Tanner finds the boundary off IP Swaney! PHI now 61/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1566849-i1-o7-d3",
        "stamp": "6.4",
        "overNumber": 7,
        "badge": "6",
        "tone": "emerald",
        "title": "IP Swaney to N Tanner — SIX!",
        "text": "N Tanner finds the boundary off IP Swaney! PHI now 57/2.",
        "category": "boundary",
        "team": "B"
      }
    ],
    "gender": "men"
  },
  {
    "id": "cricsheet-1535465",
    "sport": "cricket",
    "leagueId": "ipl",
    "leagueName": "Indian Premier League",
    "leagueShort": "IPL",
    "isInternational": false,
    "source": "cricsheet",
    "status": "FT",
    "startTimeIso": "2026-05-31T14:00:00Z",
    "title": "RCB vs Gujarat Titans — Indian Premier League (Final)",
    "shortScoreA": "161/5",
    "subScoreA": "(18.0 ov)",
    "shortScoreB": "155/8",
    "subScoreB": "(20.0 ov)",
    "statusLine": "RCB won by 5 wickets • 2026-05-31 (Cricsheet Verified)",
    "bubbleTicker": "RCB 161/5 vs GT 155/8",
    "bubbleDetail": "RCB won by 5 wickets",
    "teamA": {
      "code": "RCB",
      "name": "Royal Challengers Bengaluru",
      "shortName": "RCB",
      "color": "#ef4444",
      "accent": "#06b6d4",
      "form": [
        "W",
        "W",
        "L",
        "W",
        "W"
      ]
    },
    "teamB": {
      "code": "GT",
      "name": "Gujarat Titans",
      "shortName": "Gujarat Titans",
      "color": "#0ea5e9",
      "accent": "#8b5cf6",
      "form": [
        "L",
        "W",
        "L",
        "W",
        "L"
      ]
    },
    "winProbA": 100,
    "winProbB": 0,
    "winProbTimeline": [
      {
        "label": "Start",
        "a": 50,
        "b": 50
      },
      {
        "label": "1 ov",
        "a": 41,
        "b": 59
      },
      {
        "label": "4 ov",
        "a": 79,
        "b": 21
      },
      {
        "label": "7 ov",
        "a": 86,
        "b": 14
      },
      {
        "label": "10 ov",
        "a": 92,
        "b": 8
      },
      {
        "label": "13 ov",
        "a": 92,
        "b": 8
      },
      {
        "label": "16 ov",
        "a": 84,
        "b": 16
      },
      {
        "label": "FT",
        "a": 100,
        "b": 0
      }
    ],
    "h2h": {
      "played": 0,
      "teamAWins": 1,
      "teamBWins": 0,
      "draws": 0,
      "recent": [
        "Cricsheet #1535465 (2026-05-31)"
      ]
    },
    "meta": {
      "venue": "Narendra Modi Stadium, Ahmedabad",
      "city": "Ahmedabad",
      "weather": "Played 2026-05-31",
      "temp": "Archive",
      "toss": "RCB won toss, chose to Field",
      "officials": "Umpires: KN Ananthapadmanabhan, Nitin Menon • TV: J Madanagopal",
      "broadcast": [
        "Cricsheet Official Data"
      ],
      "stage": "Final",
      "series": "Indian Premier League"
    },
    "news": [
      "Verified ball-by-ball archive imported from Cricsheet (#1535465).",
      "Player of the Match: V Kohli (75* (42) • SR 178.6).",
      "Result: RCB won by 5 wickets at Narendra Modi Stadium, Ahmedabad."
    ],
    "cricket": {
      "format": "T20",
      "totalOvers": 20,
      "target": 156,
      "equation": "RCB won by 5 wickets",
      "crr": 8.94,
      "currentOverBalls": [
        "3"
      ],
      "battingTeam": "A",
      "innings": [
        {
          "teamCode": "RCB",
          "teamName": "Royal Challengers Bengaluru",
          "label": "RCB 2nd Innings",
          "runs": 161,
          "wickets": 5,
          "overs": "18.0",
          "ballsFaced": 108,
          "runRate": 8.94,
          "extras": {
            "total": 2,
            "b": 0,
            "lb": 1,
            "w": 1,
            "nb": 0,
            "p": 0
          },
          "batters": [
            {
              "id": "1535465-b-1-0",
              "name": "VR Iyer",
              "role": "Batter",
              "dismissal": "c K Rabada b Mohammed Siraj",
              "runs": 32,
              "balls": 16,
              "fours": 4,
              "sixes": 2,
              "sr": 200.0,
              "isOut": true,
              "fantasyPts": 44
            },
            {
              "id": "1535465-b-1-1",
              "name": "V Kohli *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 75,
              "balls": 42,
              "fours": 9,
              "sixes": 3,
              "sr": 178.6,
              "isOut": false,
              "fantasyPts": 98
            },
            {
              "id": "1535465-b-1-2",
              "name": "D Padikkal",
              "role": "Batter",
              "dismissal": "c Arshad Khan b K Rabada",
              "runs": 1,
              "balls": 4,
              "fours": 0,
              "sixes": 0,
              "sr": 25.0,
              "isOut": true,
              "fantasyPts": 1
            },
            {
              "id": "1535465-b-1-3",
              "name": "RM Patidar",
              "role": "Batter",
              "dismissal": "c K Rabada b Rashid Khan",
              "runs": 15,
              "balls": 13,
              "fours": 1,
              "sixes": 1,
              "sr": 115.4,
              "isOut": true,
              "fantasyPts": 18
            },
            {
              "id": "1535465-b-1-4",
              "name": "KH Pandya",
              "role": "Batter",
              "dismissal": "lbw b Rashid Khan",
              "runs": 1,
              "balls": 2,
              "fours": 0,
              "sixes": 0,
              "sr": 50.0,
              "isOut": true,
              "fantasyPts": 1
            },
            {
              "id": "1535465-b-1-5",
              "name": "TH David",
              "role": "Batter",
              "dismissal": "c JC Buttler b Arshad Khan",
              "runs": 24,
              "balls": 17,
              "fours": 3,
              "sixes": 1,
              "sr": 141.2,
              "isOut": true,
              "fantasyPts": 29
            },
            {
              "id": "1535465-b-1-6",
              "name": "JM Sharma *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 11,
              "balls": 14,
              "fours": 1,
              "sixes": 0,
              "sr": 78.6,
              "isOut": false,
              "fantasyPts": 12
            }
          ],
          "didNotBat": [
            "JA Duffy",
            "R Shepherd",
            "B Kumar",
            "JR Hazlewood",
            "Rasikh Salam"
          ],
          "bowlers": [
            {
              "id": "1535465-bw-1-0",
              "name": "Mohammed Siraj",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 36,
              "wickets": 1,
              "econ": 9.0,
              "dots": 9,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1535465-bw-1-1",
              "name": "K Rabada",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 44,
              "wickets": 1,
              "econ": 14.67,
              "dots": 7,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 25
            },
            {
              "id": "1535465-bw-1-2",
              "name": "JO Holder",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 16,
              "wickets": 0,
              "econ": 8.0,
              "dots": 5,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1535465-bw-1-3",
              "name": "Rashid Khan",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 25,
              "wickets": 2,
              "econ": 6.25,
              "dots": 9,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 54
            },
            {
              "id": "1535465-bw-1-4",
              "name": "Arshad Khan",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 32,
              "wickets": 1,
              "econ": 8.0,
              "dots": 9,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1535465-bw-1-5",
              "name": "M Prasidh Krishna",
              "overs": "1.0",
              "ballsBowled": 6,
              "maidens": 0,
              "runs": 7,
              "wickets": 0,
              "econ": 7.0,
              "dots": 3,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "62/1",
              "batter": "VR Iyer",
              "over": "4.3"
            },
            {
              "wicket": 2,
              "score": "63/2",
              "batter": "D Padikkal",
              "over": "5.1"
            },
            {
              "wicket": 3,
              "score": "89/3",
              "batter": "RM Patidar",
              "over": "8.2"
            },
            {
              "wicket": 4,
              "score": "91/4",
              "batter": "KH Pandya",
              "over": "8.5"
            },
            {
              "wicket": 5,
              "score": "132/5",
              "batter": "TH David",
              "over": "13.6"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "V Kohli • VR Iyer",
              "runs": 62,
              "balls": 27
            },
            {
              "wickets": "2",
              "batters": "D Padikkal • V Kohli",
              "runs": 1,
              "balls": 4
            },
            {
              "wickets": "3",
              "batters": "RM Patidar • V Kohli",
              "runs": 26,
              "balls": 19
            },
            {
              "wickets": "4",
              "batters": "KH Pandya • V Kohli",
              "runs": 2,
              "balls": 3
            },
            {
              "wickets": "5",
              "batters": "TH David • V Kohli",
              "runs": 41,
              "balls": 31
            },
            {
              "wickets": "6*",
              "batters": "JM Sharma • V Kohli",
              "runs": 29,
              "balls": 24
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 5,
              "wickets": 0,
              "cumulative": 5
            },
            {
              "over": 2,
              "runs": 18,
              "wickets": 0,
              "cumulative": 23
            },
            {
              "over": 3,
              "runs": 13,
              "wickets": 0,
              "cumulative": 36
            },
            {
              "over": 4,
              "runs": 19,
              "wickets": 0,
              "cumulative": 55
            },
            {
              "over": 5,
              "runs": 8,
              "wickets": 1,
              "cumulative": 63
            },
            {
              "over": 6,
              "runs": 7,
              "wickets": 1,
              "cumulative": 70
            },
            {
              "over": 7,
              "runs": 11,
              "wickets": 0,
              "cumulative": 81
            },
            {
              "over": 8,
              "runs": 7,
              "wickets": 0,
              "cumulative": 88
            },
            {
              "over": 9,
              "runs": 3,
              "wickets": 2,
              "cumulative": 91
            },
            {
              "over": 10,
              "runs": 9,
              "wickets": 0,
              "cumulative": 100
            },
            {
              "over": 11,
              "runs": 9,
              "wickets": 0,
              "cumulative": 109
            },
            {
              "over": 12,
              "runs": 7,
              "wickets": 0,
              "cumulative": 116
            },
            {
              "over": 13,
              "runs": 10,
              "wickets": 0,
              "cumulative": 126
            },
            {
              "over": 14,
              "runs": 6,
              "wickets": 1,
              "cumulative": 132
            },
            {
              "over": 15,
              "runs": 7,
              "wickets": 0,
              "cumulative": 139
            },
            {
              "over": 16,
              "runs": 6,
              "wickets": 0,
              "cumulative": 145
            },
            {
              "over": 17,
              "runs": 3,
              "wickets": 0,
              "cumulative": 148
            },
            {
              "over": 18,
              "runs": 13,
              "wickets": 0,
              "cumulative": 161
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 70,
              "wickets": 2
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 69,
              "wickets": 3
            },
            {
              "name": "Death",
              "overs": "16–18",
              "runs": 22,
              "wickets": 0
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 26,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 40,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 31,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 35,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 29,
              "pct": 18
            }
          ]
        },
        {
          "teamCode": "GT",
          "teamName": "Gujarat Titans",
          "label": "GT 1st Innings",
          "runs": 155,
          "wickets": 8,
          "overs": "20.0",
          "ballsFaced": 120,
          "runRate": 7.75,
          "extras": {
            "total": 5,
            "b": 0,
            "lb": 1,
            "w": 4,
            "nb": 0,
            "p": 0
          },
          "batters": [
            {
              "id": "1535465-b-0-0",
              "name": "B Sai Sudharsan",
              "role": "Batter",
              "dismissal": "c JM Sharma b B Kumar",
              "runs": 12,
              "balls": 12,
              "fours": 2,
              "sixes": 0,
              "sr": 100.0,
              "isOut": true,
              "fantasyPts": 14
            },
            {
              "id": "1535465-b-0-1",
              "name": "Shubman Gill",
              "role": "Batter",
              "dismissal": "c RM Patidar b JR Hazlewood",
              "runs": 10,
              "balls": 8,
              "fours": 2,
              "sixes": 0,
              "sr": 125.0,
              "isOut": true,
              "fantasyPts": 12
            },
            {
              "id": "1535465-b-0-2",
              "name": "N Sindhu",
              "role": "Batter",
              "dismissal": "c D Padikkal b Rasikh Salam",
              "runs": 20,
              "balls": 18,
              "fours": 3,
              "sixes": 0,
              "sr": 111.1,
              "isOut": true,
              "fantasyPts": 23
            },
            {
              "id": "1535465-b-0-3",
              "name": "JC Buttler",
              "role": "Batter",
              "dismissal": "st JM Sharma b KH Pandya",
              "runs": 19,
              "balls": 23,
              "fours": 1,
              "sixes": 0,
              "sr": 82.6,
              "isOut": true,
              "fantasyPts": 20
            },
            {
              "id": "1535465-b-0-4",
              "name": "Washington Sundar *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 50,
              "balls": 37,
              "fours": 5,
              "sixes": 0,
              "sr": 135.1,
              "isOut": false,
              "fantasyPts": 63
            },
            {
              "id": "1535465-b-0-5",
              "name": "Arshad Khan",
              "role": "Batter",
              "dismissal": "c Rasikh Salam b JR Hazlewood",
              "runs": 15,
              "balls": 6,
              "fours": 0,
              "sixes": 2,
              "sr": 250.0,
              "isOut": true,
              "fantasyPts": 19
            },
            {
              "id": "1535465-b-0-6",
              "name": "R Tewatia",
              "role": "Batter",
              "dismissal": "c RM Patidar b Rasikh Salam",
              "runs": 7,
              "balls": 5,
              "fours": 1,
              "sixes": 0,
              "sr": 140.0,
              "isOut": true,
              "fantasyPts": 8
            },
            {
              "id": "1535465-b-0-7",
              "name": "JO Holder",
              "role": "Batter",
              "dismissal": "c JR Hazlewood b B Kumar",
              "runs": 7,
              "balls": 5,
              "fours": 1,
              "sixes": 0,
              "sr": 140.0,
              "isOut": true,
              "fantasyPts": 8
            },
            {
              "id": "1535465-b-0-8",
              "name": "Rashid Khan",
              "role": "Batter",
              "dismissal": "c R Shepherd b Rasikh Salam",
              "runs": 7,
              "balls": 3,
              "fours": 0,
              "sixes": 1,
              "sr": 233.3,
              "isOut": true,
              "fantasyPts": 9
            },
            {
              "id": "1535465-b-0-9",
              "name": "K Rabada *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 3,
              "balls": 3,
              "fours": 0,
              "sixes": 0,
              "sr": 100.0,
              "isOut": false,
              "fantasyPts": 3
            }
          ],
          "didNotBat": [
            "M Prasidh Krishna",
            "Mohammed Siraj"
          ],
          "bowlers": [
            {
              "id": "1535465-bw-0-0",
              "name": "JA Duffy",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 38,
              "wickets": 0,
              "econ": 9.5,
              "dots": 5,
              "wides": 3,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1535465-bw-0-1",
              "name": "B Kumar",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 29,
              "wickets": 2,
              "econ": 7.25,
              "dots": 11,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 54
            },
            {
              "id": "1535465-bw-0-2",
              "name": "JR Hazlewood",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 37,
              "wickets": 2,
              "econ": 9.25,
              "dots": 7,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 50
            },
            {
              "id": "1535465-bw-0-3",
              "name": "Rasikh Salam",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 27,
              "wickets": 3,
              "econ": 6.75,
              "dots": 8,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 79
            },
            {
              "id": "1535465-bw-0-4",
              "name": "KH Pandya",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 23,
              "wickets": 1,
              "econ": 5.75,
              "dots": 7,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 25
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "22/1",
              "batter": "Shubman Gill",
              "over": "2.2"
            },
            {
              "wicket": 2,
              "score": "26/2",
              "batter": "B Sai Sudharsan",
              "over": "3.4"
            },
            {
              "wicket": 3,
              "score": "55/3",
              "batter": "N Sindhu",
              "over": "7.6"
            },
            {
              "wicket": 4,
              "score": "73/4",
              "batter": "JC Buttler",
              "over": "12.1"
            },
            {
              "wicket": 5,
              "score": "99/5",
              "batter": "Arshad Khan",
              "over": "14.1"
            },
            {
              "wicket": 6,
              "score": "115/6",
              "batter": "R Tewatia",
              "over": "16.1"
            },
            {
              "wicket": 7,
              "score": "142/7",
              "batter": "JO Holder",
              "over": "18.3"
            },
            {
              "wicket": 8,
              "score": "151/8",
              "batter": "Rashid Khan",
              "over": "19.2"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "B Sai Sudharsan • Shubman Gill",
              "runs": 22,
              "balls": 14
            },
            {
              "wickets": "2",
              "batters": "B Sai Sudharsan • N Sindhu",
              "runs": 4,
              "balls": 8
            },
            {
              "wickets": "3",
              "batters": "JC Buttler • N Sindhu",
              "runs": 29,
              "balls": 26
            },
            {
              "wickets": "4",
              "batters": "JC Buttler • Washington Sundar",
              "runs": 18,
              "balls": 25
            },
            {
              "wickets": "5",
              "batters": "Arshad Khan • Washington Sundar",
              "runs": 26,
              "balls": 12
            },
            {
              "wickets": "6",
              "batters": "R Tewatia • Washington Sundar",
              "runs": 16,
              "balls": 12
            },
            {
              "wickets": "7",
              "batters": "JO Holder • Washington Sundar",
              "runs": 27,
              "balls": 14
            },
            {
              "wickets": "8",
              "batters": "Rashid Khan • Washington Sundar",
              "runs": 9,
              "balls": 5
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 13,
              "wickets": 0,
              "cumulative": 13
            },
            {
              "over": 2,
              "runs": 5,
              "wickets": 0,
              "cumulative": 18
            },
            {
              "over": 3,
              "runs": 6,
              "wickets": 1,
              "cumulative": 24
            },
            {
              "over": 4,
              "runs": 6,
              "wickets": 1,
              "cumulative": 30
            },
            {
              "over": 5,
              "runs": 9,
              "wickets": 0,
              "cumulative": 39
            },
            {
              "over": 6,
              "runs": 6,
              "wickets": 0,
              "cumulative": 45
            },
            {
              "over": 7,
              "runs": 5,
              "wickets": 0,
              "cumulative": 50
            },
            {
              "over": 8,
              "runs": 5,
              "wickets": 1,
              "cumulative": 55
            },
            {
              "over": 9,
              "runs": 4,
              "wickets": 0,
              "cumulative": 59
            },
            {
              "over": 10,
              "runs": 4,
              "wickets": 0,
              "cumulative": 63
            },
            {
              "over": 11,
              "runs": 4,
              "wickets": 0,
              "cumulative": 67
            },
            {
              "over": 12,
              "runs": 6,
              "wickets": 0,
              "cumulative": 73
            },
            {
              "over": 13,
              "runs": 10,
              "wickets": 1,
              "cumulative": 83
            },
            {
              "over": 14,
              "runs": 16,
              "wickets": 0,
              "cumulative": 99
            },
            {
              "over": 15,
              "runs": 6,
              "wickets": 1,
              "cumulative": 105
            },
            {
              "over": 16,
              "runs": 10,
              "wickets": 0,
              "cumulative": 115
            },
            {
              "over": 17,
              "runs": 6,
              "wickets": 1,
              "cumulative": 121
            },
            {
              "over": 18,
              "runs": 16,
              "wickets": 0,
              "cumulative": 137
            },
            {
              "over": 19,
              "runs": 8,
              "wickets": 1,
              "cumulative": 145
            },
            {
              "over": 20,
              "runs": 10,
              "wickets": 1,
              "cumulative": 155
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 45,
              "wickets": 2
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 60,
              "wickets": 3
            },
            {
              "name": "Death",
              "overs": "16–20",
              "runs": 50,
              "wickets": 3
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 25,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 39,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 29,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 34,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 28,
              "pct": 18
            }
          ]
        }
      ],
      "mvp": {
        "name": "V Kohli",
        "team": "RCB",
        "summary": "75* (42) • SR 178.6",
        "points": 98
      }
    },
    "commentary": [
      {
        "id": "1535465-i1-o18-d5",
        "stamp": "17.6",
        "overNumber": 18,
        "badge": "6",
        "tone": "emerald",
        "title": "Arshad Khan to V Kohli — SIX!",
        "text": "V Kohli finds the boundary off Arshad Khan! RCB now 161/5.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1535465-i1-o18-d4",
        "stamp": "17.5",
        "overNumber": 18,
        "badge": "4",
        "tone": "cyan",
        "title": "Arshad Khan to V Kohli — FOUR!",
        "text": "V Kohli finds the boundary off Arshad Khan! RCB now 155/5.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1535465-i1-o16-d1",
        "stamp": "15.2",
        "overNumber": 16,
        "badge": "4",
        "tone": "cyan",
        "title": "Arshad Khan to V Kohli — FOUR!",
        "text": "V Kohli finds the boundary off Arshad Khan! RCB now 143/5.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1535465-i1-o15-d2",
        "stamp": "14.3",
        "overNumber": 15,
        "badge": "4",
        "tone": "cyan",
        "title": "M Prasidh Krishna to JM Sharma — FOUR!",
        "text": "JM Sharma finds the boundary off M Prasidh Krishna! RCB now 137/5.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1535465-i1-w5",
        "stamp": "13.6",
        "overNumber": 14,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! TH David — c JC Buttler b Arshad Khan",
        "text": "Arshad Khan breaks through! RCB 132/5 (13.6 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1535465-i1-o14-d3",
        "stamp": "13.4",
        "overNumber": 14,
        "badge": "4",
        "tone": "cyan",
        "title": "Arshad Khan to TH David — FOUR!",
        "text": "TH David finds the boundary off Arshad Khan! RCB now 132/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1535465-i1-o13-d2",
        "stamp": "12.3",
        "overNumber": 13,
        "badge": "6",
        "tone": "emerald",
        "title": "Rashid Khan to TH David — SIX!",
        "text": "TH David finds the boundary off Rashid Khan! RCB now 123/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1535465-i1-o12-d1",
        "stamp": "11.2",
        "overNumber": 12,
        "badge": "4",
        "tone": "cyan",
        "title": "Arshad Khan to V Kohli — FOUR!",
        "text": "V Kohli finds the boundary off Arshad Khan! RCB now 113/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1535465-i1-o11-d5",
        "stamp": "10.6",
        "overNumber": 11,
        "badge": "4",
        "tone": "cyan",
        "title": "Rashid Khan to TH David — FOUR!",
        "text": "TH David finds the boundary off Rashid Khan! RCB now 109/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1535465-i1-o10-d4",
        "stamp": "9.5",
        "overNumber": 10,
        "badge": "4",
        "tone": "cyan",
        "title": "JO Holder to TH David — FOUR!",
        "text": "TH David finds the boundary off JO Holder! RCB now 100/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1535465-i1-o10-d0",
        "stamp": "9.1",
        "overNumber": 10,
        "badge": "4",
        "tone": "cyan",
        "title": "JO Holder to V Kohli — FOUR!",
        "text": "V Kohli finds the boundary off JO Holder! RCB now 95/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1535465-i1-w4",
        "stamp": "8.5",
        "overNumber": 9,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! KH Pandya — lbw b Rashid Khan",
        "text": "Rashid Khan breaks through! RCB 91/4 (8.5 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1535465-i1-w3",
        "stamp": "8.2",
        "overNumber": 9,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! RM Patidar — c K Rabada b Rashid Khan",
        "text": "Rashid Khan breaks through! RCB 89/3 (8.2 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1535465-i1-o8-d5",
        "stamp": "7.6",
        "overNumber": 8,
        "badge": "4",
        "tone": "cyan",
        "title": "JO Holder to RM Patidar — FOUR!",
        "text": "RM Patidar finds the boundary off JO Holder! RCB now 88/2.",
        "category": "boundary",
        "team": "B"
      }
    ],
    "gender": "men"
  },
  {
    "id": "cricsheet-1535464",
    "sport": "cricket",
    "leagueId": "ipl",
    "leagueName": "Indian Premier League",
    "leagueShort": "IPL",
    "isInternational": false,
    "source": "cricsheet",
    "status": "FT",
    "startTimeIso": "2026-05-29T14:00:00Z",
    "title": "Gujarat Titans vs RR — Indian Premier League (Qualifier 2)",
    "shortScoreA": "219/3",
    "subScoreA": "(18.4 ov)",
    "shortScoreB": "214/6",
    "subScoreB": "(20.0 ov)",
    "statusLine": "Gujarat Titans won by 7 wickets • 2026-05-29 (Cricsheet Verified)",
    "bubbleTicker": "GT 219/3 vs RR 214/6",
    "bubbleDetail": "Gujarat Titans won by 7 wickets",
    "teamA": {
      "code": "GT",
      "name": "Gujarat Titans",
      "shortName": "Gujarat Titans",
      "color": "#0ea5e9",
      "accent": "#06b6d4",
      "form": [
        "W",
        "W",
        "L",
        "W",
        "W"
      ]
    },
    "teamB": {
      "code": "RR",
      "name": "Rajasthan Royals",
      "shortName": "RR",
      "color": "#ec4899",
      "accent": "#8b5cf6",
      "form": [
        "L",
        "W",
        "L",
        "W",
        "L"
      ]
    },
    "winProbA": 100,
    "winProbB": 0,
    "winProbTimeline": [
      {
        "label": "Start",
        "a": 50,
        "b": 50
      },
      {
        "label": "1 ov",
        "a": 68,
        "b": 32
      },
      {
        "label": "4 ov",
        "a": 58,
        "b": 42
      },
      {
        "label": "7 ov",
        "a": 53,
        "b": 47
      },
      {
        "label": "10 ov",
        "a": 78,
        "b": 22
      },
      {
        "label": "13 ov",
        "a": 92,
        "b": 8
      },
      {
        "label": "16 ov",
        "a": 90,
        "b": 10
      },
      {
        "label": "19 ov",
        "a": 87,
        "b": 13
      },
      {
        "label": "FT",
        "a": 100,
        "b": 0
      }
    ],
    "h2h": {
      "played": 0,
      "teamAWins": 1,
      "teamBWins": 0,
      "draws": 0,
      "recent": [
        "Cricsheet #1535464 (2026-05-29)"
      ]
    },
    "meta": {
      "venue": "Maharaja Yadavindra Singh International Cricket Stadium, New Chandigarh",
      "city": "New Chandigarh",
      "weather": "Played 2026-05-29",
      "temp": "Archive",
      "toss": "RR won toss, chose to Bat",
      "officials": "Umpires: R Pandit, SJ Nogajski • TV: AT Holdstock",
      "broadcast": [
        "Cricsheet Official Data"
      ],
      "stage": "Qualifier 2",
      "series": "Indian Premier League"
    },
    "news": [
      "Verified ball-by-ball archive imported from Cricsheet (#1535464).",
      "Player of the Match: Shubman Gill (104 (53) • SR 196.2).",
      "Result: Gujarat Titans won by 7 wickets at Maharaja Yadavindra Singh International Cricket Stadium, New Chandigarh."
    ],
    "cricket": {
      "format": "T20",
      "totalOvers": 20,
      "target": 215,
      "equation": "Gujarat Titans won by 7 wickets",
      "crr": 11.73,
      "currentOverBalls": [
        "3"
      ],
      "battingTeam": "A",
      "innings": [
        {
          "teamCode": "GT",
          "teamName": "Gujarat Titans",
          "label": "GT 2nd Innings",
          "runs": 219,
          "wickets": 3,
          "overs": "18.4",
          "ballsFaced": 112,
          "runRate": 11.73,
          "extras": {
            "total": 15,
            "b": 4,
            "lb": 0,
            "w": 11,
            "nb": 0,
            "p": 0
          },
          "batters": [
            {
              "id": "1535464-b-1-0",
              "name": "B Sai Sudharsan",
              "role": "Batter",
              "dismissal": "hit wkt b Brijesh Sharma",
              "runs": 58,
              "balls": 32,
              "fours": 8,
              "sixes": 1,
              "sr": 181.2,
              "isOut": true,
              "fantasyPts": 76
            },
            {
              "id": "1535464-b-1-1",
              "name": "Shubman Gill",
              "role": "Batter",
              "dismissal": "lbw b JC Archer",
              "runs": 104,
              "balls": 53,
              "fours": 15,
              "sixes": 3,
              "sr": 196.2,
              "isOut": true,
              "fantasyPts": 133
            },
            {
              "id": "1535464-b-1-2",
              "name": "JC Buttler *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 9,
              "balls": 9,
              "fours": 0,
              "sixes": 0,
              "sr": 100.0,
              "isOut": false,
              "fantasyPts": 9
            },
            {
              "id": "1535464-b-1-3",
              "name": "Washington Sundar",
              "role": "Batter",
              "dismissal": "c D Ferreira b N Burger",
              "runs": 16,
              "balls": 9,
              "fours": 2,
              "sixes": 1,
              "sr": 177.8,
              "isOut": true,
              "fantasyPts": 20
            },
            {
              "id": "1535464-b-1-4",
              "name": "R Tewatia *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 17,
              "balls": 9,
              "fours": 2,
              "sixes": 1,
              "sr": 188.9,
              "isOut": false,
              "fantasyPts": 21
            }
          ],
          "didNotBat": [
            "Mohammed Siraj",
            "JO Holder",
            "N Sindhu",
            "Rashid Khan",
            "R Sai Kishore",
            "K Rabada",
            "M Prasidh Krishna"
          ],
          "bowlers": [
            {
              "id": "1535464-bw-1-0",
              "name": "JC Archer",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 45,
              "wickets": 1,
              "econ": 11.25,
              "dots": 6,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 25
            },
            {
              "id": "1535464-bw-1-1",
              "name": "N Burger",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 35,
              "wickets": 1,
              "econ": 8.75,
              "dots": 6,
              "wides": 7,
              "noBalls": 0,
              "fantasyPts": 25
            },
            {
              "id": "1535464-bw-1-2",
              "name": "Brijesh Sharma",
              "overs": "3.4",
              "ballsBowled": 22,
              "maidens": 0,
              "runs": 44,
              "wickets": 1,
              "econ": 12.0,
              "dots": 6,
              "wides": 3,
              "noBalls": 0,
              "fantasyPts": 25
            },
            {
              "id": "1535464-bw-1-3",
              "name": "TU Deshpande",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 34,
              "wickets": 0,
              "econ": 11.33,
              "dots": 4,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1535464-bw-1-4",
              "name": "Yash Raj Punja",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 29,
              "wickets": 0,
              "econ": 14.5,
              "dots": 2,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1535464-bw-1-5",
              "name": "RA Jadeja",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 28,
              "wickets": 0,
              "econ": 14.0,
              "dots": 0,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "167/1",
              "batter": "B Sai Sudharsan",
              "over": "12.5"
            },
            {
              "wicket": 2,
              "score": "182/2",
              "batter": "Shubman Gill",
              "over": "14.6"
            },
            {
              "wicket": 3,
              "score": "201/3",
              "batter": "Washington Sundar",
              "over": "17.1"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "B Sai Sudharsan • Shubman Gill",
              "runs": 167,
              "balls": 77
            },
            {
              "wickets": "2",
              "batters": "JC Buttler • Shubman Gill",
              "runs": 15,
              "balls": 13
            },
            {
              "wickets": "3",
              "batters": "JC Buttler • Washington Sundar",
              "runs": 19,
              "balls": 13
            },
            {
              "wickets": "4*",
              "batters": "JC Buttler • R Tewatia",
              "runs": 18,
              "balls": 9
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 19,
              "wickets": 0,
              "cumulative": 19
            },
            {
              "over": 2,
              "runs": 12,
              "wickets": 0,
              "cumulative": 31
            },
            {
              "over": 3,
              "runs": 10,
              "wickets": 0,
              "cumulative": 41
            },
            {
              "over": 4,
              "runs": 11,
              "wickets": 0,
              "cumulative": 52
            },
            {
              "over": 5,
              "runs": 7,
              "wickets": 0,
              "cumulative": 59
            },
            {
              "over": 6,
              "runs": 10,
              "wickets": 0,
              "cumulative": 69
            },
            {
              "over": 7,
              "runs": 10,
              "wickets": 0,
              "cumulative": 79
            },
            {
              "over": 8,
              "runs": 12,
              "wickets": 0,
              "cumulative": 91
            },
            {
              "over": 9,
              "runs": 17,
              "wickets": 0,
              "cumulative": 108
            },
            {
              "over": 10,
              "runs": 19,
              "wickets": 0,
              "cumulative": 127
            },
            {
              "over": 11,
              "runs": 17,
              "wickets": 0,
              "cumulative": 144
            },
            {
              "over": 12,
              "runs": 12,
              "wickets": 0,
              "cumulative": 156
            },
            {
              "over": 13,
              "runs": 13,
              "wickets": 1,
              "cumulative": 169
            },
            {
              "over": 14,
              "runs": 9,
              "wickets": 0,
              "cumulative": 178
            },
            {
              "over": 15,
              "runs": 4,
              "wickets": 1,
              "cumulative": 182
            },
            {
              "over": 16,
              "runs": 7,
              "wickets": 0,
              "cumulative": 189
            },
            {
              "over": 17,
              "runs": 12,
              "wickets": 0,
              "cumulative": 201
            },
            {
              "over": 18,
              "runs": 4,
              "wickets": 1,
              "cumulative": 205
            },
            {
              "over": 19,
              "runs": 14,
              "wickets": 0,
              "cumulative": 219
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 69,
              "wickets": 0
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 113,
              "wickets": 2
            },
            {
              "name": "Death",
              "overs": "16–19",
              "runs": 37,
              "wickets": 1
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 35,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 55,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 42,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 48,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 39,
              "pct": 18
            }
          ]
        },
        {
          "teamCode": "RR",
          "teamName": "Rajasthan Royals",
          "label": "RR 1st Innings",
          "runs": 214,
          "wickets": 6,
          "overs": "20.0",
          "ballsFaced": 120,
          "runRate": 10.7,
          "extras": {
            "total": 6,
            "b": 0,
            "lb": 0,
            "w": 6,
            "nb": 0,
            "p": 0
          },
          "batters": [
            {
              "id": "1535464-b-0-0",
              "name": "YBK Jaiswal",
              "role": "Batter",
              "dismissal": "c M Prasidh Krishna b Mohammed Siraj",
              "runs": 1,
              "balls": 2,
              "fours": 0,
              "sixes": 0,
              "sr": 50.0,
              "isOut": true,
              "fantasyPts": 1
            },
            {
              "id": "1535464-b-0-1",
              "name": "V Suryavanshi",
              "role": "Batter",
              "dismissal": "c M Prasidh Krishna b K Rabada",
              "runs": 96,
              "balls": 47,
              "fours": 8,
              "sixes": 7,
              "sr": 204.3,
              "isOut": true,
              "fantasyPts": 126
            },
            {
              "id": "1535464-b-0-2",
              "name": "Dhruv Jurel",
              "role": "Batter",
              "dismissal": "c Shubman Gill b K Rabada",
              "runs": 7,
              "balls": 6,
              "fours": 1,
              "sixes": 0,
              "sr": 116.7,
              "isOut": true,
              "fantasyPts": 8
            },
            {
              "id": "1535464-b-0-3",
              "name": "RA Jadeja *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 45,
              "balls": 35,
              "fours": 5,
              "sixes": 1,
              "sr": 128.6,
              "isOut": false,
              "fantasyPts": 56
            },
            {
              "id": "1535464-b-0-4",
              "name": "R Parag",
              "role": "Batter",
              "dismissal": "c K Rabada b JO Holder",
              "runs": 11,
              "balls": 6,
              "fours": 1,
              "sixes": 1,
              "sr": 183.3,
              "isOut": true,
              "fantasyPts": 14
            },
            {
              "id": "1535464-b-0-5",
              "name": "MD Shanaka",
              "role": "Batter",
              "dismissal": "c JC Buttler b JO Holder",
              "runs": 3,
              "balls": 9,
              "fours": 0,
              "sixes": 0,
              "sr": 33.3,
              "isOut": true,
              "fantasyPts": 3
            },
            {
              "id": "1535464-b-0-6",
              "name": "JC Archer",
              "role": "Batter",
              "dismissal": "c JC Buttler b M Prasidh Krishna",
              "runs": 7,
              "balls": 4,
              "fours": 0,
              "sixes": 1,
              "sr": 175.0,
              "isOut": true,
              "fantasyPts": 9
            },
            {
              "id": "1535464-b-0-7",
              "name": "D Ferreira *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 38,
              "balls": 11,
              "fours": 2,
              "sixes": 4,
              "sr": 345.5,
              "isOut": false,
              "fantasyPts": 52
            }
          ],
          "didNotBat": [
            "TU Deshpande",
            "N Burger",
            "Brijesh Sharma",
            "Yash Raj Punja"
          ],
          "bowlers": [
            {
              "id": "1535464-bw-0-0",
              "name": "Mohammed Siraj",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 42,
              "wickets": 1,
              "econ": 10.5,
              "dots": 10,
              "wides": 5,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1535464-bw-0-1",
              "name": "K Rabada",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 35,
              "wickets": 2,
              "econ": 8.75,
              "dots": 10,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 54
            },
            {
              "id": "1535464-bw-0-2",
              "name": "M Prasidh Krishna",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 42,
              "wickets": 1,
              "econ": 10.5,
              "dots": 8,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1535464-bw-0-3",
              "name": "Washington Sundar",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 23,
              "wickets": 0,
              "econ": 11.5,
              "dots": 0,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1535464-bw-0-4",
              "name": "JO Holder",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 27,
              "wickets": 2,
              "econ": 6.75,
              "dots": 14,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 54
            },
            {
              "id": "1535464-bw-0-5",
              "name": "Rashid Khan",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 45,
              "wickets": 0,
              "econ": 22.5,
              "dots": 1,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "2/1",
              "batter": "YBK Jaiswal",
              "over": "0.4"
            },
            {
              "wicket": 2,
              "score": "9/2",
              "batter": "Dhruv Jurel",
              "over": "1.5"
            },
            {
              "wicket": 3,
              "score": "101/3",
              "batter": "R Parag",
              "over": "9.3"
            },
            {
              "wicket": 4,
              "score": "109/4",
              "batter": "MD Shanaka",
              "over": "11.3"
            },
            {
              "wicket": 5,
              "score": "118/5",
              "batter": "JC Archer",
              "over": "12.4"
            },
            {
              "wicket": 6,
              "score": "172/6",
              "batter": "V Suryavanshi",
              "over": "17.2"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "V Suryavanshi • YBK Jaiswal",
              "runs": 2,
              "balls": 4
            },
            {
              "wickets": "2",
              "batters": "Dhruv Jurel • V Suryavanshi",
              "runs": 7,
              "balls": 7
            },
            {
              "wickets": "3",
              "batters": "R Parag • RA Jadeja",
              "runs": 92,
              "balls": 46
            },
            {
              "wickets": "4",
              "batters": "MD Shanaka • V Suryavanshi",
              "runs": 8,
              "balls": 12
            },
            {
              "wickets": "5",
              "batters": "JC Archer • V Suryavanshi",
              "runs": 9,
              "balls": 7
            },
            {
              "wickets": "6",
              "batters": "RA Jadeja • V Suryavanshi",
              "runs": 54,
              "balls": 28
            },
            {
              "wickets": "7*",
              "batters": "D Ferreira • RA Jadeja",
              "runs": 42,
              "balls": 16
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 3,
              "wickets": 1,
              "cumulative": 3
            },
            {
              "over": 2,
              "runs": 10,
              "wickets": 1,
              "cumulative": 13
            },
            {
              "over": 3,
              "runs": 21,
              "wickets": 0,
              "cumulative": 34
            },
            {
              "over": 4,
              "runs": 11,
              "wickets": 0,
              "cumulative": 45
            },
            {
              "over": 5,
              "runs": 9,
              "wickets": 0,
              "cumulative": 54
            },
            {
              "over": 6,
              "runs": 16,
              "wickets": 0,
              "cumulative": 70
            },
            {
              "over": 7,
              "runs": 6,
              "wickets": 0,
              "cumulative": 76
            },
            {
              "over": 8,
              "runs": 6,
              "wickets": 0,
              "cumulative": 82
            },
            {
              "over": 9,
              "runs": 18,
              "wickets": 0,
              "cumulative": 100
            },
            {
              "over": 10,
              "runs": 3,
              "wickets": 1,
              "cumulative": 103
            },
            {
              "over": 11,
              "runs": 6,
              "wickets": 0,
              "cumulative": 109
            },
            {
              "over": 12,
              "runs": 2,
              "wickets": 1,
              "cumulative": 111
            },
            {
              "over": 13,
              "runs": 9,
              "wickets": 1,
              "cumulative": 120
            },
            {
              "over": 14,
              "runs": 9,
              "wickets": 0,
              "cumulative": 129
            },
            {
              "over": 15,
              "runs": 9,
              "wickets": 0,
              "cumulative": 138
            },
            {
              "over": 16,
              "runs": 16,
              "wickets": 0,
              "cumulative": 154
            },
            {
              "over": 17,
              "runs": 17,
              "wickets": 0,
              "cumulative": 171
            },
            {
              "over": 18,
              "runs": 5,
              "wickets": 1,
              "cumulative": 176
            },
            {
              "over": 19,
              "runs": 11,
              "wickets": 0,
              "cumulative": 187
            },
            {
              "over": 20,
              "runs": 27,
              "wickets": 0,
              "cumulative": 214
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 70,
              "wickets": 2
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 68,
              "wickets": 3
            },
            {
              "name": "Death",
              "overs": "16–20",
              "runs": 76,
              "wickets": 1
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 34,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 54,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 41,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 47,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 39,
              "pct": 18
            }
          ]
        }
      ],
      "mvp": {
        "name": "Shubman Gill",
        "team": "GT",
        "summary": "104 (53) • SR 196.2",
        "points": 98
      }
    },
    "commentary": [
      {
        "id": "1535464-i1-o19-d3",
        "stamp": "18.4",
        "overNumber": 19,
        "badge": "6",
        "tone": "emerald",
        "title": "Brijesh Sharma to R Tewatia — SIX!",
        "text": "R Tewatia finds the boundary off Brijesh Sharma! GT now 219/3.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1535464-i1-o19-d1",
        "stamp": "18.2",
        "overNumber": 19,
        "badge": "4",
        "tone": "cyan",
        "title": "Brijesh Sharma to R Tewatia — FOUR!",
        "text": "R Tewatia finds the boundary off Brijesh Sharma! GT now 213/3.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1535464-i1-o19-d0",
        "stamp": "18.1",
        "overNumber": 19,
        "badge": "4",
        "tone": "cyan",
        "title": "Brijesh Sharma to R Tewatia — FOUR!",
        "text": "R Tewatia finds the boundary off Brijesh Sharma! GT now 209/3.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1535464-i1-w3",
        "stamp": "17.1",
        "overNumber": 18,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! Washington Sundar — c D Ferreira b N Burger",
        "text": "N Burger breaks through! GT 201/3 (17.1 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1535464-i1-o17-d3",
        "stamp": "16.4",
        "overNumber": 17,
        "badge": "6",
        "tone": "emerald",
        "title": "JC Archer to Washington Sundar — SIX!",
        "text": "Washington Sundar finds the boundary off JC Archer! GT now 200/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1535464-i1-o17-d2",
        "stamp": "16.3",
        "overNumber": 17,
        "badge": "4",
        "tone": "cyan",
        "title": "JC Archer to Washington Sundar — FOUR!",
        "text": "Washington Sundar finds the boundary off JC Archer! GT now 194/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1535464-i1-o16-d5",
        "stamp": "15.6",
        "overNumber": 16,
        "badge": "4",
        "tone": "cyan",
        "title": "TU Deshpande to Washington Sundar — FOUR!",
        "text": "Washington Sundar finds the boundary off TU Deshpande! GT now 189/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1535464-i1-w2",
        "stamp": "14.6",
        "overNumber": 15,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! Shubman Gill — lbw b JC Archer",
        "text": "JC Archer breaks through! GT 182/2 (14.6 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1535464-i1-o14-d2",
        "stamp": "13.3",
        "overNumber": 14,
        "badge": "4",
        "tone": "cyan",
        "title": "RA Jadeja to Shubman Gill — FOUR!",
        "text": "Shubman Gill finds the boundary off RA Jadeja! GT now 175/1.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1535464-i1-w1",
        "stamp": "12.5",
        "overNumber": 13,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! B Sai Sudharsan — hit wkt b Brijesh Sharma",
        "text": "Brijesh Sharma breaks through! GT 167/1 (12.5 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1535464-i1-o13-d2",
        "stamp": "12.3",
        "overNumber": 13,
        "badge": "4",
        "tone": "cyan",
        "title": "Brijesh Sharma to Shubman Gill — FOUR!",
        "text": "Shubman Gill finds the boundary off Brijesh Sharma! GT now 165/0.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1535464-i1-o13-d0",
        "stamp": "12.1",
        "overNumber": 13,
        "badge": "4",
        "tone": "cyan",
        "title": "Brijesh Sharma to B Sai Sudharsan — FOUR!",
        "text": "B Sai Sudharsan finds the boundary off Brijesh Sharma! GT now 160/0.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1535464-i1-o12-d6",
        "stamp": "11.6",
        "overNumber": 12,
        "badge": "4",
        "tone": "cyan",
        "title": "N Burger to Shubman Gill — FOUR!",
        "text": "Shubman Gill finds the boundary off N Burger! GT now 156/0.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1535464-i1-o12-d5",
        "stamp": "11.5",
        "overNumber": 12,
        "badge": "4",
        "tone": "cyan",
        "title": "N Burger to Shubman Gill — FOUR!",
        "text": "Shubman Gill finds the boundary off N Burger! GT now 152/0.",
        "category": "boundary",
        "team": "B"
      }
    ],
    "gender": "men"
  },
  {
    "id": "cricsheet-1545505",
    "sport": "cricket",
    "leagueId": "bbl",
    "leagueName": "Big Bash League",
    "leagueShort": "BBL",
    "isInternational": false,
    "source": "cricsheet",
    "status": "FT",
    "startTimeIso": "2026-12-21T14:00:00Z",
    "title": "Brisbane Heat vs Melbourne Stars — Big Bash League (Match 8)",
    "shortScoreA": "152/5",
    "subScoreA": "(18.1 ov)",
    "shortScoreB": "149/10",
    "subScoreB": "(19.5 ov)",
    "statusLine": "Brisbane Heat won by 5 wickets • 2026-12-21 (Cricsheet Verified)",
    "bubbleTicker": "BHE 152/5 vs MST 149/10",
    "bubbleDetail": "Brisbane Heat won by 5 wickets",
    "teamA": {
      "code": "BHE",
      "name": "Brisbane Heat",
      "shortName": "Brisbane Heat",
      "color": "#06b6d4",
      "accent": "#06b6d4",
      "form": [
        "W",
        "W",
        "L",
        "W",
        "W"
      ]
    },
    "teamB": {
      "code": "MST",
      "name": "Melbourne Stars",
      "shortName": "Melbourne Stars",
      "color": "#10b981",
      "accent": "#8b5cf6",
      "form": [
        "L",
        "W",
        "L",
        "W",
        "L"
      ]
    },
    "winProbA": 100,
    "winProbB": 0,
    "winProbTimeline": [
      {
        "label": "Start",
        "a": 50,
        "b": 50
      },
      {
        "label": "1 ov",
        "a": 59,
        "b": 41
      },
      {
        "label": "4 ov",
        "a": 65,
        "b": 35
      },
      {
        "label": "7 ov",
        "a": 63,
        "b": 37
      },
      {
        "label": "10 ov",
        "a": 59,
        "b": 41
      },
      {
        "label": "13 ov",
        "a": 56,
        "b": 44
      },
      {
        "label": "16 ov",
        "a": 52,
        "b": 48
      },
      {
        "label": "19 ov",
        "a": 58,
        "b": 42
      },
      {
        "label": "FT",
        "a": 100,
        "b": 0
      }
    ],
    "h2h": {
      "played": 0,
      "teamAWins": 1,
      "teamBWins": 0,
      "draws": 0,
      "recent": [
        "Cricsheet #1545505 (2026-12-21)"
      ]
    },
    "meta": {
      "venue": "Junction Oval, Melbourne",
      "city": "Melbourne",
      "weather": "Played 2026-12-21",
      "temp": "Archive",
      "toss": "BHE won toss, chose to Field",
      "officials": "Umpires: SE Dionysius, Troy Penman • TV: MW Graham-Smith",
      "broadcast": [
        "Cricsheet Official Data"
      ],
      "stage": "Match 8",
      "series": "Big Bash League"
    },
    "news": [
      "Verified ball-by-ball archive imported from Cricsheet (#1545505).",
      "Player of the Match: CA Vidler (4/35 (4.0 ov)).",
      "Result: Brisbane Heat won by 5 wickets at Junction Oval, Melbourne."
    ],
    "cricket": {
      "format": "T20",
      "totalOvers": 20,
      "target": 150,
      "equation": "Brisbane Heat won by 5 wickets",
      "crr": 8.37,
      "currentOverBalls": [
        "1"
      ],
      "battingTeam": "A",
      "innings": [
        {
          "teamCode": "BHE",
          "teamName": "Brisbane Heat",
          "label": "BHE 2nd Innings",
          "runs": 152,
          "wickets": 5,
          "overs": "18.1",
          "ballsFaced": 109,
          "runRate": 8.37,
          "extras": {
            "total": 1,
            "b": 0,
            "lb": 0,
            "w": 1,
            "nb": 0,
            "p": 0
          },
          "batters": [
            {
              "id": "1545505-b-1-0",
              "name": "HD Weibgen",
              "role": "Batter",
              "dismissal": "c C Overton b PM Siddle",
              "runs": 55,
              "balls": 26,
              "fours": 5,
              "sixes": 4,
              "sr": 211.5,
              "isOut": true,
              "fantasyPts": 76
            },
            {
              "id": "1545505-b-1-1",
              "name": "UT Khawaja",
              "role": "Batter",
              "dismissal": "b C Overton",
              "runs": 3,
              "balls": 4,
              "fours": 0,
              "sixes": 0,
              "sr": 75.0,
              "isOut": true,
              "fantasyPts": 3
            },
            {
              "id": "1545505-b-1-2",
              "name": "TB Robinson",
              "role": "Batter",
              "dismissal": "c HWR Cartwright b J Overton",
              "runs": 7,
              "balls": 7,
              "fours": 1,
              "sixes": 0,
              "sr": 100.0,
              "isOut": true,
              "fantasyPts": 8
            },
            {
              "id": "1545505-b-1-3",
              "name": "NA McSweeney *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 38,
              "balls": 37,
              "fours": 2,
              "sixes": 1,
              "sr": 102.7,
              "isOut": false,
              "fantasyPts": 46
            },
            {
              "id": "1545505-b-1-4",
              "name": "M Labuschagne",
              "role": "Batter",
              "dismissal": "c C Overton b PM Siddle",
              "runs": 0,
              "balls": 3,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            },
            {
              "id": "1545505-b-1-5",
              "name": "BJ Jacobs",
              "role": "Batter",
              "dismissal": "c M Spoors b C Overton",
              "runs": 18,
              "balls": 10,
              "fours": 1,
              "sixes": 2,
              "sr": 180.0,
              "isOut": true,
              "fantasyPts": 23
            },
            {
              "id": "1545505-b-1-6",
              "name": "M Bryant *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 30,
              "balls": 22,
              "fours": 4,
              "sixes": 1,
              "sr": 136.4,
              "isOut": false,
              "fantasyPts": 40
            }
          ],
          "didNotBat": [
            "Thomas Balkin",
            "GS Sandhu",
            "CA Vidler",
            "SH Johnson",
            "JJ Peirson"
          ],
          "bowlers": [
            {
              "id": "1545505-bw-1-0",
              "name": "T Murphy",
              "overs": "1.0",
              "ballsBowled": 6,
              "maidens": 0,
              "runs": 14,
              "wickets": 0,
              "econ": 14.0,
              "dots": 2,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1545505-bw-1-1",
              "name": "C Overton",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 32,
              "wickets": 2,
              "econ": 8.0,
              "dots": 11,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 54
            },
            {
              "id": "1545505-bw-1-2",
              "name": "PM Siddle",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 33,
              "wickets": 2,
              "econ": 8.25,
              "dots": 12,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 54
            },
            {
              "id": "1545505-bw-1-3",
              "name": "J Overton",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 20,
              "wickets": 1,
              "econ": 5.0,
              "dots": 12,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1545505-bw-1-4",
              "name": "M Spoors",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 31,
              "wickets": 0,
              "econ": 10.33,
              "dots": 3,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1545505-bw-1-5",
              "name": "PI Walter",
              "overs": "2.1",
              "ballsBowled": 13,
              "maidens": 0,
              "runs": 22,
              "wickets": 0,
              "econ": 10.15,
              "dots": 2,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "16/1",
              "batter": "UT Khawaja",
              "over": "1.3"
            },
            {
              "wicket": 2,
              "score": "49/2",
              "batter": "TB Robinson",
              "over": "4.2"
            },
            {
              "wicket": 3,
              "score": "80/3",
              "batter": "HD Weibgen",
              "over": "8.3"
            },
            {
              "wicket": 4,
              "score": "80/4",
              "batter": "M Labuschagne",
              "over": "8.6"
            },
            {
              "wicket": 5,
              "score": "110/5",
              "batter": "BJ Jacobs",
              "over": "12.3"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "HD Weibgen • UT Khawaja",
              "runs": 16,
              "balls": 9
            },
            {
              "wickets": "2",
              "batters": "HD Weibgen • TB Robinson",
              "runs": 33,
              "balls": 17
            },
            {
              "wickets": "3",
              "batters": "HD Weibgen • NA McSweeney",
              "runs": 31,
              "balls": 25
            },
            {
              "wickets": "4",
              "batters": "M Labuschagne • NA McSweeney",
              "runs": 0,
              "balls": 3
            },
            {
              "wickets": "5",
              "batters": "BJ Jacobs • NA McSweeney",
              "runs": 30,
              "balls": 21
            },
            {
              "wickets": "6*",
              "batters": "M Bryant • NA McSweeney",
              "runs": 42,
              "balls": 34
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 14,
              "wickets": 0,
              "cumulative": 14
            },
            {
              "over": 2,
              "runs": 11,
              "wickets": 1,
              "cumulative": 25
            },
            {
              "over": 3,
              "runs": 13,
              "wickets": 0,
              "cumulative": 38
            },
            {
              "over": 4,
              "runs": 11,
              "wickets": 0,
              "cumulative": 49
            },
            {
              "over": 5,
              "runs": 3,
              "wickets": 1,
              "cumulative": 52
            },
            {
              "over": 6,
              "runs": 9,
              "wickets": 0,
              "cumulative": 61
            },
            {
              "over": 7,
              "runs": 8,
              "wickets": 0,
              "cumulative": 69
            },
            {
              "over": 8,
              "runs": 10,
              "wickets": 0,
              "cumulative": 79
            },
            {
              "over": 9,
              "runs": 1,
              "wickets": 2,
              "cumulative": 80
            },
            {
              "over": 10,
              "runs": 7,
              "wickets": 0,
              "cumulative": 87
            },
            {
              "over": 11,
              "runs": 7,
              "wickets": 0,
              "cumulative": 94
            },
            {
              "over": 12,
              "runs": 15,
              "wickets": 0,
              "cumulative": 109
            },
            {
              "over": 13,
              "runs": 2,
              "wickets": 1,
              "cumulative": 111
            },
            {
              "over": 14,
              "runs": 7,
              "wickets": 0,
              "cumulative": 118
            },
            {
              "over": 15,
              "runs": 2,
              "wickets": 0,
              "cumulative": 120
            },
            {
              "over": 16,
              "runs": 8,
              "wickets": 0,
              "cumulative": 128
            },
            {
              "over": 17,
              "runs": 3,
              "wickets": 0,
              "cumulative": 131
            },
            {
              "over": 18,
              "runs": 17,
              "wickets": 0,
              "cumulative": 148
            },
            {
              "over": 19,
              "runs": 4,
              "wickets": 0,
              "cumulative": 152
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 61,
              "wickets": 2
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 59,
              "wickets": 3
            },
            {
              "name": "Death",
              "overs": "16–19",
              "runs": 32,
              "wickets": 0
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 24,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 38,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 29,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 33,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 27,
              "pct": 18
            }
          ]
        },
        {
          "teamCode": "MST",
          "teamName": "Melbourne Stars",
          "label": "MST 1st Innings",
          "runs": 149,
          "wickets": 10,
          "overs": "19.5",
          "ballsFaced": 119,
          "runRate": 7.51,
          "extras": {
            "total": 12,
            "b": 0,
            "lb": 2,
            "w": 10,
            "nb": 0,
            "p": 0
          },
          "batters": [
            {
              "id": "1545505-b-0-0",
              "name": "SB Harper",
              "role": "Batter",
              "dismissal": "c & b NA McSweeney",
              "runs": 5,
              "balls": 4,
              "fours": 1,
              "sixes": 0,
              "sr": 125.0,
              "isOut": true,
              "fantasyPts": 6
            },
            {
              "id": "1545505-b-0-1",
              "name": "PI Walter",
              "role": "Batter",
              "dismissal": "c JJ Peirson b CA Vidler",
              "runs": 11,
              "balls": 6,
              "fours": 0,
              "sixes": 1,
              "sr": 183.3,
              "isOut": true,
              "fantasyPts": 13
            },
            {
              "id": "1545505-b-0-2",
              "name": "M Wright",
              "role": "Batter",
              "dismissal": "c CA Vidler b SH Johnson",
              "runs": 34,
              "balls": 26,
              "fours": 6,
              "sixes": 0,
              "sr": 130.8,
              "isOut": true,
              "fantasyPts": 44
            },
            {
              "id": "1545505-b-0-3",
              "name": "BD Macdonald",
              "role": "Batter",
              "dismissal": "c NA McSweeney b CA Vidler",
              "runs": 0,
              "balls": 3,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            },
            {
              "id": "1545505-b-0-4",
              "name": "HWR Cartwright",
              "role": "Batter",
              "dismissal": "c BJ Jacobs b NA McSweeney",
              "runs": 7,
              "balls": 9,
              "fours": 0,
              "sixes": 0,
              "sr": 77.8,
              "isOut": true,
              "fantasyPts": 7
            },
            {
              "id": "1545505-b-0-5",
              "name": "M Spoors",
              "role": "Batter",
              "dismissal": "c JJ Peirson b CA Vidler",
              "runs": 19,
              "balls": 15,
              "fours": 1,
              "sixes": 1,
              "sr": 126.7,
              "isOut": true,
              "fantasyPts": 22
            },
            {
              "id": "1545505-b-0-6",
              "name": "GJ Maxwell",
              "role": "Batter",
              "dismissal": "c HD Weibgen b CA Vidler",
              "runs": 22,
              "balls": 16,
              "fours": 2,
              "sixes": 1,
              "sr": 137.5,
              "isOut": true,
              "fantasyPts": 26
            },
            {
              "id": "1545505-b-0-7",
              "name": "J Overton",
              "role": "Batter",
              "dismissal": "c TB Robinson b SH Johnson",
              "runs": 14,
              "balls": 11,
              "fours": 3,
              "sixes": 0,
              "sr": 127.3,
              "isOut": true,
              "fantasyPts": 17
            },
            {
              "id": "1545505-b-0-8",
              "name": "C Overton",
              "role": "Batter",
              "dismissal": "c CA Vidler b Thomas Balkin",
              "runs": 15,
              "balls": 15,
              "fours": 2,
              "sixes": 0,
              "sr": 100.0,
              "isOut": true,
              "fantasyPts": 17
            },
            {
              "id": "1545505-b-0-9",
              "name": "T Murphy",
              "role": "Batter",
              "dismissal": "c HD Weibgen b SH Johnson",
              "runs": 1,
              "balls": 3,
              "fours": 0,
              "sixes": 0,
              "sr": 33.3,
              "isOut": true,
              "fantasyPts": 1
            },
            {
              "id": "1545505-b-0-10",
              "name": "PM Siddle *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 9,
              "balls": 11,
              "fours": 1,
              "sixes": 0,
              "sr": 81.8,
              "isOut": false,
              "fantasyPts": 10
            }
          ],
          "didNotBat": [],
          "bowlers": [
            {
              "id": "1545505-bw-0-0",
              "name": "NA McSweeney",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 10,
              "wickets": 2,
              "econ": 5.0,
              "dots": 5,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 50
            },
            {
              "id": "1545505-bw-0-1",
              "name": "SH Johnson",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 35,
              "wickets": 3,
              "econ": 8.75,
              "dots": 11,
              "wides": 7,
              "noBalls": 0,
              "fantasyPts": 79
            },
            {
              "id": "1545505-bw-0-2",
              "name": "CA Vidler",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 35,
              "wickets": 4,
              "econ": 8.75,
              "dots": 13,
              "wides": 3,
              "noBalls": 0,
              "fantasyPts": 104
            },
            {
              "id": "1545505-bw-0-3",
              "name": "GS Sandhu",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 23,
              "wickets": 0,
              "econ": 5.75,
              "dots": 10,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 4
            },
            {
              "id": "1545505-bw-0-4",
              "name": "Thomas Balkin",
              "overs": "3.5",
              "ballsBowled": 23,
              "maidens": 0,
              "runs": 22,
              "wickets": 1,
              "econ": 5.74,
              "dots": 11,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1545505-bw-0-5",
              "name": "M Labuschagne",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 22,
              "wickets": 0,
              "econ": 11.0,
              "dots": 0,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "6/1",
              "batter": "SB Harper",
              "over": "0.6"
            },
            {
              "wicket": 2,
              "score": "28/2",
              "batter": "PI Walter",
              "over": "2.2"
            },
            {
              "wicket": 3,
              "score": "28/3",
              "batter": "BD Macdonald",
              "over": "2.5"
            },
            {
              "wicket": 4,
              "score": "64/4",
              "batter": "M Wright",
              "over": "7.5"
            },
            {
              "wicket": 5,
              "score": "64/5",
              "batter": "HWR Cartwright",
              "over": "8.1"
            },
            {
              "wicket": 6,
              "score": "101/6",
              "batter": "GJ Maxwell",
              "over": "12.3"
            },
            {
              "wicket": 7,
              "score": "114/7",
              "batter": "M Spoors",
              "over": "14.2"
            },
            {
              "wicket": 8,
              "score": "124/8",
              "batter": "J Overton",
              "over": "15.2"
            },
            {
              "wicket": 9,
              "score": "126/9",
              "batter": "T Murphy",
              "over": "15.6"
            },
            {
              "wicket": 10,
              "score": "149/10",
              "batter": "C Overton",
              "over": "19.5"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "PI Walter • SB Harper",
              "runs": 6,
              "balls": 6
            },
            {
              "wickets": "2",
              "batters": "M Wright • PI Walter",
              "runs": 22,
              "balls": 8
            },
            {
              "wickets": "3",
              "batters": "BD Macdonald • M Wright",
              "runs": 0,
              "balls": 3
            },
            {
              "wickets": "4",
              "batters": "HWR Cartwright • M Wright",
              "runs": 36,
              "balls": 30
            },
            {
              "wickets": "5",
              "batters": "HWR Cartwright • M Spoors",
              "runs": 0,
              "balls": 2
            },
            {
              "wickets": "6",
              "batters": "GJ Maxwell • M Spoors",
              "runs": 37,
              "balls": 26
            },
            {
              "wickets": "7",
              "batters": "J Overton • M Spoors",
              "runs": 13,
              "balls": 11
            },
            {
              "wickets": "8",
              "batters": "C Overton • J Overton",
              "runs": 10,
              "balls": 6
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 6,
              "wickets": 1,
              "cumulative": 6
            },
            {
              "over": 2,
              "runs": 16,
              "wickets": 0,
              "cumulative": 22
            },
            {
              "over": 3,
              "runs": 7,
              "wickets": 2,
              "cumulative": 29
            },
            {
              "over": 4,
              "runs": 7,
              "wickets": 0,
              "cumulative": 36
            },
            {
              "over": 5,
              "runs": 7,
              "wickets": 0,
              "cumulative": 43
            },
            {
              "over": 6,
              "runs": 10,
              "wickets": 0,
              "cumulative": 53
            },
            {
              "over": 7,
              "runs": 5,
              "wickets": 0,
              "cumulative": 58
            },
            {
              "over": 8,
              "runs": 6,
              "wickets": 1,
              "cumulative": 64
            },
            {
              "over": 9,
              "runs": 4,
              "wickets": 1,
              "cumulative": 68
            },
            {
              "over": 10,
              "runs": 11,
              "wickets": 0,
              "cumulative": 79
            },
            {
              "over": 11,
              "runs": 12,
              "wickets": 0,
              "cumulative": 91
            },
            {
              "over": 12,
              "runs": 5,
              "wickets": 0,
              "cumulative": 96
            },
            {
              "over": 13,
              "runs": 6,
              "wickets": 1,
              "cumulative": 102
            },
            {
              "over": 14,
              "runs": 6,
              "wickets": 0,
              "cumulative": 108
            },
            {
              "over": 15,
              "runs": 12,
              "wickets": 1,
              "cumulative": 120
            },
            {
              "over": 16,
              "runs": 6,
              "wickets": 2,
              "cumulative": 126
            },
            {
              "over": 17,
              "runs": 4,
              "wickets": 0,
              "cumulative": 130
            },
            {
              "over": 18,
              "runs": 8,
              "wickets": 0,
              "cumulative": 138
            },
            {
              "over": 19,
              "runs": 7,
              "wickets": 0,
              "cumulative": 145
            },
            {
              "over": 20,
              "runs": 4,
              "wickets": 1,
              "cumulative": 149
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 53,
              "wickets": 3
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 67,
              "wickets": 4
            },
            {
              "name": "Death",
              "overs": "16–20",
              "runs": 29,
              "wickets": 3
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 24,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 37,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 28,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 33,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 27,
              "pct": 18
            }
          ]
        }
      ],
      "mvp": {
        "name": "CA Vidler",
        "team": "MST",
        "summary": "4/35 (4.0 ov)",
        "points": 98
      }
    },
    "commentary": [
      {
        "id": "1545505-i1-o19-d0",
        "stamp": "18.1",
        "overNumber": 19,
        "badge": "4",
        "tone": "cyan",
        "title": "PI Walter to NA McSweeney — FOUR!",
        "text": "NA McSweeney finds the boundary off PI Walter! BHE now 152/5.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1545505-i1-o18-d5",
        "stamp": "17.6",
        "overNumber": 18,
        "badge": "6",
        "tone": "emerald",
        "title": "PM Siddle to M Bryant — SIX!",
        "text": "M Bryant finds the boundary off PM Siddle! BHE now 148/5.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1545505-i1-o18-d3",
        "stamp": "17.4",
        "overNumber": 18,
        "badge": "4",
        "tone": "cyan",
        "title": "PM Siddle to M Bryant — FOUR!",
        "text": "M Bryant finds the boundary off PM Siddle! BHE now 140/5.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1545505-i1-o18-d2",
        "stamp": "17.3",
        "overNumber": 18,
        "badge": "4",
        "tone": "cyan",
        "title": "PM Siddle to M Bryant — FOUR!",
        "text": "M Bryant finds the boundary off PM Siddle! BHE now 136/5.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1545505-i1-o16-d1",
        "stamp": "15.2",
        "overNumber": 16,
        "badge": "4",
        "tone": "cyan",
        "title": "PI Walter to M Bryant — FOUR!",
        "text": "M Bryant finds the boundary off PI Walter! BHE now 124/5.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1545505-i1-o14-d6",
        "stamp": "13.6",
        "overNumber": 14,
        "badge": "4",
        "tone": "cyan",
        "title": "J Overton to M Bryant — FOUR!",
        "text": "M Bryant finds the boundary off J Overton! BHE now 118/5.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1545505-i1-w5",
        "stamp": "12.3",
        "overNumber": 13,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! BJ Jacobs — c M Spoors b C Overton",
        "text": "C Overton breaks through! BHE 110/5 (12.3 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1545505-i1-o12-d5",
        "stamp": "11.6",
        "overNumber": 12,
        "badge": "6",
        "tone": "emerald",
        "title": "M Spoors to BJ Jacobs — SIX!",
        "text": "BJ Jacobs finds the boundary off M Spoors! BHE now 109/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1545505-i1-o12-d4",
        "stamp": "11.5",
        "overNumber": 12,
        "badge": "6",
        "tone": "emerald",
        "title": "M Spoors to BJ Jacobs — SIX!",
        "text": "BJ Jacobs finds the boundary off M Spoors! BHE now 103/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1545505-i1-o11-d1",
        "stamp": "10.2",
        "overNumber": 11,
        "badge": "4",
        "tone": "cyan",
        "title": "J Overton to NA McSweeney — FOUR!",
        "text": "NA McSweeney finds the boundary off J Overton! BHE now 91/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1545505-i1-o10-d2",
        "stamp": "9.3",
        "overNumber": 10,
        "badge": "4",
        "tone": "cyan",
        "title": "M Spoors to BJ Jacobs — FOUR!",
        "text": "BJ Jacobs finds the boundary off M Spoors! BHE now 85/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1545505-i1-w4",
        "stamp": "8.6",
        "overNumber": 9,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! M Labuschagne — c C Overton b PM Siddle",
        "text": "PM Siddle breaks through! BHE 80/4 (8.6 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1545505-i1-w3",
        "stamp": "8.3",
        "overNumber": 9,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! HD Weibgen — c C Overton b PM Siddle",
        "text": "PM Siddle breaks through! BHE 80/3 (8.3 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1545505-i1-o8-d3",
        "stamp": "7.4",
        "overNumber": 8,
        "badge": "6",
        "tone": "emerald",
        "title": "PI Walter to HD Weibgen — SIX!",
        "text": "HD Weibgen finds the boundary off PI Walter! BHE now 77/2.",
        "category": "boundary",
        "team": "B"
      }
    ],
    "gender": "men"
  },
  {
    "id": "cricsheet-1545504",
    "sport": "cricket",
    "leagueId": "bbl",
    "leagueName": "Big Bash League",
    "leagueShort": "BBL",
    "isInternational": false,
    "source": "cricsheet",
    "status": "FT",
    "startTimeIso": "2026-12-20T14:00:00Z",
    "title": "Perth Scorchers vs Hobart Hurricanes — Big Bash League (Match 7)",
    "shortScoreA": "131/4",
    "subScoreA": "(14.0 ov)",
    "shortScoreB": "130/10",
    "subScoreB": "(18.4 ov)",
    "statusLine": "Perth Scorchers won by 6 wickets • 2026-12-20 (Cricsheet Verified)",
    "bubbleTicker": "PSC 131/4 vs HHU 130/10",
    "bubbleDetail": "Perth Scorchers won by 6 wickets",
    "teamA": {
      "code": "PSC",
      "name": "Perth Scorchers",
      "shortName": "Perth Scorchers",
      "color": "#f97316",
      "accent": "#06b6d4",
      "form": [
        "W",
        "W",
        "L",
        "W",
        "W"
      ]
    },
    "teamB": {
      "code": "HHU",
      "name": "Hobart Hurricanes",
      "shortName": "Hobart Hurricanes",
      "color": "#8b5cf6",
      "accent": "#8b5cf6",
      "form": [
        "L",
        "W",
        "L",
        "W",
        "L"
      ]
    },
    "winProbA": 100,
    "winProbB": 0,
    "winProbTimeline": [
      {
        "label": "Start",
        "a": 50,
        "b": 50
      },
      {
        "label": "1 ov",
        "a": 56,
        "b": 44
      },
      {
        "label": "3 ov",
        "a": 44,
        "b": 56
      },
      {
        "label": "5 ov",
        "a": 50,
        "b": 50
      },
      {
        "label": "7 ov",
        "a": 60,
        "b": 40
      },
      {
        "label": "9 ov",
        "a": 68,
        "b": 32
      },
      {
        "label": "11 ov",
        "a": 56,
        "b": 44
      },
      {
        "label": "13 ov",
        "a": 53,
        "b": 47
      },
      {
        "label": "FT",
        "a": 100,
        "b": 0
      }
    ],
    "h2h": {
      "played": 0,
      "teamAWins": 1,
      "teamBWins": 0,
      "draws": 0,
      "recent": [
        "Cricsheet #1545504 (2026-12-20)"
      ]
    },
    "meta": {
      "venue": "Perth Stadium",
      "city": "Perth",
      "weather": "Played 2026-12-20",
      "temp": "Archive",
      "toss": "PSC won toss, chose to Field",
      "officials": "Umpires: ME Claydon, Roberto Howard • TV: PJ Gillespie",
      "broadcast": [
        "Cricsheet Official Data"
      ],
      "stage": "Match 7",
      "series": "Big Bash League"
    },
    "news": [
      "Verified ball-by-ball archive imported from Cricsheet (#1545504).",
      "Player of the Match: LR Morris (5/11 (4.0 ov)).",
      "Result: Perth Scorchers won by 6 wickets at Perth Stadium."
    ],
    "cricket": {
      "format": "T20",
      "totalOvers": 20,
      "target": 131,
      "equation": "Perth Scorchers won by 6 wickets",
      "crr": 9.36,
      "currentOverBalls": [
        "4"
      ],
      "battingTeam": "A",
      "innings": [
        {
          "teamCode": "PSC",
          "teamName": "Perth Scorchers",
          "label": "PSC 2nd Innings",
          "runs": 131,
          "wickets": 4,
          "overs": "14.0",
          "ballsFaced": 84,
          "runRate": 9.36,
          "extras": {
            "total": 4,
            "b": 0,
            "lb": 0,
            "w": 4,
            "nb": 0,
            "p": 0
          },
          "batters": [
            {
              "id": "1545504-b-1-0",
              "name": "MR Marsh",
              "role": "Batter",
              "dismissal": "c B Stanlake b Rishad Hossain",
              "runs": 44,
              "balls": 33,
              "fours": 4,
              "sixes": 3,
              "sr": 133.3,
              "isOut": true,
              "fantasyPts": 58
            },
            {
              "id": "1545504-b-1-1",
              "name": "AHT Donald",
              "role": "Batter",
              "dismissal": "c Rishad Hossain b B Stanlake",
              "runs": 10,
              "balls": 4,
              "fours": 0,
              "sixes": 1,
              "sr": 250.0,
              "isOut": true,
              "fantasyPts": 12
            },
            {
              "id": "1545504-b-1-2",
              "name": "C Connolly",
              "role": "Batter",
              "dismissal": "c W Prestwidge b B Stanlake",
              "runs": 35,
              "balls": 24,
              "fours": 4,
              "sixes": 1,
              "sr": 145.8,
              "isOut": true,
              "fantasyPts": 45
            },
            {
              "id": "1545504-b-1-3",
              "name": "Z Crawley *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 15,
              "balls": 12,
              "fours": 1,
              "sixes": 1,
              "sr": 125.0,
              "isOut": false,
              "fantasyPts": 18
            },
            {
              "id": "1545504-b-1-4",
              "name": "AM Hardie",
              "role": "Batter",
              "dismissal": "c BR McDermott b BJ Webster",
              "runs": 17,
              "balls": 10,
              "fours": 2,
              "sixes": 0,
              "sr": 170.0,
              "isOut": true,
              "fantasyPts": 19
            },
            {
              "id": "1545504-b-1-5",
              "name": "W Malajczuk *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 6,
              "balls": 1,
              "fours": 0,
              "sixes": 1,
              "sr": 600.0,
              "isOut": false,
              "fantasyPts": 8
            }
          ],
          "didNotBat": [
            "AJ Turner",
            "AC Agar",
            "JA Richardson",
            "LR Morris",
            "M Beardman",
            "JL Curtis"
          ],
          "bowlers": [
            {
              "id": "1545504-bw-1-0",
              "name": "B Stanlake",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 46,
              "wickets": 2,
              "econ": 11.5,
              "dots": 12,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 54
            },
            {
              "id": "1545504-bw-1-1",
              "name": "M Bean",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 23,
              "wickets": 0,
              "econ": 7.67,
              "dots": 6,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1545504-bw-1-2",
              "name": "Rishad Hossain",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 11,
              "wickets": 1,
              "econ": 5.5,
              "dots": 4,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 25
            },
            {
              "id": "1545504-bw-1-3",
              "name": "BJ Webster",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 17,
              "wickets": 1,
              "econ": 8.5,
              "dots": 2,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 25
            },
            {
              "id": "1545504-bw-1-4",
              "name": "W Prestwidge",
              "overs": "1.0",
              "ballsBowled": 6,
              "maidens": 0,
              "runs": 17,
              "wickets": 0,
              "econ": 17.0,
              "dots": 2,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1545504-bw-1-5",
              "name": "A Zampa",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 17,
              "wickets": 0,
              "econ": 8.5,
              "dots": 6,
              "wides": 2,
              "noBalls": 0,
              "fantasyPts": 0
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "21/1",
              "batter": "AHT Donald",
              "over": "2.2"
            },
            {
              "wicket": 2,
              "score": "87/2",
              "batter": "MR Marsh",
              "over": "9.3"
            },
            {
              "wicket": 3,
              "score": "93/3",
              "batter": "C Connolly",
              "over": "10.3"
            },
            {
              "wicket": 4,
              "score": "113/4",
              "batter": "AM Hardie",
              "over": "12.6"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "AHT Donald • MR Marsh",
              "runs": 21,
              "balls": 14
            },
            {
              "wickets": "2",
              "batters": "C Connolly • MR Marsh",
              "runs": 66,
              "balls": 43
            },
            {
              "wickets": "3",
              "batters": "C Connolly • Z Crawley",
              "runs": 6,
              "balls": 6
            },
            {
              "wickets": "4",
              "batters": "AM Hardie • Z Crawley",
              "runs": 20,
              "balls": 15
            },
            {
              "wickets": "5*",
              "batters": "W Malajczuk • Z Crawley",
              "runs": 18,
              "balls": 6
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 10,
              "wickets": 0,
              "cumulative": 10
            },
            {
              "over": 2,
              "runs": 5,
              "wickets": 0,
              "cumulative": 15
            },
            {
              "over": 3,
              "runs": 7,
              "wickets": 1,
              "cumulative": 22
            },
            {
              "over": 4,
              "runs": 8,
              "wickets": 0,
              "cumulative": 30
            },
            {
              "over": 5,
              "runs": 8,
              "wickets": 0,
              "cumulative": 38
            },
            {
              "over": 6,
              "runs": 9,
              "wickets": 0,
              "cumulative": 47
            },
            {
              "over": 7,
              "runs": 17,
              "wickets": 0,
              "cumulative": 64
            },
            {
              "over": 8,
              "runs": 10,
              "wickets": 0,
              "cumulative": 74
            },
            {
              "over": 9,
              "runs": 12,
              "wickets": 0,
              "cumulative": 86
            },
            {
              "over": 10,
              "runs": 3,
              "wickets": 1,
              "cumulative": 89
            },
            {
              "over": 11,
              "runs": 11,
              "wickets": 1,
              "cumulative": 100
            },
            {
              "over": 12,
              "runs": 5,
              "wickets": 0,
              "cumulative": 105
            },
            {
              "over": 13,
              "runs": 8,
              "wickets": 1,
              "cumulative": 113
            },
            {
              "over": 14,
              "runs": 18,
              "wickets": 0,
              "cumulative": 131
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 47,
              "wickets": 1
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 84,
              "wickets": 3
            },
            {
              "name": "Death",
              "overs": "16–14",
              "runs": 0,
              "wickets": 0
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 21,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 33,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 25,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 29,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 24,
              "pct": 18
            }
          ]
        },
        {
          "teamCode": "HHU",
          "teamName": "Hobart Hurricanes",
          "label": "HHU 1st Innings",
          "runs": 130,
          "wickets": 10,
          "overs": "18.4",
          "ballsFaced": 112,
          "runRate": 6.96,
          "extras": {
            "total": 10,
            "b": 0,
            "lb": 4,
            "w": 6,
            "nb": 0,
            "p": 0
          },
          "batters": [
            {
              "id": "1545504-b-0-0",
              "name": "SD Hope",
              "role": "Batter",
              "dismissal": "c C Connolly b LR Morris",
              "runs": 27,
              "balls": 23,
              "fours": 3,
              "sixes": 1,
              "sr": 117.4,
              "isOut": true,
              "fantasyPts": 32
            },
            {
              "id": "1545504-b-0-1",
              "name": "W Prestwidge",
              "role": "Batter",
              "dismissal": "c Z Crawley b JA Richardson",
              "runs": 8,
              "balls": 5,
              "fours": 0,
              "sixes": 1,
              "sr": 160.0,
              "isOut": true,
              "fantasyPts": 10
            },
            {
              "id": "1545504-b-0-2",
              "name": "BJ Webster",
              "role": "Batter",
              "dismissal": "b JA Richardson",
              "runs": 10,
              "balls": 7,
              "fours": 1,
              "sixes": 0,
              "sr": 142.9,
              "isOut": true,
              "fantasyPts": 11
            },
            {
              "id": "1545504-b-0-3",
              "name": "BR McDermott",
              "role": "Batter",
              "dismissal": "c Z Crawley b M Beardman",
              "runs": 9,
              "balls": 8,
              "fours": 0,
              "sixes": 1,
              "sr": 112.5,
              "isOut": true,
              "fantasyPts": 11
            },
            {
              "id": "1545504-b-0-4",
              "name": "TH David",
              "role": "Batter",
              "dismissal": "c JL Curtis b AM Hardie",
              "runs": 19,
              "balls": 15,
              "fours": 3,
              "sixes": 0,
              "sr": 126.7,
              "isOut": true,
              "fantasyPts": 22
            },
            {
              "id": "1545504-b-0-5",
              "name": "Nikhil Chaudhary",
              "role": "Batter",
              "dismissal": "c AC Agar b LR Morris",
              "runs": 24,
              "balls": 18,
              "fours": 3,
              "sixes": 0,
              "sr": 133.3,
              "isOut": true,
              "fantasyPts": 27
            },
            {
              "id": "1545504-b-0-6",
              "name": "NR Hobson",
              "role": "Batter",
              "dismissal": "c Z Crawley b LR Morris",
              "runs": 9,
              "balls": 15,
              "fours": 1,
              "sixes": 0,
              "sr": 60.0,
              "isOut": true,
              "fantasyPts": 10
            },
            {
              "id": "1545504-b-0-7",
              "name": "Rishad Hossain",
              "role": "Batter",
              "dismissal": "lbw b LR Morris",
              "runs": 0,
              "balls": 2,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            },
            {
              "id": "1545504-b-0-8",
              "name": "A Zampa",
              "role": "Batter",
              "dismissal": "b M Beardman",
              "runs": 5,
              "balls": 12,
              "fours": 0,
              "sixes": 0,
              "sr": 41.7,
              "isOut": true,
              "fantasyPts": 5
            },
            {
              "id": "1545504-b-0-9",
              "name": "B Stanlake",
              "role": "Batter",
              "dismissal": "b LR Morris",
              "runs": 0,
              "balls": 1,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            },
            {
              "id": "1545504-b-0-10",
              "name": "M Bean *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 9,
              "balls": 6,
              "fours": 2,
              "sixes": 0,
              "sr": 150.0,
              "isOut": false,
              "fantasyPts": 11
            }
          ],
          "didNotBat": [],
          "bowlers": [
            {
              "id": "1545504-bw-0-0",
              "name": "LR Morris",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 1,
              "runs": 11,
              "wickets": 5,
              "econ": 2.75,
              "dots": 18,
              "wides": 2,
              "noBalls": 0,
              "fantasyPts": 141
            },
            {
              "id": "1545504-bw-0-1",
              "name": "JA Richardson",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 25,
              "wickets": 2,
              "econ": 6.25,
              "dots": 14,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 54
            },
            {
              "id": "1545504-bw-0-2",
              "name": "M Beardman",
              "overs": "3.4",
              "ballsBowled": 22,
              "maidens": 0,
              "runs": 24,
              "wickets": 2,
              "econ": 6.55,
              "dots": 10,
              "wides": 2,
              "noBalls": 0,
              "fantasyPts": 54
            },
            {
              "id": "1545504-bw-0-3",
              "name": "AM Hardie",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 26,
              "wickets": 1,
              "econ": 8.67,
              "dots": 6,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 25
            },
            {
              "id": "1545504-bw-0-4",
              "name": "AC Agar",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 21,
              "wickets": 0,
              "econ": 10.5,
              "dots": 3,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1545504-bw-0-5",
              "name": "C Connolly",
              "overs": "1.0",
              "ballsBowled": 6,
              "maidens": 0,
              "runs": 10,
              "wickets": 0,
              "econ": 10.0,
              "dots": 0,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1545504-bw-0-6",
              "name": "W Malajczuk",
              "overs": "1.0",
              "ballsBowled": 6,
              "maidens": 0,
              "runs": 9,
              "wickets": 0,
              "econ": 9.0,
              "dots": 1,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "12/1",
              "batter": "W Prestwidge",
              "over": "1.3"
            },
            {
              "wicket": 2,
              "score": "24/2",
              "batter": "BJ Webster",
              "over": "3.1"
            },
            {
              "wicket": 3,
              "score": "38/3",
              "batter": "BR McDermott",
              "over": "5.1"
            },
            {
              "wicket": 4,
              "score": "65/4",
              "batter": "SD Hope",
              "over": "8.2"
            },
            {
              "wicket": 5,
              "score": "92/5",
              "batter": "TH David",
              "over": "11.2"
            },
            {
              "wicket": 6,
              "score": "107/6",
              "batter": "Nikhil Chaudhary",
              "over": "13.1"
            },
            {
              "wicket": 7,
              "score": "107/7",
              "batter": "Rishad Hossain",
              "over": "13.3"
            },
            {
              "wicket": 8,
              "score": "119/8",
              "batter": "NR Hobson",
              "over": "16.3"
            },
            {
              "wicket": 9,
              "score": "119/9",
              "batter": "B Stanlake",
              "over": "16.4"
            },
            {
              "wicket": 10,
              "score": "130/10",
              "batter": "A Zampa",
              "over": "18.4"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "SD Hope • W Prestwidge",
              "runs": 12,
              "balls": 9
            },
            {
              "wickets": "2",
              "batters": "BJ Webster • SD Hope",
              "runs": 12,
              "balls": 10
            },
            {
              "wickets": "3",
              "batters": "BR McDermott • SD Hope",
              "runs": 14,
              "balls": 12
            },
            {
              "wickets": "4",
              "batters": "SD Hope • TH David",
              "runs": 27,
              "balls": 19
            },
            {
              "wickets": "5",
              "batters": "Nikhil Chaudhary • TH David",
              "runs": 27,
              "balls": 18
            },
            {
              "wickets": "6",
              "batters": "NR Hobson • Nikhil Chaudhary",
              "runs": 15,
              "balls": 11
            },
            {
              "wickets": "7",
              "batters": "NR Hobson • Rishad Hossain",
              "runs": 0,
              "balls": 2
            },
            {
              "wickets": "8",
              "batters": "A Zampa • NR Hobson",
              "runs": 12,
              "balls": 18
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 5,
              "wickets": 0,
              "cumulative": 5
            },
            {
              "over": 2,
              "runs": 10,
              "wickets": 1,
              "cumulative": 15
            },
            {
              "over": 3,
              "runs": 9,
              "wickets": 0,
              "cumulative": 24
            },
            {
              "over": 4,
              "runs": 5,
              "wickets": 1,
              "cumulative": 29
            },
            {
              "over": 5,
              "runs": 9,
              "wickets": 0,
              "cumulative": 38
            },
            {
              "over": 6,
              "runs": 7,
              "wickets": 1,
              "cumulative": 45
            },
            {
              "over": 7,
              "runs": 10,
              "wickets": 0,
              "cumulative": 55
            },
            {
              "over": 8,
              "runs": 10,
              "wickets": 0,
              "cumulative": 65
            },
            {
              "over": 9,
              "runs": 5,
              "wickets": 1,
              "cumulative": 70
            },
            {
              "over": 10,
              "runs": 10,
              "wickets": 0,
              "cumulative": 80
            },
            {
              "over": 11,
              "runs": 11,
              "wickets": 0,
              "cumulative": 91
            },
            {
              "over": 12,
              "runs": 7,
              "wickets": 1,
              "cumulative": 98
            },
            {
              "over": 13,
              "runs": 9,
              "wickets": 0,
              "cumulative": 107
            },
            {
              "over": 14,
              "runs": 0,
              "wickets": 2,
              "cumulative": 107
            },
            {
              "over": 15,
              "runs": 6,
              "wickets": 0,
              "cumulative": 113
            },
            {
              "over": 16,
              "runs": 5,
              "wickets": 0,
              "cumulative": 118
            },
            {
              "over": 17,
              "runs": 1,
              "wickets": 2,
              "cumulative": 119
            },
            {
              "over": 18,
              "runs": 9,
              "wickets": 0,
              "cumulative": 128
            },
            {
              "over": 19,
              "runs": 2,
              "wickets": 1,
              "cumulative": 130
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 45,
              "wickets": 3
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 68,
              "wickets": 4
            },
            {
              "name": "Death",
              "overs": "16–19",
              "runs": 17,
              "wickets": 3
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 21,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 32,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 25,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 29,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 23,
              "pct": 18
            }
          ]
        }
      ],
      "mvp": {
        "name": "LR Morris",
        "team": "HHU",
        "summary": "5/11 (4.0 ov)",
        "points": 98
      }
    },
    "commentary": [
      {
        "id": "1545504-i1-o14-d6",
        "stamp": "13.6",
        "overNumber": 14,
        "badge": "6",
        "tone": "emerald",
        "title": "B Stanlake to W Malajczuk — SIX!",
        "text": "W Malajczuk finds the boundary off B Stanlake! PSC now 131/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1545504-i1-o14-d3",
        "stamp": "13.3",
        "overNumber": 14,
        "badge": "4",
        "tone": "cyan",
        "title": "B Stanlake to Z Crawley — FOUR!",
        "text": "Z Crawley finds the boundary off B Stanlake! PSC now 124/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1545504-i1-o14-d2",
        "stamp": "13.2",
        "overNumber": 14,
        "badge": "6",
        "tone": "emerald",
        "title": "B Stanlake to Z Crawley — SIX!",
        "text": "Z Crawley finds the boundary off B Stanlake! PSC now 120/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1545504-i1-w4",
        "stamp": "12.6",
        "overNumber": 13,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! AM Hardie — c BR McDermott b BJ Webster",
        "text": "BJ Webster breaks through! PSC 113/4 (12.6 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1545504-i1-o13-d2",
        "stamp": "12.3",
        "overNumber": 13,
        "badge": "4",
        "tone": "cyan",
        "title": "BJ Webster to AM Hardie — FOUR!",
        "text": "AM Hardie finds the boundary off BJ Webster! PSC now 111/3.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1545504-i1-o11-d4",
        "stamp": "10.5",
        "overNumber": 11,
        "badge": "4",
        "tone": "cyan",
        "title": "B Stanlake to AM Hardie — FOUR!",
        "text": "AM Hardie finds the boundary off B Stanlake! PSC now 99/3.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1545504-i1-w3",
        "stamp": "10.3",
        "overNumber": 11,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! C Connolly — c W Prestwidge b B Stanlake",
        "text": "B Stanlake breaks through! PSC 93/3 (10.3 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1545504-i1-o11-d0",
        "stamp": "10.1",
        "overNumber": 11,
        "badge": "4",
        "tone": "cyan",
        "title": "B Stanlake to C Connolly — FOUR!",
        "text": "C Connolly finds the boundary off B Stanlake! PSC now 93/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1545504-i1-w2",
        "stamp": "9.3",
        "overNumber": 10,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! MR Marsh — c B Stanlake b Rishad Hossain",
        "text": "Rishad Hossain breaks through! PSC 87/2 (9.3 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1545504-i1-o9-d6",
        "stamp": "8.6",
        "overNumber": 9,
        "badge": "4",
        "tone": "cyan",
        "title": "A Zampa to MR Marsh — FOUR!",
        "text": "MR Marsh finds the boundary off A Zampa! PSC now 86/1.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1545504-i1-o9-d2",
        "stamp": "8.2",
        "overNumber": 9,
        "badge": "6",
        "tone": "emerald",
        "title": "A Zampa to MR Marsh — SIX!",
        "text": "MR Marsh finds the boundary off A Zampa! PSC now 82/1.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1545504-i1-o8-d1",
        "stamp": "7.2",
        "overNumber": 8,
        "badge": "4",
        "tone": "cyan",
        "title": "M Bean to C Connolly — FOUR!",
        "text": "C Connolly finds the boundary off M Bean! PSC now 69/1.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1545504-i1-o7-d5",
        "stamp": "6.6",
        "overNumber": 7,
        "badge": "4",
        "tone": "cyan",
        "title": "W Prestwidge to C Connolly — FOUR!",
        "text": "C Connolly finds the boundary off W Prestwidge! PSC now 64/1.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1545504-i1-o7-d4",
        "stamp": "6.5",
        "overNumber": 7,
        "badge": "6",
        "tone": "emerald",
        "title": "W Prestwidge to C Connolly — SIX!",
        "text": "C Connolly finds the boundary off W Prestwidge! PSC now 60/1.",
        "category": "boundary",
        "team": "B"
      }
    ],
    "gender": "men"
  },
  {
    "id": "cricsheet-1527595",
    "sport": "cricket",
    "leagueId": "psl",
    "leagueName": "Pakistan Super League",
    "leagueShort": "PSL",
    "isInternational": false,
    "source": "cricsheet",
    "status": "FT",
    "startTimeIso": "2026-05-03T14:00:00Z",
    "title": "Peshawar Zalmi vs Hyderabad Kingsmen — Pakistan Super League (Final)",
    "shortScoreA": "130/5",
    "subScoreA": "(15.2 ov)",
    "shortScoreB": "129/10",
    "subScoreB": "(18.0 ov)",
    "statusLine": "Peshawar Zalmi won by 5 wickets • 2026-05-03 (Cricsheet Verified)",
    "bubbleTicker": "PZA 130/5 vs HKI 129/10",
    "bubbleDetail": "Peshawar Zalmi won by 5 wickets",
    "teamA": {
      "code": "PZA",
      "name": "Peshawar Zalmi",
      "shortName": "Peshawar Zalmi",
      "color": "#eab308",
      "accent": "#06b6d4",
      "form": [
        "W",
        "W",
        "L",
        "W",
        "W"
      ]
    },
    "teamB": {
      "code": "HKI",
      "name": "Hyderabad Kingsmen",
      "shortName": "Hyderabad Kingsmen",
      "color": "#3b82f6",
      "accent": "#8b5cf6",
      "form": [
        "L",
        "W",
        "L",
        "W",
        "L"
      ]
    },
    "winProbA": 100,
    "winProbB": 0,
    "winProbTimeline": [
      {
        "label": "Start",
        "a": 50,
        "b": 50
      },
      {
        "label": "1 ov",
        "a": 37,
        "b": 63
      },
      {
        "label": "3 ov",
        "a": 53,
        "b": 47
      },
      {
        "label": "5 ov",
        "a": 28,
        "b": 72
      },
      {
        "label": "7 ov",
        "a": 32,
        "b": 68
      },
      {
        "label": "9 ov",
        "a": 34,
        "b": 66
      },
      {
        "label": "11 ov",
        "a": 45,
        "b": 55
      },
      {
        "label": "13 ov",
        "a": 53,
        "b": 47
      },
      {
        "label": "15 ov",
        "a": 58,
        "b": 42
      },
      {
        "label": "FT",
        "a": 100,
        "b": 0
      }
    ],
    "h2h": {
      "played": 0,
      "teamAWins": 1,
      "teamBWins": 0,
      "draws": 0,
      "recent": [
        "Cricsheet #1527595 (2026-05-03)"
      ]
    },
    "meta": {
      "venue": "Gaddafi Stadium, Lahore",
      "city": "Lahore",
      "weather": "Played 2026-05-03",
      "temp": "Archive",
      "toss": "PZA won toss, chose to Field",
      "officials": "Umpires: Ahsan Raza, CB Gaffaney • TV: AG Wharf",
      "broadcast": [
        "Cricsheet Official Data"
      ],
      "stage": "Final",
      "series": "Pakistan Super League"
    },
    "news": [
      "Verified ball-by-ball archive imported from Cricsheet (#1527595).",
      "Player of the Match: AM Hardie (56* (39) • SR 143.6).",
      "Result: Peshawar Zalmi won by 5 wickets at Gaddafi Stadium, Lahore."
    ],
    "cricket": {
      "format": "T20",
      "totalOvers": 20,
      "target": 130,
      "equation": "Peshawar Zalmi won by 5 wickets",
      "crr": 8.48,
      "currentOverBalls": [
        "1"
      ],
      "battingTeam": "A",
      "innings": [
        {
          "teamCode": "PZA",
          "teamName": "Peshawar Zalmi",
          "label": "PZA 2nd Innings",
          "runs": 130,
          "wickets": 5,
          "overs": "15.2",
          "ballsFaced": 92,
          "runRate": 8.48,
          "extras": {
            "total": 3,
            "b": 0,
            "lb": 2,
            "w": 1,
            "nb": 0,
            "p": 0
          },
          "batters": [
            {
              "id": "1527595-b-1-0",
              "name": "Mohammad Haris",
              "role": "Batter",
              "dismissal": "c M Labuschagne b Mohammad Ali",
              "runs": 6,
              "balls": 3,
              "fours": 1,
              "sixes": 0,
              "sr": 200.0,
              "isOut": true,
              "fantasyPts": 7
            },
            {
              "id": "1527595-b-1-1",
              "name": "Babar Azam",
              "role": "Batter",
              "dismissal": "c Usman Khan b Mohammad Ali",
              "runs": 0,
              "balls": 1,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            },
            {
              "id": "1527595-b-1-2",
              "name": "BKG Mendis",
              "role": "Batter",
              "dismissal": "c Maaz Sadaqat b Hunain Shah",
              "runs": 9,
              "balls": 8,
              "fours": 2,
              "sixes": 0,
              "sr": 112.5,
              "isOut": true,
              "fantasyPts": 11
            },
            {
              "id": "1527595-b-1-3",
              "name": "AM Hardie *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 56,
              "balls": 39,
              "fours": 9,
              "sixes": 0,
              "sr": 143.6,
              "isOut": false,
              "fantasyPts": 73
            },
            {
              "id": "1527595-b-1-4",
              "name": "MG Bracewell",
              "role": "Batter",
              "dismissal": "c Usman Khan b Akif Javed",
              "runs": 4,
              "balls": 5,
              "fours": 1,
              "sixes": 0,
              "sr": 80.0,
              "isOut": true,
              "fantasyPts": 5
            },
            {
              "id": "1527595-b-1-5",
              "name": "Abdul Samad",
              "role": "Batter",
              "dismissal": "c GJ Maxwell b Mohammad Ali",
              "runs": 48,
              "balls": 34,
              "fours": 3,
              "sixes": 4,
              "sr": 141.2,
              "isOut": true,
              "fantasyPts": 63
            },
            {
              "id": "1527595-b-1-6",
              "name": "Farhan Yousaf *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 4,
              "balls": 2,
              "fours": 1,
              "sixes": 0,
              "sr": 200.0,
              "isOut": false,
              "fantasyPts": 5
            }
          ],
          "didNotBat": [
            "Iftikhar Ahmed",
            "Sufiyan Muqeem",
            "Mohammad Basit",
            "Nahid Rana"
          ],
          "bowlers": [
            {
              "id": "1527595-bw-1-0",
              "name": "Mohammad Ali",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 38,
              "wickets": 3,
              "econ": 9.5,
              "dots": 10,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 79
            },
            {
              "id": "1527595-bw-1-1",
              "name": "Akif Javed",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 29,
              "wickets": 1,
              "econ": 7.25,
              "dots": 13,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1527595-bw-1-2",
              "name": "Hunain Shah",
              "overs": "3.2",
              "ballsBowled": 20,
              "maidens": 0,
              "runs": 26,
              "wickets": 1,
              "econ": 7.8,
              "dots": 9,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1527595-bw-1-3",
              "name": "Hassan Khan",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 22,
              "wickets": 0,
              "econ": 7.33,
              "dots": 5,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1527595-bw-1-4",
              "name": "Saim Ayub",
              "overs": "1.0",
              "ballsBowled": 6,
              "maidens": 0,
              "runs": 13,
              "wickets": 0,
              "econ": 13.0,
              "dots": 2,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "6/1",
              "batter": "Mohammad Haris",
              "over": "0.3"
            },
            {
              "wicket": 2,
              "score": "7/2",
              "batter": "Babar Azam",
              "over": "0.5"
            },
            {
              "wicket": 3,
              "score": "33/3",
              "batter": "BKG Mendis",
              "over": "3.2"
            },
            {
              "wicket": 4,
              "score": "40/4",
              "batter": "MG Bracewell",
              "over": "4.5"
            },
            {
              "wicket": 5,
              "score": "125/5",
              "batter": "Abdul Samad",
              "over": "14.5"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "Babar Azam • Mohammad Haris",
              "runs": 6,
              "balls": 3
            },
            {
              "wickets": "2",
              "batters": "BKG Mendis • Babar Azam",
              "runs": 1,
              "balls": 2
            },
            {
              "wickets": "3",
              "batters": "AM Hardie • BKG Mendis",
              "runs": 26,
              "balls": 15
            },
            {
              "wickets": "4",
              "batters": "AM Hardie • MG Bracewell",
              "runs": 7,
              "balls": 9
            },
            {
              "wickets": "5",
              "batters": "AM Hardie • Abdul Samad",
              "runs": 85,
              "balls": 60
            },
            {
              "wickets": "6*",
              "batters": "AM Hardie • Farhan Yousaf",
              "runs": 5,
              "balls": 3
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 8,
              "wickets": 2,
              "cumulative": 8
            },
            {
              "over": 2,
              "runs": 12,
              "wickets": 0,
              "cumulative": 20
            },
            {
              "over": 3,
              "runs": 13,
              "wickets": 0,
              "cumulative": 33
            },
            {
              "over": 4,
              "runs": 4,
              "wickets": 1,
              "cumulative": 37
            },
            {
              "over": 5,
              "runs": 3,
              "wickets": 1,
              "cumulative": 40
            },
            {
              "over": 6,
              "runs": 13,
              "wickets": 0,
              "cumulative": 53
            },
            {
              "over": 7,
              "runs": 3,
              "wickets": 0,
              "cumulative": 56
            },
            {
              "over": 8,
              "runs": 8,
              "wickets": 0,
              "cumulative": 64
            },
            {
              "over": 9,
              "runs": 9,
              "wickets": 0,
              "cumulative": 73
            },
            {
              "over": 10,
              "runs": 6,
              "wickets": 0,
              "cumulative": 79
            },
            {
              "over": 11,
              "runs": 10,
              "wickets": 0,
              "cumulative": 89
            },
            {
              "over": 12,
              "runs": 13,
              "wickets": 0,
              "cumulative": 102
            },
            {
              "over": 13,
              "runs": 8,
              "wickets": 0,
              "cumulative": 110
            },
            {
              "over": 14,
              "runs": 5,
              "wickets": 0,
              "cumulative": 115
            },
            {
              "over": 15,
              "runs": 10,
              "wickets": 1,
              "cumulative": 125
            },
            {
              "over": 16,
              "runs": 5,
              "wickets": 0,
              "cumulative": 130
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 53,
              "wickets": 4
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 72,
              "wickets": 1
            },
            {
              "name": "Death",
              "overs": "16–16",
              "runs": 5,
              "wickets": 0
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 21,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 32,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 25,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 29,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 23,
              "pct": 18
            }
          ]
        },
        {
          "teamCode": "HKI",
          "teamName": "Hyderabad Kingsmen",
          "label": "HKI 1st Innings",
          "runs": 129,
          "wickets": 10,
          "overs": "18.0",
          "ballsFaced": 108,
          "runRate": 7.17,
          "extras": {
            "total": 7,
            "b": 0,
            "lb": 3,
            "w": 3,
            "nb": 1,
            "p": 0
          },
          "batters": [
            {
              "id": "1527595-b-0-0",
              "name": "M Labuschagne",
              "role": "Batter",
              "dismissal": "c Mohammad Haris b AM Hardie",
              "runs": 20,
              "balls": 12,
              "fours": 3,
              "sixes": 1,
              "sr": 166.7,
              "isOut": true,
              "fantasyPts": 25
            },
            {
              "id": "1527595-b-0-1",
              "name": "Maaz Sadaqat",
              "role": "Batter",
              "dismissal": "c Abdul Samad b Mohammad Basit",
              "runs": 11,
              "balls": 6,
              "fours": 1,
              "sixes": 1,
              "sr": 183.3,
              "isOut": true,
              "fantasyPts": 14
            },
            {
              "id": "1527595-b-0-2",
              "name": "Saim Ayub",
              "role": "Batter",
              "dismissal": "c Iftikhar Ahmed b AM Hardie",
              "runs": 54,
              "balls": 50,
              "fours": 5,
              "sixes": 2,
              "sr": 108.0,
              "isOut": true,
              "fantasyPts": 71
            },
            {
              "id": "1527595-b-0-3",
              "name": "Usman Khan",
              "role": "Batter",
              "dismissal": "lbw b Sufiyan Muqeem",
              "runs": 8,
              "balls": 6,
              "fours": 1,
              "sixes": 0,
              "sr": 133.3,
              "isOut": true,
              "fantasyPts": 9
            },
            {
              "id": "1527595-b-0-4",
              "name": "Irfan Khan",
              "role": "Batter",
              "dismissal": "run out (MG Bracewell, Sufiyan Muqeem)",
              "runs": 1,
              "balls": 2,
              "fours": 0,
              "sixes": 0,
              "sr": 50.0,
              "isOut": true,
              "fantasyPts": 1
            },
            {
              "id": "1527595-b-0-5",
              "name": "GJ Maxwell",
              "role": "Batter",
              "dismissal": "c Farhan Yousaf b Nahid Rana",
              "runs": 0,
              "balls": 1,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            },
            {
              "id": "1527595-b-0-6",
              "name": "MDKJ Perera",
              "role": "Batter",
              "dismissal": "run out (MG Bracewell)",
              "runs": 1,
              "balls": 2,
              "fours": 0,
              "sixes": 0,
              "sr": 50.0,
              "isOut": true,
              "fantasyPts": 1
            },
            {
              "id": "1527595-b-0-7",
              "name": "Hassan Khan",
              "role": "Batter",
              "dismissal": "c BKG Mendis b AM Hardie",
              "runs": 12,
              "balls": 7,
              "fours": 1,
              "sixes": 1,
              "sr": 171.4,
              "isOut": true,
              "fantasyPts": 15
            },
            {
              "id": "1527595-b-0-8",
              "name": "Hunain Shah",
              "role": "Batter",
              "dismissal": "b Nahid Rana",
              "runs": 9,
              "balls": 12,
              "fours": 0,
              "sixes": 1,
              "sr": 75.0,
              "isOut": true,
              "fantasyPts": 11
            },
            {
              "id": "1527595-b-0-9",
              "name": "Mohammad Ali *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 1,
              "balls": 7,
              "fours": 0,
              "sixes": 0,
              "sr": 14.3,
              "isOut": false,
              "fantasyPts": 1
            },
            {
              "id": "1527595-b-0-10",
              "name": "Akif Javed",
              "role": "Batter",
              "dismissal": "c Mohammad Haris b AM Hardie",
              "runs": 5,
              "balls": 4,
              "fours": 1,
              "sixes": 0,
              "sr": 125.0,
              "isOut": true,
              "fantasyPts": 6
            }
          ],
          "didNotBat": [],
          "bowlers": [
            {
              "id": "1527595-bw-0-0",
              "name": "Iftikhar Ahmed",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 21,
              "wickets": 0,
              "econ": 10.5,
              "dots": 5,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1527595-bw-0-1",
              "name": "Mohammad Basit",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 22,
              "wickets": 1,
              "econ": 7.33,
              "dots": 9,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1527595-bw-0-2",
              "name": "AM Hardie",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 27,
              "wickets": 4,
              "econ": 6.75,
              "dots": 11,
              "wides": 2,
              "noBalls": 0,
              "fantasyPts": 104
            },
            {
              "id": "1527595-bw-0-3",
              "name": "Nahid Rana",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 1,
              "runs": 22,
              "wickets": 2,
              "econ": 5.5,
              "dots": 14,
              "wides": 0,
              "noBalls": 1,
              "fantasyPts": 66
            },
            {
              "id": "1527595-bw-0-4",
              "name": "Sufiyan Muqeem",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 23,
              "wickets": 1,
              "econ": 5.75,
              "dots": 12,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1527595-bw-0-5",
              "name": "MG Bracewell",
              "overs": "1.0",
              "ballsBowled": 6,
              "maidens": 0,
              "runs": 11,
              "wickets": 0,
              "econ": 11.0,
              "dots": 1,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "16/1",
              "batter": "Maaz Sadaqat",
              "over": "1.2"
            },
            {
              "wicket": 2,
              "score": "51/2",
              "batter": "M Labuschagne",
              "over": "4.4"
            },
            {
              "wicket": 3,
              "score": "71/3",
              "batter": "Usman Khan",
              "over": "6.3"
            },
            {
              "wicket": 4,
              "score": "72/4",
              "batter": "Irfan Khan",
              "over": "6.6"
            },
            {
              "wicket": 5,
              "score": "72/5",
              "batter": "GJ Maxwell",
              "over": "7.1"
            },
            {
              "wicket": 6,
              "score": "73/6",
              "batter": "MDKJ Perera",
              "over": "7.5"
            },
            {
              "wicket": 7,
              "score": "90/7",
              "batter": "Hassan Khan",
              "over": "9.5"
            },
            {
              "wicket": 8,
              "score": "108/8",
              "batter": "Hunain Shah",
              "over": "13.5"
            },
            {
              "wicket": 9,
              "score": "123/9",
              "batter": "Saim Ayub",
              "over": "17.1"
            },
            {
              "wicket": 10,
              "score": "129/10",
              "batter": "Akif Javed",
              "over": "17.6"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "M Labuschagne • Maaz Sadaqat",
              "runs": 16,
              "balls": 8
            },
            {
              "wickets": "2",
              "batters": "M Labuschagne • Saim Ayub",
              "runs": 35,
              "balls": 20
            },
            {
              "wickets": "3",
              "batters": "Saim Ayub • Usman Khan",
              "runs": 20,
              "balls": 11
            },
            {
              "wickets": "4",
              "batters": "Irfan Khan • Saim Ayub",
              "runs": 1,
              "balls": 3
            },
            {
              "wickets": "5",
              "batters": "GJ Maxwell • Saim Ayub",
              "runs": 0,
              "balls": 1
            },
            {
              "wickets": "6",
              "batters": "MDKJ Perera • Saim Ayub",
              "runs": 1,
              "balls": 4
            },
            {
              "wickets": "7",
              "batters": "Hassan Khan • Saim Ayub",
              "runs": 17,
              "balls": 12
            },
            {
              "wickets": "8",
              "batters": "Hunain Shah • Saim Ayub",
              "runs": 18,
              "balls": 24
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 12,
              "wickets": 0,
              "cumulative": 12
            },
            {
              "over": 2,
              "runs": 9,
              "wickets": 1,
              "cumulative": 21
            },
            {
              "over": 3,
              "runs": 9,
              "wickets": 0,
              "cumulative": 30
            },
            {
              "over": 4,
              "runs": 10,
              "wickets": 0,
              "cumulative": 40
            },
            {
              "over": 5,
              "runs": 16,
              "wickets": 1,
              "cumulative": 56
            },
            {
              "over": 6,
              "runs": 13,
              "wickets": 0,
              "cumulative": 69
            },
            {
              "over": 7,
              "runs": 3,
              "wickets": 2,
              "cumulative": 72
            },
            {
              "over": 8,
              "runs": 5,
              "wickets": 2,
              "cumulative": 77
            },
            {
              "over": 9,
              "runs": 10,
              "wickets": 0,
              "cumulative": 87
            },
            {
              "over": 10,
              "runs": 3,
              "wickets": 1,
              "cumulative": 90
            },
            {
              "over": 11,
              "runs": 3,
              "wickets": 0,
              "cumulative": 93
            },
            {
              "over": 12,
              "runs": 3,
              "wickets": 0,
              "cumulative": 96
            },
            {
              "over": 13,
              "runs": 11,
              "wickets": 0,
              "cumulative": 107
            },
            {
              "over": 14,
              "runs": 1,
              "wickets": 1,
              "cumulative": 108
            },
            {
              "over": 15,
              "runs": 7,
              "wickets": 0,
              "cumulative": 115
            },
            {
              "over": 16,
              "runs": 3,
              "wickets": 0,
              "cumulative": 118
            },
            {
              "over": 17,
              "runs": 4,
              "wickets": 0,
              "cumulative": 122
            },
            {
              "over": 18,
              "runs": 7,
              "wickets": 2,
              "cumulative": 129
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 69,
              "wickets": 2
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 46,
              "wickets": 6
            },
            {
              "name": "Death",
              "overs": "16–18",
              "runs": 14,
              "wickets": 2
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 21,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 32,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 25,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 28,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 23,
              "pct": 18
            }
          ]
        }
      ],
      "mvp": {
        "name": "AM Hardie",
        "team": "PZA",
        "summary": "56* (39) • SR 143.6",
        "points": 98
      }
    },
    "commentary": [
      {
        "id": "1527595-i1-o16-d1",
        "stamp": "15.2",
        "overNumber": 16,
        "badge": "4",
        "tone": "cyan",
        "title": "Hunain Shah to Farhan Yousaf — FOUR!",
        "text": "Farhan Yousaf finds the boundary off Hunain Shah! PZA now 130/5.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1527595-i1-w5",
        "stamp": "14.5",
        "overNumber": 15,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! Abdul Samad — c GJ Maxwell b Mohammad Ali",
        "text": "Mohammad Ali breaks through! PZA 125/5 (14.5 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1527595-i1-o15-d2",
        "stamp": "14.3",
        "overNumber": 15,
        "badge": "4",
        "tone": "cyan",
        "title": "Mohammad Ali to Abdul Samad — FOUR!",
        "text": "Abdul Samad finds the boundary off Mohammad Ali! PZA now 125/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1527595-i1-o15-d1",
        "stamp": "14.2",
        "overNumber": 15,
        "badge": "6",
        "tone": "emerald",
        "title": "Mohammad Ali to Abdul Samad — SIX!",
        "text": "Abdul Samad finds the boundary off Mohammad Ali! PZA now 121/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1527595-i1-o13-d4",
        "stamp": "12.5",
        "overNumber": 13,
        "badge": "4",
        "tone": "cyan",
        "title": "Mohammad Ali to AM Hardie — FOUR!",
        "text": "AM Hardie finds the boundary off Mohammad Ali! PZA now 110/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1527595-i1-o12-d5",
        "stamp": "11.6",
        "overNumber": 12,
        "badge": "6",
        "tone": "emerald",
        "title": "Saim Ayub to Abdul Samad — SIX!",
        "text": "Abdul Samad finds the boundary off Saim Ayub! PZA now 102/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1527595-i1-o12-d0",
        "stamp": "11.1",
        "overNumber": 12,
        "badge": "4",
        "tone": "cyan",
        "title": "Saim Ayub to AM Hardie — FOUR!",
        "text": "AM Hardie finds the boundary off Saim Ayub! PZA now 93/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1527595-i1-o11-d2",
        "stamp": "10.3",
        "overNumber": 11,
        "badge": "4",
        "tone": "cyan",
        "title": "Hassan Khan to Abdul Samad — FOUR!",
        "text": "Abdul Samad finds the boundary off Hassan Khan! PZA now 85/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1527595-i1-o10-d2",
        "stamp": "9.3",
        "overNumber": 10,
        "badge": "4",
        "tone": "cyan",
        "title": "Akif Javed to Abdul Samad — FOUR!",
        "text": "Abdul Samad finds the boundary off Akif Javed! PZA now 78/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1527595-i1-o9-d4",
        "stamp": "8.5",
        "overNumber": 9,
        "badge": "6",
        "tone": "emerald",
        "title": "Hassan Khan to Abdul Samad — SIX!",
        "text": "Abdul Samad finds the boundary off Hassan Khan! PZA now 73/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1527595-i1-o8-d4",
        "stamp": "7.5",
        "overNumber": 8,
        "badge": "6",
        "tone": "emerald",
        "title": "Akif Javed to Abdul Samad — SIX!",
        "text": "Abdul Samad finds the boundary off Akif Javed! PZA now 64/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1527595-i1-o6-d6",
        "stamp": "5.6",
        "overNumber": 6,
        "badge": "4",
        "tone": "cyan",
        "title": "Hunain Shah to AM Hardie — FOUR!",
        "text": "AM Hardie finds the boundary off Hunain Shah! PZA now 53/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1527595-i1-o6-d5",
        "stamp": "5.5",
        "overNumber": 6,
        "badge": "4",
        "tone": "cyan",
        "title": "Hunain Shah to AM Hardie — FOUR!",
        "text": "AM Hardie finds the boundary off Hunain Shah! PZA now 49/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1527595-i1-o6-d2",
        "stamp": "5.2",
        "overNumber": 6,
        "badge": "4",
        "tone": "cyan",
        "title": "Hunain Shah to AM Hardie — FOUR!",
        "text": "AM Hardie finds the boundary off Hunain Shah! PZA now 45/4.",
        "category": "boundary",
        "team": "B"
      }
    ],
    "gender": "men"
  },
  {
    "id": "cricsheet-1527594",
    "sport": "cricket",
    "leagueId": "psl",
    "leagueName": "Pakistan Super League",
    "leagueShort": "PSL",
    "isInternational": false,
    "source": "cricsheet",
    "status": "FT",
    "startTimeIso": "2026-05-01T14:00:00Z",
    "title": "Islamabad United vs Hyderabad Kingsmen — Pakistan Super League (Eliminator)",
    "shortScoreA": "184/7",
    "subScoreA": "(20.0 ov)",
    "shortScoreB": "186/5",
    "subScoreB": "(20.0 ov)",
    "statusLine": "Hyderabad Kingsmen won by 2 runs • 2026-05-01 (Cricsheet Verified)",
    "bubbleTicker": "IUN 184/7 vs HKI 186/5",
    "bubbleDetail": "Hyderabad Kingsmen won by 2 runs",
    "teamA": {
      "code": "IUN",
      "name": "Islamabad United",
      "shortName": "Islamabad United",
      "color": "#ef4444",
      "accent": "#06b6d4",
      "form": [
        "L",
        "W",
        "L",
        "W",
        "L"
      ]
    },
    "teamB": {
      "code": "HKI",
      "name": "Hyderabad Kingsmen",
      "shortName": "Hyderabad Kingsmen",
      "color": "#3b82f6",
      "accent": "#8b5cf6",
      "form": [
        "W",
        "W",
        "L",
        "W",
        "W"
      ]
    },
    "winProbA": 0,
    "winProbB": 100,
    "winProbTimeline": [
      {
        "label": "Start",
        "a": 50,
        "b": 50
      },
      {
        "label": "1 ov",
        "a": 52,
        "b": 48
      },
      {
        "label": "4 ov",
        "a": 37,
        "b": 63
      },
      {
        "label": "7 ov",
        "a": 42,
        "b": 58
      },
      {
        "label": "10 ov",
        "a": 43,
        "b": 57
      },
      {
        "label": "13 ov",
        "a": 48,
        "b": 52
      },
      {
        "label": "16 ov",
        "a": 49,
        "b": 51
      },
      {
        "label": "19 ov",
        "a": 56,
        "b": 44
      },
      {
        "label": "FT",
        "a": 0,
        "b": 100
      }
    ],
    "h2h": {
      "played": 0,
      "teamAWins": 0,
      "teamBWins": 1,
      "draws": 0,
      "recent": [
        "Cricsheet #1527594 (2026-05-01)"
      ]
    },
    "meta": {
      "venue": "Gaddafi Stadium, Lahore",
      "city": "Lahore",
      "weather": "Played 2026-05-01",
      "temp": "Archive",
      "toss": "IUN won toss, chose to Field",
      "officials": "Umpires: Ahsan Raza, Sharfuddoula • TV: Asif Yaqoob",
      "broadcast": [
        "Cricsheet Official Data"
      ],
      "stage": "Eliminator",
      "series": "Pakistan Super League"
    },
    "news": [
      "Verified ball-by-ball archive imported from Cricsheet (#1527594).",
      "Player of the Match: Hunain Shah (2/37 (4.0 ov)).",
      "Result: Hyderabad Kingsmen won by 2 runs at Gaddafi Stadium, Lahore."
    ],
    "cricket": {
      "format": "T20",
      "totalOvers": 20,
      "target": 187,
      "equation": "Hyderabad Kingsmen won by 2 runs",
      "crr": 9.2,
      "currentOverBalls": [
        "W"
      ],
      "battingTeam": "A",
      "innings": [
        {
          "teamCode": "IUN",
          "teamName": "Islamabad United",
          "label": "IUN 2nd Innings",
          "runs": 184,
          "wickets": 7,
          "overs": "20.0",
          "ballsFaced": 120,
          "runRate": 9.2,
          "extras": {
            "total": 6,
            "b": 1,
            "lb": 1,
            "w": 4,
            "nb": 0,
            "p": 0
          },
          "batters": [
            {
              "id": "1527594-b-1-0",
              "name": "DP Conway",
              "role": "Batter",
              "dismissal": "lbw b Saim Ayub",
              "runs": 30,
              "balls": 25,
              "fours": 3,
              "sixes": 1,
              "sr": 120.0,
              "isOut": true,
              "fantasyPts": 39
            },
            {
              "id": "1527594-b-1-1",
              "name": "Sameer Minhas",
              "role": "Batter",
              "dismissal": "c M Labuschagne b Akif Javed",
              "runs": 6,
              "balls": 4,
              "fours": 0,
              "sixes": 1,
              "sr": 150.0,
              "isOut": true,
              "fantasyPts": 8
            },
            {
              "id": "1527594-b-1-2",
              "name": "Mohsin Riaz",
              "role": "Batter",
              "dismissal": "c Irfan Khan b Mohammad Ali",
              "runs": 5,
              "balls": 4,
              "fours": 1,
              "sixes": 0,
              "sr": 125.0,
              "isOut": true,
              "fantasyPts": 6
            },
            {
              "id": "1527594-b-1-3",
              "name": "Shadab Khan",
              "role": "Batter",
              "dismissal": "c Irfan Khan b Hassan Khan",
              "runs": 22,
              "balls": 24,
              "fours": 1,
              "sixes": 0,
              "sr": 91.7,
              "isOut": true,
              "fantasyPts": 23
            },
            {
              "id": "1527594-b-1-4",
              "name": "MS Chapman",
              "role": "Batter",
              "dismissal": "c MDKJ Perera b Hunain Shah",
              "runs": 43,
              "balls": 26,
              "fours": 5,
              "sixes": 2,
              "sr": 165.4,
              "isOut": true,
              "fantasyPts": 56
            },
            {
              "id": "1527594-b-1-5",
              "name": "Haider Ali",
              "role": "Batter",
              "dismissal": "c GJ Maxwell b Mohammad Ali",
              "runs": 31,
              "balls": 16,
              "fours": 2,
              "sixes": 2,
              "sr": 193.8,
              "isOut": true,
              "fantasyPts": 41
            },
            {
              "id": "1527594-b-1-6",
              "name": "Faheem Ashraf",
              "role": "Batter",
              "dismissal": "c Hassan Khan b Hunain Shah",
              "runs": 19,
              "balls": 11,
              "fours": 0,
              "sixes": 2,
              "sr": 172.7,
              "isOut": true,
              "fantasyPts": 23
            },
            {
              "id": "1527594-b-1-7",
              "name": "CJ Green *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 21,
              "balls": 9,
              "fours": 3,
              "sixes": 1,
              "sr": 233.3,
              "isOut": false,
              "fantasyPts": 26
            },
            {
              "id": "1527594-b-1-8",
              "name": "Imad Wasim *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 1,
              "balls": 1,
              "fours": 0,
              "sixes": 0,
              "sr": 100.0,
              "isOut": false,
              "fantasyPts": 1
            }
          ],
          "didNotBat": [
            "Salman Mirza",
            "RJ Gleeson"
          ],
          "bowlers": [
            {
              "id": "1527594-bw-1-0",
              "name": "Mohammad Ali",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 44,
              "wickets": 2,
              "econ": 11.0,
              "dots": 7,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 50
            },
            {
              "id": "1527594-bw-1-1",
              "name": "Akif Javed",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 39,
              "wickets": 1,
              "econ": 9.75,
              "dots": 8,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1527594-bw-1-2",
              "name": "Hunain Shah",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 37,
              "wickets": 2,
              "econ": 9.25,
              "dots": 5,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 50
            },
            {
              "id": "1527594-bw-1-3",
              "name": "Hassan Khan",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 31,
              "wickets": 1,
              "econ": 7.75,
              "dots": 7,
              "wides": 2,
              "noBalls": 0,
              "fantasyPts": 25
            },
            {
              "id": "1527594-bw-1-4",
              "name": "Saim Ayub",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 31,
              "wickets": 1,
              "econ": 7.75,
              "dots": 5,
              "wides": 2,
              "noBalls": 0,
              "fantasyPts": 25
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "8/1",
              "batter": "Sameer Minhas",
              "over": "1.2"
            },
            {
              "wicket": 2,
              "score": "15/2",
              "batter": "Mohsin Riaz",
              "over": "2.2"
            },
            {
              "wicket": 3,
              "score": "57/3",
              "batter": "DP Conway",
              "over": "7.6"
            },
            {
              "wicket": 4,
              "score": "68/4",
              "batter": "Shadab Khan",
              "over": "10.1"
            },
            {
              "wicket": 5,
              "score": "132/5",
              "batter": "Haider Ali",
              "over": "15.4"
            },
            {
              "wicket": 6,
              "score": "153/6",
              "batter": "MS Chapman",
              "over": "17.3"
            },
            {
              "wicket": 7,
              "score": "182/7",
              "batter": "Faheem Ashraf",
              "over": "19.4"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "DP Conway • Sameer Minhas",
              "runs": 8,
              "balls": 8
            },
            {
              "wickets": "2",
              "batters": "DP Conway • Mohsin Riaz",
              "runs": 7,
              "balls": 6
            },
            {
              "wickets": "3",
              "batters": "DP Conway • Shadab Khan",
              "runs": 42,
              "balls": 34
            },
            {
              "wickets": "4",
              "batters": "MS Chapman • Shadab Khan",
              "runs": 11,
              "balls": 13
            },
            {
              "wickets": "5",
              "batters": "Haider Ali • MS Chapman",
              "runs": 64,
              "balls": 33
            },
            {
              "wickets": "6",
              "batters": "Faheem Ashraf • MS Chapman",
              "runs": 21,
              "balls": 11
            },
            {
              "wickets": "7",
              "batters": "CJ Green • Faheem Ashraf",
              "runs": 29,
              "balls": 13
            },
            {
              "wickets": "8*",
              "batters": "CJ Green • Imad Wasim",
              "runs": 2,
              "balls": 2
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 7,
              "wickets": 0,
              "cumulative": 7
            },
            {
              "over": 2,
              "runs": 7,
              "wickets": 1,
              "cumulative": 14
            },
            {
              "over": 3,
              "runs": 8,
              "wickets": 1,
              "cumulative": 22
            },
            {
              "over": 4,
              "runs": 3,
              "wickets": 0,
              "cumulative": 25
            },
            {
              "over": 5,
              "runs": 5,
              "wickets": 0,
              "cumulative": 30
            },
            {
              "over": 6,
              "runs": 16,
              "wickets": 0,
              "cumulative": 46
            },
            {
              "over": 7,
              "runs": 5,
              "wickets": 0,
              "cumulative": 51
            },
            {
              "over": 8,
              "runs": 6,
              "wickets": 1,
              "cumulative": 57
            },
            {
              "over": 9,
              "runs": 5,
              "wickets": 0,
              "cumulative": 62
            },
            {
              "over": 10,
              "runs": 6,
              "wickets": 0,
              "cumulative": 68
            },
            {
              "over": 11,
              "runs": 7,
              "wickets": 1,
              "cumulative": 75
            },
            {
              "over": 12,
              "runs": 5,
              "wickets": 0,
              "cumulative": 80
            },
            {
              "over": 13,
              "runs": 17,
              "wickets": 0,
              "cumulative": 97
            },
            {
              "over": 14,
              "runs": 15,
              "wickets": 0,
              "cumulative": 112
            },
            {
              "over": 15,
              "runs": 14,
              "wickets": 0,
              "cumulative": 126
            },
            {
              "over": 16,
              "runs": 7,
              "wickets": 1,
              "cumulative": 133
            },
            {
              "over": 17,
              "runs": 13,
              "wickets": 0,
              "cumulative": 146
            },
            {
              "over": 18,
              "runs": 13,
              "wickets": 1,
              "cumulative": 159
            },
            {
              "over": 19,
              "runs": 22,
              "wickets": 0,
              "cumulative": 181
            },
            {
              "over": 20,
              "runs": 3,
              "wickets": 1,
              "cumulative": 184
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 46,
              "wickets": 2
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 80,
              "wickets": 2
            },
            {
              "name": "Death",
              "overs": "16–20",
              "runs": 58,
              "wickets": 3
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 29,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 46,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 35,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 40,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 33,
              "pct": 18
            }
          ]
        },
        {
          "teamCode": "HKI",
          "teamName": "Hyderabad Kingsmen",
          "label": "HKI 1st Innings",
          "runs": 186,
          "wickets": 5,
          "overs": "20.0",
          "ballsFaced": 120,
          "runRate": 9.3,
          "extras": {
            "total": 8,
            "b": 1,
            "lb": 2,
            "w": 5,
            "nb": 0,
            "p": 0
          },
          "batters": [
            {
              "id": "1527594-b-0-0",
              "name": "Maaz Sadaqat",
              "role": "Batter",
              "dismissal": "c Salman Mirza b RJ Gleeson",
              "runs": 0,
              "balls": 4,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            },
            {
              "id": "1527594-b-0-1",
              "name": "M Labuschagne",
              "role": "Batter",
              "dismissal": "c CJ Green b Imad Wasim",
              "runs": 39,
              "balls": 32,
              "fours": 4,
              "sixes": 1,
              "sr": 121.9,
              "isOut": true,
              "fantasyPts": 49
            },
            {
              "id": "1527594-b-0-2",
              "name": "Saim Ayub",
              "role": "Batter",
              "dismissal": "c MS Chapman b CJ Green",
              "runs": 38,
              "balls": 27,
              "fours": 7,
              "sixes": 0,
              "sr": 140.7,
              "isOut": true,
              "fantasyPts": 49
            },
            {
              "id": "1527594-b-0-3",
              "name": "GJ Maxwell",
              "role": "Batter",
              "dismissal": "c Salman Mirza b Imad Wasim",
              "runs": 3,
              "balls": 6,
              "fours": 0,
              "sixes": 0,
              "sr": 50.0,
              "isOut": true,
              "fantasyPts": 3
            },
            {
              "id": "1527594-b-0-4",
              "name": "Usman Khan *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 61,
              "balls": 30,
              "fours": 10,
              "sixes": 0,
              "sr": 203.3,
              "isOut": false,
              "fantasyPts": 79
            },
            {
              "id": "1527594-b-0-5",
              "name": "MDKJ Perera",
              "role": "Batter",
              "dismissal": "c Mohsin Riaz b Faheem Ashraf",
              "runs": 37,
              "balls": 21,
              "fours": 4,
              "sixes": 2,
              "sr": 176.2,
              "isOut": true,
              "fantasyPts": 49
            }
          ],
          "didNotBat": [
            "Irfan Khan",
            "Hassan Khan",
            "Hunain Shah",
            "Mohammad Ali",
            "Akif Javed"
          ],
          "bowlers": [
            {
              "id": "1527594-bw-0-0",
              "name": "RJ Gleeson",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 40,
              "wickets": 1,
              "econ": 10.0,
              "dots": 7,
              "wides": 3,
              "noBalls": 0,
              "fantasyPts": 25
            },
            {
              "id": "1527594-bw-0-1",
              "name": "Salman Mirza",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 42,
              "wickets": 0,
              "econ": 10.5,
              "dots": 7,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1527594-bw-0-2",
              "name": "CJ Green",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 19,
              "wickets": 1,
              "econ": 6.33,
              "dots": 6,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 25
            },
            {
              "id": "1527594-bw-0-3",
              "name": "Faheem Ashraf",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 43,
              "wickets": 1,
              "econ": 10.75,
              "dots": 7,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 25
            },
            {
              "id": "1527594-bw-0-4",
              "name": "Shadab Khan",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 23,
              "wickets": 0,
              "econ": 7.67,
              "dots": 7,
              "wides": 2,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1527594-bw-0-5",
              "name": "Imad Wasim",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 16,
              "wickets": 2,
              "econ": 8.0,
              "dots": 4,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 50
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "1/1",
              "batter": "Maaz Sadaqat",
              "over": "0.4"
            },
            {
              "wicket": 2,
              "score": "71/2",
              "batter": "Saim Ayub",
              "over": "9.2"
            },
            {
              "wicket": 3,
              "score": "84/3",
              "batter": "M Labuschagne",
              "over": "11.2"
            },
            {
              "wicket": 4,
              "score": "85/4",
              "batter": "GJ Maxwell",
              "over": "11.4"
            },
            {
              "wicket": 5,
              "score": "186/5",
              "batter": "MDKJ Perera",
              "over": "19.6"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "M Labuschagne • Maaz Sadaqat",
              "runs": 1,
              "balls": 4
            },
            {
              "wickets": "2",
              "batters": "M Labuschagne • Saim Ayub",
              "runs": 70,
              "balls": 52
            },
            {
              "wickets": "3",
              "batters": "GJ Maxwell • M Labuschagne",
              "runs": 13,
              "balls": 12
            },
            {
              "wickets": "4",
              "batters": "GJ Maxwell • Usman Khan",
              "runs": 1,
              "balls": 2
            },
            {
              "wickets": "5",
              "batters": "MDKJ Perera • Usman Khan",
              "runs": 101,
              "balls": 50
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 5,
              "wickets": 1,
              "cumulative": 5
            },
            {
              "over": 2,
              "runs": 9,
              "wickets": 0,
              "cumulative": 14
            },
            {
              "over": 3,
              "runs": 12,
              "wickets": 0,
              "cumulative": 26
            },
            {
              "over": 4,
              "runs": 10,
              "wickets": 0,
              "cumulative": 36
            },
            {
              "over": 5,
              "runs": 6,
              "wickets": 0,
              "cumulative": 42
            },
            {
              "over": 6,
              "runs": 12,
              "wickets": 0,
              "cumulative": 54
            },
            {
              "over": 7,
              "runs": 4,
              "wickets": 0,
              "cumulative": 58
            },
            {
              "over": 8,
              "runs": 5,
              "wickets": 0,
              "cumulative": 63
            },
            {
              "over": 9,
              "runs": 7,
              "wickets": 0,
              "cumulative": 70
            },
            {
              "over": 10,
              "runs": 4,
              "wickets": 1,
              "cumulative": 74
            },
            {
              "over": 11,
              "runs": 10,
              "wickets": 0,
              "cumulative": 84
            },
            {
              "over": 12,
              "runs": 3,
              "wickets": 2,
              "cumulative": 87
            },
            {
              "over": 13,
              "runs": 12,
              "wickets": 0,
              "cumulative": 99
            },
            {
              "over": 14,
              "runs": 13,
              "wickets": 0,
              "cumulative": 112
            },
            {
              "over": 15,
              "runs": 9,
              "wickets": 0,
              "cumulative": 121
            },
            {
              "over": 16,
              "runs": 9,
              "wickets": 0,
              "cumulative": 130
            },
            {
              "over": 17,
              "runs": 18,
              "wickets": 0,
              "cumulative": 148
            },
            {
              "over": 18,
              "runs": 13,
              "wickets": 0,
              "cumulative": 161
            },
            {
              "over": 19,
              "runs": 15,
              "wickets": 0,
              "cumulative": 176
            },
            {
              "over": 20,
              "runs": 10,
              "wickets": 1,
              "cumulative": 186
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 54,
              "wickets": 1
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 67,
              "wickets": 3
            },
            {
              "name": "Death",
              "overs": "16–20",
              "runs": 65,
              "wickets": 1
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 30,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 46,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 35,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 41,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 33,
              "pct": 18
            }
          ]
        }
      ],
      "mvp": {
        "name": "Hunain Shah",
        "team": "IUN",
        "summary": "2/37 (4.0 ov)",
        "points": 98
      }
    },
    "commentary": [
      {
        "id": "1527594-i1-w7",
        "stamp": "19.4",
        "overNumber": 20,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! Faheem Ashraf — c Hassan Khan b Hunain Shah",
        "text": "Hunain Shah breaks through! IUN 182/7 (19.4 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1527594-i1-o19-d5",
        "stamp": "18.6",
        "overNumber": 19,
        "badge": "6",
        "tone": "emerald",
        "title": "Mohammad Ali to Faheem Ashraf — SIX!",
        "text": "Faheem Ashraf finds the boundary off Mohammad Ali! IUN now 181/6.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1527594-i1-o19-d3",
        "stamp": "18.4",
        "overNumber": 19,
        "badge": "6",
        "tone": "emerald",
        "title": "Mohammad Ali to CJ Green — SIX!",
        "text": "CJ Green finds the boundary off Mohammad Ali! IUN now 174/6.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1527594-i1-o19-d2",
        "stamp": "18.3",
        "overNumber": 19,
        "badge": "4",
        "tone": "cyan",
        "title": "Mohammad Ali to CJ Green — FOUR!",
        "text": "CJ Green finds the boundary off Mohammad Ali! IUN now 168/6.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1527594-i1-o19-d1",
        "stamp": "18.2",
        "overNumber": 19,
        "badge": "4",
        "tone": "cyan",
        "title": "Mohammad Ali to CJ Green — FOUR!",
        "text": "CJ Green finds the boundary off Mohammad Ali! IUN now 164/6.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1527594-i1-o18-d3",
        "stamp": "17.4",
        "overNumber": 18,
        "badge": "4",
        "tone": "cyan",
        "title": "Hunain Shah to CJ Green — FOUR!",
        "text": "CJ Green finds the boundary off Hunain Shah! IUN now 157/6.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1527594-i1-w6",
        "stamp": "17.3",
        "overNumber": 18,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! MS Chapman — c MDKJ Perera b Hunain Shah",
        "text": "Hunain Shah breaks through! IUN 153/6 (17.3 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1527594-i1-o18-d1",
        "stamp": "17.2",
        "overNumber": 18,
        "badge": "6",
        "tone": "emerald",
        "title": "Hunain Shah to MS Chapman — SIX!",
        "text": "MS Chapman finds the boundary off Hunain Shah! IUN now 153/5.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1527594-i1-o17-d4",
        "stamp": "16.5",
        "overNumber": 17,
        "badge": "4",
        "tone": "cyan",
        "title": "Akif Javed to MS Chapman — FOUR!",
        "text": "MS Chapman finds the boundary off Akif Javed! IUN now 146/5.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1527594-i1-o17-d2",
        "stamp": "16.3",
        "overNumber": 17,
        "badge": "6",
        "tone": "emerald",
        "title": "Akif Javed to Faheem Ashraf — SIX!",
        "text": "Faheem Ashraf finds the boundary off Akif Javed! IUN now 141/5.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1527594-i1-w5",
        "stamp": "15.4",
        "overNumber": 16,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! Haider Ali — c GJ Maxwell b Mohammad Ali",
        "text": "Mohammad Ali breaks through! IUN 132/5 (15.4 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1527594-i1-o16-d2",
        "stamp": "15.3",
        "overNumber": 16,
        "badge": "4",
        "tone": "cyan",
        "title": "Mohammad Ali to Haider Ali — FOUR!",
        "text": "Haider Ali finds the boundary off Mohammad Ali! IUN now 132/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1527594-i1-o15-d3",
        "stamp": "14.3",
        "overNumber": 15,
        "badge": "6",
        "tone": "emerald",
        "title": "Hassan Khan to MS Chapman — SIX!",
        "text": "MS Chapman finds the boundary off Hassan Khan! IUN now 123/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1527594-i1-o15-d0",
        "stamp": "14.1",
        "overNumber": 15,
        "badge": "4",
        "tone": "cyan",
        "title": "Hassan Khan to MS Chapman — FOUR!",
        "text": "MS Chapman finds the boundary off Hassan Khan! IUN now 116/4.",
        "category": "boundary",
        "team": "B"
      }
    ],
    "gender": "men"
  },
  {
    "id": "cricsheet-1513703",
    "sport": "cricket",
    "leagueId": "wpl",
    "leagueName": "Women's Premier League",
    "leagueShort": "WPL",
    "isInternational": false,
    "source": "cricsheet",
    "status": "FT",
    "startTimeIso": "2026-02-05T14:00:00Z",
    "title": "RCB vs Delhi Capitals — Women's Premier League (Final)",
    "shortScoreA": "204/4",
    "subScoreA": "(19.4 ov)",
    "shortScoreB": "203/4",
    "subScoreB": "(20.0 ov)",
    "statusLine": "RCB won by 6 wickets • 2026-02-05 (Cricsheet Verified)",
    "bubbleTicker": "RCB 204/4 vs DC 203/4",
    "bubbleDetail": "RCB won by 6 wickets",
    "teamA": {
      "code": "RCB",
      "name": "Royal Challengers Bengaluru",
      "shortName": "RCB",
      "color": "#ef4444",
      "accent": "#06b6d4",
      "form": [
        "W",
        "W",
        "L",
        "W",
        "W"
      ]
    },
    "teamB": {
      "code": "DC",
      "name": "Delhi Capitals",
      "shortName": "Delhi Capitals",
      "color": "#2563eb",
      "accent": "#8b5cf6",
      "form": [
        "L",
        "W",
        "L",
        "W",
        "L"
      ]
    },
    "winProbA": 100,
    "winProbB": 0,
    "winProbTimeline": [
      {
        "label": "Start",
        "a": 50,
        "b": 50
      },
      {
        "label": "1 ov",
        "a": 55,
        "b": 45
      },
      {
        "label": "4 ov",
        "a": 56,
        "b": 44
      },
      {
        "label": "7 ov",
        "a": 49,
        "b": 51
      },
      {
        "label": "10 ov",
        "a": 57,
        "b": 43
      },
      {
        "label": "13 ov",
        "a": 67,
        "b": 33
      },
      {
        "label": "16 ov",
        "a": 74,
        "b": 26
      },
      {
        "label": "19 ov",
        "a": 53,
        "b": 47
      },
      {
        "label": "FT",
        "a": 100,
        "b": 0
      }
    ],
    "h2h": {
      "played": 0,
      "teamAWins": 1,
      "teamBWins": 0,
      "draws": 0,
      "recent": [
        "Cricsheet #1513703 (2026-02-05)"
      ]
    },
    "meta": {
      "venue": "Kotambi Stadium, Vadodara",
      "city": "Vadodara",
      "weather": "Played 2026-02-05",
      "temp": "Archive",
      "toss": "RCB won toss, chose to Field",
      "officials": "Umpires: AS Guha, Gayathri Venugopal • TV: K Kelkar",
      "broadcast": [
        "Cricsheet Official Data"
      ],
      "stage": "Final",
      "series": "Women's Premier League"
    },
    "news": [
      "Verified ball-by-ball archive imported from Cricsheet (#1513703).",
      "Player of the Match: S Mandhana (87 (41) • SR 212.2).",
      "Result: RCB won by 6 wickets at Kotambi Stadium, Vadodara."
    ],
    "cricket": {
      "format": "T20",
      "totalOvers": 20,
      "target": 204,
      "equation": "RCB won by 6 wickets",
      "crr": 10.37,
      "currentOverBalls": [
        "2"
      ],
      "battingTeam": "A",
      "innings": [
        {
          "teamCode": "RCB",
          "teamName": "Royal Challengers Bengaluru",
          "label": "RCB 2nd Innings",
          "runs": 204,
          "wickets": 4,
          "overs": "19.4",
          "ballsFaced": 118,
          "runRate": 10.37,
          "extras": {
            "total": 4,
            "b": 2,
            "lb": 0,
            "w": 2,
            "nb": 0,
            "p": 0
          },
          "batters": [
            {
              "id": "1513703-b-1-0",
              "name": "GM Harris",
              "role": "Batter",
              "dismissal": "b CA Henry",
              "runs": 9,
              "balls": 7,
              "fours": 2,
              "sixes": 0,
              "sr": 128.6,
              "isOut": true,
              "fantasyPts": 11
            },
            {
              "id": "1513703-b-1-1",
              "name": "S Mandhana",
              "role": "Batter",
              "dismissal": "b CA Henry",
              "runs": 87,
              "balls": 41,
              "fours": 12,
              "sixes": 3,
              "sr": 212.2,
              "isOut": true,
              "fantasyPts": 113
            },
            {
              "id": "1513703-b-1-2",
              "name": "G Voll",
              "role": "Batter",
              "dismissal": "c Shafali Verma b M Mani",
              "runs": 79,
              "balls": 54,
              "fours": 14,
              "sixes": 0,
              "sr": 146.3,
              "isOut": true,
              "fantasyPts": 101
            },
            {
              "id": "1513703-b-1-3",
              "name": "RM Ghosh",
              "role": "Batter",
              "dismissal": "c M Mani b NSS Sharma",
              "runs": 6,
              "balls": 6,
              "fours": 1,
              "sixes": 0,
              "sr": 100.0,
              "isOut": true,
              "fantasyPts": 7
            },
            {
              "id": "1513703-b-1-4",
              "name": "N de Klerk *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 7,
              "balls": 5,
              "fours": 1,
              "sixes": 0,
              "sr": 140.0,
              "isOut": false,
              "fantasyPts": 8
            },
            {
              "id": "1513703-b-1-5",
              "name": "RP Yadav *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 12,
              "balls": 5,
              "fours": 2,
              "sixes": 0,
              "sr": 240.0,
              "isOut": false,
              "fantasyPts": 14
            }
          ],
          "didNotBat": [
            "P Vastrakar",
            "A Reddy",
            "SR Patil",
            "LK Bell",
            "SG Satghare"
          ],
          "bowlers": [
            {
              "id": "1513703-bw-1-0",
              "name": "M Kapp",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 38,
              "wickets": 0,
              "econ": 9.5,
              "dots": 10,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 4
            },
            {
              "id": "1513703-bw-1-1",
              "name": "CA Henry",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 34,
              "wickets": 2,
              "econ": 8.5,
              "dots": 9,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 54
            },
            {
              "id": "1513703-bw-1-2",
              "name": "NSS Sharma",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 41,
              "wickets": 1,
              "econ": 10.25,
              "dots": 8,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1513703-bw-1-3",
              "name": "N Shree Charani",
              "overs": "3.4",
              "ballsBowled": 22,
              "maidens": 0,
              "runs": 46,
              "wickets": 0,
              "econ": 12.55,
              "dots": 2,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1513703-bw-1-4",
              "name": "Shafali Verma",
              "overs": "1.0",
              "ballsBowled": 6,
              "maidens": 0,
              "runs": 9,
              "wickets": 0,
              "econ": 9.0,
              "dots": 0,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1513703-bw-1-5",
              "name": "M Mani",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 19,
              "wickets": 1,
              "econ": 9.5,
              "dots": 1,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 25
            },
            {
              "id": "1513703-bw-1-6",
              "name": "S Rana",
              "overs": "1.0",
              "ballsBowled": 6,
              "maidens": 0,
              "runs": 15,
              "wickets": 0,
              "econ": 15.0,
              "dots": 0,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "9/1",
              "batter": "GM Harris",
              "over": "1.1"
            },
            {
              "wicket": 2,
              "score": "174/2",
              "batter": "G Voll",
              "over": "16.3"
            },
            {
              "wicket": 3,
              "score": "181/3",
              "batter": "RM Ghosh",
              "over": "17.4"
            },
            {
              "wicket": 4,
              "score": "191/4",
              "batter": "S Mandhana",
              "over": "18.4"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "GM Harris • S Mandhana",
              "runs": 9,
              "balls": 7
            },
            {
              "wickets": "2",
              "batters": "G Voll • S Mandhana",
              "runs": 165,
              "balls": 92
            },
            {
              "wickets": "3",
              "batters": "RM Ghosh • S Mandhana",
              "runs": 7,
              "balls": 7
            },
            {
              "wickets": "4",
              "batters": "N de Klerk • S Mandhana",
              "runs": 10,
              "balls": 6
            },
            {
              "wickets": "5*",
              "batters": "N de Klerk • RP Yadav",
              "runs": 13,
              "balls": 6
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 9,
              "wickets": 0,
              "cumulative": 9
            },
            {
              "over": 2,
              "runs": 8,
              "wickets": 1,
              "cumulative": 17
            },
            {
              "over": 3,
              "runs": 8,
              "wickets": 0,
              "cumulative": 25
            },
            {
              "over": 4,
              "runs": 9,
              "wickets": 0,
              "cumulative": 34
            },
            {
              "over": 5,
              "runs": 9,
              "wickets": 0,
              "cumulative": 43
            },
            {
              "over": 6,
              "runs": 16,
              "wickets": 0,
              "cumulative": 59
            },
            {
              "over": 7,
              "runs": 12,
              "wickets": 0,
              "cumulative": 71
            },
            {
              "over": 8,
              "runs": 9,
              "wickets": 0,
              "cumulative": 80
            },
            {
              "over": 9,
              "runs": 11,
              "wickets": 0,
              "cumulative": 91
            },
            {
              "over": 10,
              "runs": 9,
              "wickets": 0,
              "cumulative": 100
            },
            {
              "over": 11,
              "runs": 9,
              "wickets": 0,
              "cumulative": 109
            },
            {
              "over": 12,
              "runs": 15,
              "wickets": 0,
              "cumulative": 124
            },
            {
              "over": 13,
              "runs": 11,
              "wickets": 0,
              "cumulative": 135
            },
            {
              "over": 14,
              "runs": 15,
              "wickets": 0,
              "cumulative": 150
            },
            {
              "over": 15,
              "runs": 12,
              "wickets": 0,
              "cumulative": 162
            },
            {
              "over": 16,
              "runs": 7,
              "wickets": 0,
              "cumulative": 169
            },
            {
              "over": 17,
              "runs": 8,
              "wickets": 1,
              "cumulative": 177
            },
            {
              "over": 18,
              "runs": 9,
              "wickets": 1,
              "cumulative": 186
            },
            {
              "over": 19,
              "runs": 8,
              "wickets": 1,
              "cumulative": 194
            },
            {
              "over": 20,
              "runs": 10,
              "wickets": 0,
              "cumulative": 204
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 59,
              "wickets": 1
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 103,
              "wickets": 0
            },
            {
              "name": "Death",
              "overs": "16–20",
              "runs": 42,
              "wickets": 3
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 33,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 51,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 39,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 45,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 37,
              "pct": 18
            }
          ]
        },
        {
          "teamCode": "DC",
          "teamName": "Delhi Capitals",
          "label": "DC 1st Innings",
          "runs": 203,
          "wickets": 4,
          "overs": "20.0",
          "ballsFaced": 120,
          "runRate": 10.15,
          "extras": {
            "total": 10,
            "b": 0,
            "lb": 0,
            "w": 10,
            "nb": 0,
            "p": 0
          },
          "batters": [
            {
              "id": "1513703-b-0-0",
              "name": "L Lee",
              "role": "Batter",
              "dismissal": "c GM Harris b N de Klerk",
              "runs": 37,
              "balls": 30,
              "fours": 3,
              "sixes": 3,
              "sr": 123.3,
              "isOut": true,
              "fantasyPts": 50
            },
            {
              "id": "1513703-b-0-1",
              "name": "Shafali Verma",
              "role": "Batter",
              "dismissal": "c RM Ghosh b A Reddy",
              "runs": 20,
              "balls": 13,
              "fours": 3,
              "sixes": 0,
              "sr": 153.8,
              "isOut": true,
              "fantasyPts": 23
            },
            {
              "id": "1513703-b-0-2",
              "name": "L Wolvaardt",
              "role": "Batter",
              "dismissal": "run out (RM Ghosh, A Reddy)",
              "runs": 44,
              "balls": 25,
              "fours": 3,
              "sixes": 2,
              "sr": 176.0,
              "isOut": true,
              "fantasyPts": 55
            },
            {
              "id": "1513703-b-0-3",
              "name": "JI Rodrigues",
              "role": "Batter",
              "dismissal": "c N de Klerk b SG Satghare",
              "runs": 57,
              "balls": 37,
              "fours": 8,
              "sixes": 0,
              "sr": 154.1,
              "isOut": true,
              "fantasyPts": 73
            },
            {
              "id": "1513703-b-0-4",
              "name": "CA Henry *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 35,
              "balls": 15,
              "fours": 4,
              "sixes": 2,
              "sr": 233.3,
              "isOut": false,
              "fantasyPts": 47
            }
          ],
          "didNotBat": [
            "M Kapp",
            "NS Prasad",
            "S Rana",
            "M Mani",
            "N Shree Charani",
            "NSS Sharma"
          ],
          "bowlers": [
            {
              "id": "1513703-bw-0-0",
              "name": "LK Bell",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 19,
              "wickets": 0,
              "econ": 4.75,
              "dots": 12,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 4
            },
            {
              "id": "1513703-bw-0-1",
              "name": "SG Satghare",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 46,
              "wickets": 1,
              "econ": 11.5,
              "dots": 7,
              "wides": 7,
              "noBalls": 0,
              "fantasyPts": 25
            },
            {
              "id": "1513703-bw-0-2",
              "name": "A Reddy",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 40,
              "wickets": 1,
              "econ": 10.0,
              "dots": 2,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 25
            },
            {
              "id": "1513703-bw-0-3",
              "name": "SR Patil",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 32,
              "wickets": 0,
              "econ": 16.0,
              "dots": 3,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1513703-bw-0-4",
              "name": "N de Klerk",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 48,
              "wickets": 1,
              "econ": 12.0,
              "dots": 6,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 25
            },
            {
              "id": "1513703-bw-0-5",
              "name": "RP Yadav",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 18,
              "wickets": 0,
              "econ": 9.0,
              "dots": 2,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "49/1",
              "batter": "Shafali Verma",
              "over": "5.5"
            },
            {
              "wicket": 2,
              "score": "72/2",
              "batter": "L Lee",
              "over": "7.3"
            },
            {
              "wicket": 3,
              "score": "148/3",
              "batter": "JI Rodrigues",
              "over": "15.6"
            },
            {
              "wicket": 4,
              "score": "203/4",
              "batter": "L Wolvaardt",
              "over": "19.6"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "L Lee • Shafali Verma",
              "runs": 49,
              "balls": 35
            },
            {
              "wickets": "2",
              "batters": "L Lee • L Wolvaardt",
              "runs": 23,
              "balls": 10
            },
            {
              "wickets": "3",
              "batters": "JI Rodrigues • L Wolvaardt",
              "runs": 76,
              "balls": 51
            },
            {
              "wickets": "4",
              "batters": "CA Henry • L Wolvaardt",
              "runs": 55,
              "balls": 24
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 5,
              "wickets": 0,
              "cumulative": 5
            },
            {
              "over": 2,
              "runs": 3,
              "wickets": 0,
              "cumulative": 8
            },
            {
              "over": 3,
              "runs": 1,
              "wickets": 0,
              "cumulative": 9
            },
            {
              "over": 4,
              "runs": 20,
              "wickets": 0,
              "cumulative": 29
            },
            {
              "over": 5,
              "runs": 7,
              "wickets": 0,
              "cumulative": 36
            },
            {
              "over": 6,
              "runs": 17,
              "wickets": 1,
              "cumulative": 53
            },
            {
              "over": 7,
              "runs": 19,
              "wickets": 0,
              "cumulative": 72
            },
            {
              "over": 8,
              "runs": 2,
              "wickets": 1,
              "cumulative": 74
            },
            {
              "over": 9,
              "runs": 9,
              "wickets": 0,
              "cumulative": 83
            },
            {
              "over": 10,
              "runs": 11,
              "wickets": 0,
              "cumulative": 94
            },
            {
              "over": 11,
              "runs": 6,
              "wickets": 0,
              "cumulative": 100
            },
            {
              "over": 12,
              "runs": 13,
              "wickets": 0,
              "cumulative": 113
            },
            {
              "over": 13,
              "runs": 7,
              "wickets": 0,
              "cumulative": 120
            },
            {
              "over": 14,
              "runs": 9,
              "wickets": 0,
              "cumulative": 129
            },
            {
              "over": 15,
              "runs": 11,
              "wickets": 0,
              "cumulative": 140
            },
            {
              "over": 16,
              "runs": 8,
              "wickets": 1,
              "cumulative": 148
            },
            {
              "over": 17,
              "runs": 6,
              "wickets": 0,
              "cumulative": 154
            },
            {
              "over": 18,
              "runs": 10,
              "wickets": 0,
              "cumulative": 164
            },
            {
              "over": 19,
              "runs": 24,
              "wickets": 0,
              "cumulative": 188
            },
            {
              "over": 20,
              "runs": 15,
              "wickets": 1,
              "cumulative": 203
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 53,
              "wickets": 1
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 87,
              "wickets": 1
            },
            {
              "name": "Death",
              "overs": "16–20",
              "runs": 63,
              "wickets": 2
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 32,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 51,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 39,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 45,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 37,
              "pct": 18
            }
          ]
        }
      ],
      "mvp": {
        "name": "S Mandhana",
        "team": "RCB",
        "summary": "87 (41) • SR 212.2",
        "points": 98
      }
    },
    "commentary": [
      {
        "id": "1513703-i1-o20-d3",
        "stamp": "19.4",
        "overNumber": 20,
        "badge": "4",
        "tone": "cyan",
        "title": "N Shree Charani to RP Yadav — FOUR!",
        "text": "RP Yadav finds the boundary off N Shree Charani! RCB now 204/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1513703-i1-o20-d2",
        "stamp": "19.3",
        "overNumber": 20,
        "badge": "4",
        "tone": "cyan",
        "title": "N Shree Charani to RP Yadav — FOUR!",
        "text": "RP Yadav finds the boundary off N Shree Charani! RCB now 200/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1513703-i1-w4",
        "stamp": "18.4",
        "overNumber": 19,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! S Mandhana — b CA Henry",
        "text": "CA Henry breaks through! RCB 191/4 (18.4 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1513703-i1-o19-d1",
        "stamp": "18.2",
        "overNumber": 19,
        "badge": "4",
        "tone": "cyan",
        "title": "CA Henry to N de Klerk — FOUR!",
        "text": "N de Klerk finds the boundary off CA Henry! RCB now 190/3.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1513703-i1-o18-d5",
        "stamp": "17.6",
        "overNumber": 18,
        "badge": "4",
        "tone": "cyan",
        "title": "NSS Sharma to S Mandhana — FOUR!",
        "text": "S Mandhana finds the boundary off NSS Sharma! RCB now 186/3.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1513703-i1-w3",
        "stamp": "17.4",
        "overNumber": 18,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! RM Ghosh — c M Mani b NSS Sharma",
        "text": "NSS Sharma breaks through! RCB 181/3 (17.4 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1513703-i1-o18-d0",
        "stamp": "17.1",
        "overNumber": 18,
        "badge": "4",
        "tone": "cyan",
        "title": "NSS Sharma to RM Ghosh — FOUR!",
        "text": "RM Ghosh finds the boundary off NSS Sharma! RCB now 181/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1513703-i1-w2",
        "stamp": "16.3",
        "overNumber": 17,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! G Voll — c Shafali Verma b M Mani",
        "text": "M Mani breaks through! RCB 174/2 (16.3 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1513703-i1-o17-d0",
        "stamp": "16.1",
        "overNumber": 17,
        "badge": "4",
        "tone": "cyan",
        "title": "M Mani to S Mandhana — FOUR!",
        "text": "S Mandhana finds the boundary off M Mani! RCB now 173/1.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1513703-i1-o16-d5",
        "stamp": "15.6",
        "overNumber": 16,
        "badge": "4",
        "tone": "cyan",
        "title": "NSS Sharma to G Voll — FOUR!",
        "text": "G Voll finds the boundary off NSS Sharma! RCB now 169/1.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1513703-i1-o15-d4",
        "stamp": "14.5",
        "overNumber": 15,
        "badge": "4",
        "tone": "cyan",
        "title": "M Kapp to S Mandhana — FOUR!",
        "text": "S Mandhana finds the boundary off M Kapp! RCB now 161/1.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1513703-i1-o15-d1",
        "stamp": "14.2",
        "overNumber": 15,
        "badge": "4",
        "tone": "cyan",
        "title": "M Kapp to S Mandhana — FOUR!",
        "text": "S Mandhana finds the boundary off M Kapp! RCB now 155/1.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1513703-i1-o14-d5",
        "stamp": "13.6",
        "overNumber": 14,
        "badge": "4",
        "tone": "cyan",
        "title": "N Shree Charani to S Mandhana — FOUR!",
        "text": "S Mandhana finds the boundary off N Shree Charani! RCB now 150/1.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1513703-i1-o14-d3",
        "stamp": "13.4",
        "overNumber": 14,
        "badge": "4",
        "tone": "cyan",
        "title": "N Shree Charani to G Voll — FOUR!",
        "text": "G Voll finds the boundary off N Shree Charani! RCB now 145/1.",
        "category": "boundary",
        "team": "B"
      }
    ],
    "gender": "women"
  },
  {
    "id": "cricsheet-1513702",
    "sport": "cricket",
    "leagueId": "wpl",
    "leagueName": "Women's Premier League",
    "leagueShort": "WPL",
    "isInternational": false,
    "source": "cricsheet",
    "status": "FT",
    "startTimeIso": "2026-02-03T14:00:00Z",
    "title": "Delhi Capitals vs Gujarat Giants — Women's Premier League (Eliminator)",
    "shortScoreA": "169/3",
    "subScoreA": "(15.4 ov)",
    "shortScoreB": "168/7",
    "subScoreB": "(20.0 ov)",
    "statusLine": "Delhi Capitals won by 7 wickets • 2026-02-03 (Cricsheet Verified)",
    "bubbleTicker": "DC 169/3 vs GGI 168/7",
    "bubbleDetail": "Delhi Capitals won by 7 wickets",
    "teamA": {
      "code": "DC",
      "name": "Delhi Capitals",
      "shortName": "Delhi Capitals",
      "color": "#2563eb",
      "accent": "#06b6d4",
      "form": [
        "W",
        "W",
        "L",
        "W",
        "W"
      ]
    },
    "teamB": {
      "code": "GGI",
      "name": "Gujarat Giants",
      "shortName": "Gujarat Giants",
      "color": "#3b82f6",
      "accent": "#8b5cf6",
      "form": [
        "L",
        "W",
        "L",
        "W",
        "L"
      ]
    },
    "winProbA": 100,
    "winProbB": 0,
    "winProbTimeline": [
      {
        "label": "Start",
        "a": 50,
        "b": 50
      },
      {
        "label": "1 ov",
        "a": 50,
        "b": 50
      },
      {
        "label": "3 ov",
        "a": 67,
        "b": 33
      },
      {
        "label": "5 ov",
        "a": 80,
        "b": 20
      },
      {
        "label": "7 ov",
        "a": 90,
        "b": 10
      },
      {
        "label": "9 ov",
        "a": 92,
        "b": 8
      },
      {
        "label": "11 ov",
        "a": 92,
        "b": 8
      },
      {
        "label": "13 ov",
        "a": 92,
        "b": 8
      },
      {
        "label": "15 ov",
        "a": 92,
        "b": 8
      },
      {
        "label": "FT",
        "a": 100,
        "b": 0
      }
    ],
    "h2h": {
      "played": 0,
      "teamAWins": 1,
      "teamBWins": 0,
      "draws": 0,
      "recent": [
        "Cricsheet #1513702 (2026-02-03)"
      ]
    },
    "meta": {
      "venue": "Kotambi Stadium, Vadodara",
      "city": "Vadodara",
      "weather": "Played 2026-02-03",
      "temp": "Archive",
      "toss": "DC won toss, chose to Field",
      "officials": "Umpires: AS Guha, Bhavesh Patel • TV: Gayathri Venugopal",
      "broadcast": [
        "Cricsheet Official Data"
      ],
      "stage": "Eliminator",
      "series": "Women's Premier League"
    },
    "news": [
      "Verified ball-by-ball archive imported from Cricsheet (#1513702).",
      "Player of the Match: JI Rodrigues (41 (23) • SR 178.3).",
      "Result: Delhi Capitals won by 7 wickets at Kotambi Stadium, Vadodara."
    ],
    "cricket": {
      "format": "T20",
      "totalOvers": 20,
      "target": 169,
      "equation": "Delhi Capitals won by 7 wickets",
      "crr": 10.79,
      "currentOverBalls": [
        "2"
      ],
      "battingTeam": "A",
      "innings": [
        {
          "teamCode": "DC",
          "teamName": "Delhi Capitals",
          "label": "DC 2nd Innings",
          "runs": 169,
          "wickets": 3,
          "overs": "15.4",
          "ballsFaced": 94,
          "runRate": 10.79,
          "extras": {
            "total": 18,
            "b": 8,
            "lb": 1,
            "w": 8,
            "nb": 1,
            "p": 0
          },
          "batters": [
            {
              "id": "1513702-b-1-0",
              "name": "L Lee",
              "role": "Batter",
              "dismissal": "lbw b G Wareham",
              "runs": 43,
              "balls": 24,
              "fours": 8,
              "sixes": 1,
              "sr": 179.2,
              "isOut": true,
              "fantasyPts": 57
            },
            {
              "id": "1513702-b-1-1",
              "name": "Shafali Verma",
              "role": "Batter",
              "dismissal": "b G Wareham",
              "runs": 31,
              "balls": 21,
              "fours": 7,
              "sixes": 0,
              "sr": 147.6,
              "isOut": true,
              "fantasyPts": 42
            },
            {
              "id": "1513702-b-1-2",
              "name": "L Wolvaardt *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 32,
              "balls": 24,
              "fours": 2,
              "sixes": 1,
              "sr": 133.3,
              "isOut": false,
              "fantasyPts": 40
            },
            {
              "id": "1513702-b-1-3",
              "name": "JI Rodrigues",
              "role": "Batter",
              "dismissal": "c SFM Devine b RS Gayakwad",
              "runs": 41,
              "balls": 23,
              "fours": 4,
              "sixes": 1,
              "sr": 178.3,
              "isOut": true,
              "fantasyPts": 51
            },
            {
              "id": "1513702-b-1-4",
              "name": "M Kapp *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 4,
              "balls": 3,
              "fours": 1,
              "sixes": 0,
              "sr": 133.3,
              "isOut": false,
              "fantasyPts": 5
            }
          ],
          "didNotBat": [
            "CA Henry",
            "NS Prasad",
            "S Rana",
            "M Mani",
            "N Shree Charani",
            "NSS Sharma"
          ],
          "bowlers": [
            {
              "id": "1513702-bw-1-0",
              "name": "Renuka Singh",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 27,
              "wickets": 0,
              "econ": 13.5,
              "dots": 4,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1513702-bw-1-1",
              "name": "KS Gautam",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 17,
              "wickets": 0,
              "econ": 8.5,
              "dots": 5,
              "wides": 0,
              "noBalls": 1,
              "fantasyPts": 0
            },
            {
              "id": "1513702-bw-1-2",
              "name": "RS Gayakwad",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 33,
              "wickets": 1,
              "econ": 11.0,
              "dots": 7,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 25
            },
            {
              "id": "1513702-bw-1-3",
              "name": "SFM Devine",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 35,
              "wickets": 0,
              "econ": 11.67,
              "dots": 6,
              "wides": 6,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1513702-bw-1-4",
              "name": "G Wareham",
              "overs": "3.4",
              "ballsBowled": 22,
              "maidens": 0,
              "runs": 28,
              "wickets": 2,
              "econ": 7.64,
              "dots": 5,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 50
            },
            {
              "id": "1513702-bw-1-5",
              "name": "TP Kanwar",
              "overs": "1.0",
              "ballsBowled": 6,
              "maidens": 0,
              "runs": 5,
              "wickets": 0,
              "econ": 5.0,
              "dots": 1,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1513702-bw-1-6",
              "name": "A Gardner",
              "overs": "1.0",
              "ballsBowled": 6,
              "maidens": 0,
              "runs": 15,
              "wickets": 0,
              "econ": 15.0,
              "dots": 0,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "89/1",
              "batter": "L Lee",
              "over": "7.1"
            },
            {
              "wicket": 2,
              "score": "92/2",
              "batter": "Shafali Verma",
              "over": "7.6"
            },
            {
              "wicket": 3,
              "score": "160/3",
              "batter": "JI Rodrigues",
              "over": "14.5"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "L Lee • Shafali Verma",
              "runs": 89,
              "balls": 43
            },
            {
              "wickets": "2",
              "batters": "L Wolvaardt • Shafali Verma",
              "runs": 3,
              "balls": 5
            },
            {
              "wickets": "3",
              "batters": "JI Rodrigues • L Wolvaardt",
              "runs": 68,
              "balls": 41
            },
            {
              "wickets": "4*",
              "batters": "L Wolvaardt • M Kapp",
              "runs": 9,
              "balls": 5
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 6,
              "wickets": 0,
              "cumulative": 6
            },
            {
              "over": 2,
              "runs": 6,
              "wickets": 0,
              "cumulative": 12
            },
            {
              "over": 3,
              "runs": 14,
              "wickets": 0,
              "cumulative": 26
            },
            {
              "over": 4,
              "runs": 17,
              "wickets": 0,
              "cumulative": 43
            },
            {
              "over": 5,
              "runs": 21,
              "wickets": 0,
              "cumulative": 64
            },
            {
              "over": 6,
              "runs": 11,
              "wickets": 0,
              "cumulative": 75
            },
            {
              "over": 7,
              "runs": 14,
              "wickets": 0,
              "cumulative": 89
            },
            {
              "over": 8,
              "runs": 3,
              "wickets": 2,
              "cumulative": 92
            },
            {
              "over": 9,
              "runs": 11,
              "wickets": 0,
              "cumulative": 103
            },
            {
              "over": 10,
              "runs": 4,
              "wickets": 0,
              "cumulative": 107
            },
            {
              "over": 11,
              "runs": 5,
              "wickets": 0,
              "cumulative": 112
            },
            {
              "over": 12,
              "runs": 15,
              "wickets": 0,
              "cumulative": 127
            },
            {
              "over": 13,
              "runs": 8,
              "wickets": 0,
              "cumulative": 135
            },
            {
              "over": 14,
              "runs": 13,
              "wickets": 0,
              "cumulative": 148
            },
            {
              "over": 15,
              "runs": 12,
              "wickets": 1,
              "cumulative": 160
            },
            {
              "over": 16,
              "runs": 9,
              "wickets": 0,
              "cumulative": 169
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 75,
              "wickets": 0
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 85,
              "wickets": 3
            },
            {
              "name": "Death",
              "overs": "16–16",
              "runs": 9,
              "wickets": 0
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 27,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 42,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 32,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 37,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 30,
              "pct": 18
            }
          ]
        },
        {
          "teamCode": "GGI",
          "teamName": "Gujarat Giants",
          "label": "GGI 1st Innings",
          "runs": 168,
          "wickets": 7,
          "overs": "20.0",
          "ballsFaced": 120,
          "runRate": 8.4,
          "extras": {
            "total": 25,
            "b": 0,
            "lb": 6,
            "w": 19,
            "nb": 0,
            "p": 0
          },
          "batters": [
            {
              "id": "1513702-b-0-0",
              "name": "BL Mooney *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 62,
              "balls": 51,
              "fours": 6,
              "sixes": 0,
              "sr": 121.6,
              "isOut": false,
              "fantasyPts": 76
            },
            {
              "id": "1513702-b-0-1",
              "name": "SFM Devine",
              "role": "Batter",
              "dismissal": "c L Lee b CA Henry",
              "runs": 6,
              "balls": 9,
              "fours": 1,
              "sixes": 0,
              "sr": 66.7,
              "isOut": true,
              "fantasyPts": 7
            },
            {
              "id": "1513702-b-0-2",
              "name": "AB Sharma",
              "role": "Batter",
              "dismissal": "c CA Henry b NSS Sharma",
              "runs": 16,
              "balls": 13,
              "fours": 2,
              "sixes": 0,
              "sr": 123.1,
              "isOut": true,
              "fantasyPts": 18
            },
            {
              "id": "1513702-b-0-3",
              "name": "A Gardner",
              "role": "Batter",
              "dismissal": "c S Rana b NSS Sharma",
              "runs": 0,
              "balls": 1,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            },
            {
              "id": "1513702-b-0-4",
              "name": "KS Ahuja",
              "role": "Batter",
              "dismissal": "st L Lee b M Mani",
              "runs": 6,
              "balls": 9,
              "fours": 0,
              "sixes": 0,
              "sr": 66.7,
              "isOut": true,
              "fantasyPts": 6
            },
            {
              "id": "1513702-b-0-5",
              "name": "G Wareham",
              "role": "Batter",
              "dismissal": "c L Wolvaardt b CA Henry",
              "runs": 35,
              "balls": 25,
              "fours": 3,
              "sixes": 1,
              "sr": 140.0,
              "isOut": true,
              "fantasyPts": 44
            },
            {
              "id": "1513702-b-0-6",
              "name": "BS Fulmali",
              "role": "Batter",
              "dismissal": "c & b CA Henry",
              "runs": 0,
              "balls": 2,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            },
            {
              "id": "1513702-b-0-7",
              "name": "KS Gautam",
              "role": "Batter",
              "dismissal": "run out (JI Rodrigues, NSS Sharma)",
              "runs": 18,
              "balls": 10,
              "fours": 3,
              "sixes": 0,
              "sr": 180.0,
              "isOut": true,
              "fantasyPts": 21
            },
            {
              "id": "1513702-b-0-8",
              "name": "TP Kanwar *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 0,
              "balls": 0,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": false,
              "fantasyPts": 0
            }
          ],
          "didNotBat": [
            "RS Gayakwad",
            "Renuka Singh"
          ],
          "bowlers": [
            {
              "id": "1513702-bw-0-0",
              "name": "M Kapp",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 32,
              "wickets": 0,
              "econ": 8.0,
              "dots": 8,
              "wides": 2,
              "noBalls": 0,
              "fantasyPts": 4
            },
            {
              "id": "1513702-bw-0-1",
              "name": "CA Henry",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 35,
              "wickets": 3,
              "econ": 8.75,
              "dots": 9,
              "wides": 6,
              "noBalls": 0,
              "fantasyPts": 79
            },
            {
              "id": "1513702-bw-0-2",
              "name": "NSS Sharma",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 44,
              "wickets": 2,
              "econ": 11.0,
              "dots": 7,
              "wides": 11,
              "noBalls": 0,
              "fantasyPts": 50
            },
            {
              "id": "1513702-bw-0-3",
              "name": "M Mani",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 23,
              "wickets": 1,
              "econ": 5.75,
              "dots": 4,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 25
            },
            {
              "id": "1513702-bw-0-4",
              "name": "S Rana",
              "overs": "1.0",
              "ballsBowled": 6,
              "maidens": 0,
              "runs": 3,
              "wickets": 0,
              "econ": 3.0,
              "dots": 3,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1513702-bw-0-5",
              "name": "N Shree Charani",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 25,
              "wickets": 0,
              "econ": 8.33,
              "dots": 2,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "9/1",
              "batter": "SFM Devine",
              "over": "1.6"
            },
            {
              "wicket": 2,
              "score": "38/2",
              "batter": "AB Sharma",
              "over": "5.1"
            },
            {
              "wicket": 3,
              "score": "38/3",
              "batter": "A Gardner",
              "over": "5.2"
            },
            {
              "wicket": 4,
              "score": "59/4",
              "batter": "KS Ahuja",
              "over": "8.4"
            },
            {
              "wicket": 5,
              "score": "120/5",
              "batter": "G Wareham",
              "over": "16.2"
            },
            {
              "wicket": 6,
              "score": "125/6",
              "batter": "BS Fulmali",
              "over": "16.4"
            },
            {
              "wicket": 7,
              "score": "164/7",
              "batter": "KS Gautam",
              "over": "19.5"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "BL Mooney • SFM Devine",
              "runs": 9,
              "balls": 12
            },
            {
              "wickets": "2",
              "batters": "AB Sharma • BL Mooney",
              "runs": 29,
              "balls": 19
            },
            {
              "wickets": "3",
              "batters": "A Gardner • BL Mooney",
              "runs": 0,
              "balls": 1
            },
            {
              "wickets": "4",
              "batters": "BL Mooney • KS Ahuja",
              "runs": 21,
              "balls": 20
            },
            {
              "wickets": "5",
              "batters": "BL Mooney • G Wareham",
              "runs": 61,
              "balls": 46
            },
            {
              "wickets": "6",
              "batters": "BL Mooney • BS Fulmali",
              "runs": 5,
              "balls": 2
            },
            {
              "wickets": "7",
              "batters": "BL Mooney • KS Gautam",
              "runs": 39,
              "balls": 19
            },
            {
              "wickets": "8*",
              "batters": "BL Mooney • TP Kanwar",
              "runs": 4,
              "balls": 1
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 6,
              "wickets": 0,
              "cumulative": 6
            },
            {
              "over": 2,
              "runs": 3,
              "wickets": 1,
              "cumulative": 9
            },
            {
              "over": 3,
              "runs": 2,
              "wickets": 0,
              "cumulative": 11
            },
            {
              "over": 4,
              "runs": 10,
              "wickets": 0,
              "cumulative": 21
            },
            {
              "over": 5,
              "runs": 17,
              "wickets": 0,
              "cumulative": 38
            },
            {
              "over": 6,
              "runs": 10,
              "wickets": 2,
              "cumulative": 48
            },
            {
              "over": 7,
              "runs": 6,
              "wickets": 0,
              "cumulative": 54
            },
            {
              "over": 8,
              "runs": 3,
              "wickets": 0,
              "cumulative": 57
            },
            {
              "over": 9,
              "runs": 3,
              "wickets": 1,
              "cumulative": 60
            },
            {
              "over": 10,
              "runs": 5,
              "wickets": 0,
              "cumulative": 65
            },
            {
              "over": 11,
              "runs": 6,
              "wickets": 0,
              "cumulative": 71
            },
            {
              "over": 12,
              "runs": 9,
              "wickets": 0,
              "cumulative": 80
            },
            {
              "over": 13,
              "runs": 11,
              "wickets": 0,
              "cumulative": 91
            },
            {
              "over": 14,
              "runs": 9,
              "wickets": 0,
              "cumulative": 100
            },
            {
              "over": 15,
              "runs": 8,
              "wickets": 0,
              "cumulative": 108
            },
            {
              "over": 16,
              "runs": 11,
              "wickets": 0,
              "cumulative": 119
            },
            {
              "over": 17,
              "runs": 8,
              "wickets": 2,
              "cumulative": 127
            },
            {
              "over": 18,
              "runs": 10,
              "wickets": 0,
              "cumulative": 137
            },
            {
              "over": 19,
              "runs": 16,
              "wickets": 0,
              "cumulative": 153
            },
            {
              "over": 20,
              "runs": 15,
              "wickets": 1,
              "cumulative": 168
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 48,
              "wickets": 3
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 60,
              "wickets": 1
            },
            {
              "name": "Death",
              "overs": "16–20",
              "runs": 60,
              "wickets": 3
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 27,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 42,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 32,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 37,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 30,
              "pct": 18
            }
          ]
        }
      ],
      "mvp": {
        "name": "JI Rodrigues",
        "team": "DC",
        "summary": "41 (23) • SR 178.3",
        "points": 98
      }
    },
    "commentary": [
      {
        "id": "1513702-i1-o16-d3",
        "stamp": "15.4",
        "overNumber": 16,
        "badge": "4",
        "tone": "cyan",
        "title": "G Wareham to M Kapp — FOUR!",
        "text": "M Kapp finds the boundary off G Wareham! DC now 169/3.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1513702-i1-w3",
        "stamp": "14.5",
        "overNumber": 15,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! JI Rodrigues — c SFM Devine b RS Gayakwad",
        "text": "RS Gayakwad breaks through! DC 160/3 (14.5 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1513702-i1-o15-d3",
        "stamp": "14.4",
        "overNumber": 15,
        "badge": "4",
        "tone": "cyan",
        "title": "RS Gayakwad to JI Rodrigues — FOUR!",
        "text": "JI Rodrigues finds the boundary off RS Gayakwad! DC now 160/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1513702-i1-o15-d1",
        "stamp": "14.2",
        "overNumber": 15,
        "badge": "6",
        "tone": "emerald",
        "title": "RS Gayakwad to L Wolvaardt — SIX!",
        "text": "L Wolvaardt finds the boundary off RS Gayakwad! DC now 155/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1513702-i1-o14-d2",
        "stamp": "13.3",
        "overNumber": 14,
        "badge": "4",
        "tone": "cyan",
        "title": "G Wareham to JI Rodrigues — FOUR!",
        "text": "JI Rodrigues finds the boundary off G Wareham! DC now 145/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1513702-i1-o14-d0",
        "stamp": "13.1",
        "overNumber": 14,
        "badge": "4",
        "tone": "cyan",
        "title": "G Wareham to JI Rodrigues — FOUR!",
        "text": "JI Rodrigues finds the boundary off G Wareham! DC now 139/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1513702-i1-o13-d1",
        "stamp": "12.2",
        "overNumber": 13,
        "badge": "4",
        "tone": "cyan",
        "title": "SFM Devine to JI Rodrigues — FOUR!",
        "text": "JI Rodrigues finds the boundary off SFM Devine! DC now 132/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1513702-i1-o12-d5",
        "stamp": "11.6",
        "overNumber": 12,
        "badge": "6",
        "tone": "emerald",
        "title": "A Gardner to JI Rodrigues — SIX!",
        "text": "JI Rodrigues finds the boundary off A Gardner! DC now 127/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1513702-i1-o12-d3",
        "stamp": "11.4",
        "overNumber": 12,
        "badge": "4",
        "tone": "cyan",
        "title": "A Gardner to L Wolvaardt — FOUR!",
        "text": "L Wolvaardt finds the boundary off A Gardner! DC now 120/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1513702-i1-o9-d5",
        "stamp": "8.5",
        "overNumber": 9,
        "badge": "4",
        "tone": "cyan",
        "title": "KS Gautam to L Wolvaardt — FOUR!",
        "text": "L Wolvaardt finds the boundary off KS Gautam! DC now 103/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1513702-i1-w2",
        "stamp": "7.6",
        "overNumber": 8,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! Shafali Verma — b G Wareham",
        "text": "G Wareham breaks through! DC 92/2 (7.6 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1513702-i1-w1",
        "stamp": "7.1",
        "overNumber": 8,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! L Lee — lbw b G Wareham",
        "text": "G Wareham breaks through! DC 89/1 (7.1 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1513702-i1-o7-d6",
        "stamp": "6.6",
        "overNumber": 7,
        "badge": "4",
        "tone": "cyan",
        "title": "SFM Devine to Shafali Verma — FOUR!",
        "text": "Shafali Verma finds the boundary off SFM Devine! DC now 89/0.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1513702-i1-o7-d4",
        "stamp": "6.4",
        "overNumber": 7,
        "badge": "4",
        "tone": "cyan",
        "title": "SFM Devine to L Lee — FOUR!",
        "text": "L Lee finds the boundary off SFM Devine! DC now 84/0.",
        "category": "boundary",
        "team": "B"
      }
    ],
    "gender": "women"
  },
  {
    "id": "cricsheet-1534217",
    "sport": "cricket",
    "leagueId": "cpl",
    "leagueName": "Caribbean Premier League",
    "leagueShort": "CPL",
    "isInternational": false,
    "source": "cricsheet",
    "status": "FT",
    "startTimeIso": "2026-09-20T14:00:00Z",
    "title": "Antigua and Barbuda Falcons vs Jamaica Kingsmen — Caribbean Premier League (Final)",
    "shortScoreA": "173/2",
    "subScoreA": "(16.4 ov)",
    "shortScoreB": "170/9",
    "subScoreB": "(20.0 ov)",
    "statusLine": "Antigua and Barbuda Falcons won by 8 wickets • 2026-09-20 (Cricsheet Verified)",
    "bubbleTicker": "AABF 173/2 vs JKI 170/9",
    "bubbleDetail": "Antigua and Barbuda Falcons won by 8 wickets",
    "teamA": {
      "code": "AABF",
      "name": "Antigua and Barbuda Falcons",
      "shortName": "Antigua and Barbuda Falcons",
      "color": "#10b981",
      "accent": "#06b6d4",
      "form": [
        "W",
        "W",
        "L",
        "W",
        "W"
      ]
    },
    "teamB": {
      "code": "JKI",
      "name": "Jamaica Kingsmen",
      "shortName": "Jamaica Kingsmen",
      "color": "#3b82f6",
      "accent": "#8b5cf6",
      "form": [
        "L",
        "W",
        "L",
        "W",
        "L"
      ]
    },
    "winProbA": 100,
    "winProbB": 0,
    "winProbTimeline": [
      {
        "label": "Start",
        "a": 50,
        "b": 50
      },
      {
        "label": "1 ov",
        "a": 61,
        "b": 39
      },
      {
        "label": "3 ov",
        "a": 58,
        "b": 42
      },
      {
        "label": "5 ov",
        "a": 65,
        "b": 35
      },
      {
        "label": "7 ov",
        "a": 72,
        "b": 28
      },
      {
        "label": "9 ov",
        "a": 58,
        "b": 42
      },
      {
        "label": "11 ov",
        "a": 48,
        "b": 52
      },
      {
        "label": "13 ov",
        "a": 64,
        "b": 36
      },
      {
        "label": "15 ov",
        "a": 82,
        "b": 18
      },
      {
        "label": "17 ov",
        "a": 75,
        "b": 25
      },
      {
        "label": "FT",
        "a": 100,
        "b": 0
      }
    ],
    "h2h": {
      "played": 0,
      "teamAWins": 1,
      "teamBWins": 0,
      "draws": 0,
      "recent": [
        "Cricsheet #1534217 (2026-09-20)"
      ]
    },
    "meta": {
      "venue": "Kensington Oval",
      "city": "Bridgetown",
      "weather": "Played 2026-09-20",
      "temp": "Archive",
      "toss": "AABF won toss, chose to Field",
      "officials": "Umpires: DK Butler, Zahid Bassarath • TV: LS Reifer",
      "broadcast": [
        "Cricsheet Official Data"
      ],
      "stage": "Final",
      "series": "Caribbean Premier League"
    },
    "news": [
      "Verified ball-by-ball archive imported from Cricsheet (#1534217).",
      "Player of the Match: Sufiyan Muqeem (4/14 (4.0 ov)).",
      "Result: Antigua and Barbuda Falcons won by 8 wickets at Kensington Oval."
    ],
    "cricket": {
      "format": "T20",
      "totalOvers": 20,
      "target": 171,
      "equation": "Antigua and Barbuda Falcons won by 8 wickets",
      "crr": 10.38,
      "currentOverBalls": [
        "3"
      ],
      "battingTeam": "A",
      "innings": [
        {
          "teamCode": "AABF",
          "teamName": "Antigua and Barbuda Falcons",
          "label": "AABF 2nd Innings",
          "runs": 173,
          "wickets": 2,
          "overs": "16.4",
          "ballsFaced": 100,
          "runRate": 10.38,
          "extras": {
            "total": 11,
            "b": 0,
            "lb": 2,
            "w": 8,
            "nb": 1,
            "p": 0
          },
          "batters": [
            {
              "id": "1534217-b-1-0",
              "name": "RRS Cornwall",
              "role": "Batter",
              "dismissal": "b Saim Ayub",
              "runs": 20,
              "balls": 6,
              "fours": 2,
              "sixes": 2,
              "sr": 333.3,
              "isOut": true,
              "fantasyPts": 26
            },
            {
              "id": "1534217-b-1-1",
              "name": "E Lewis",
              "role": "Batter",
              "dismissal": "b VO Lawes",
              "runs": 38,
              "balls": 26,
              "fours": 5,
              "sixes": 2,
              "sr": 146.2,
              "isOut": true,
              "fantasyPts": 51
            },
            {
              "id": "1534217-b-1-2",
              "name": "AA Jangoo *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 57,
              "balls": 34,
              "fours": 4,
              "sixes": 3,
              "sr": 167.6,
              "isOut": false,
              "fantasyPts": 75
            },
            {
              "id": "1534217-b-1-3",
              "name": "Hassan Nawaz *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 47,
              "balls": 35,
              "fours": 3,
              "sixes": 3,
              "sr": 134.3,
              "isOut": false,
              "fantasyPts": 60
            }
          ],
          "didNotBat": [
            "MM Ali",
            "Shadab Khan",
            "SK Springer",
            "JM James",
            "AS Joseph",
            "Sufiyan Muqeem",
            "JNT Seales"
          ],
          "bowlers": [
            {
              "id": "1534217-bw-1-0",
              "name": "Saim Ayub",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 42,
              "wickets": 1,
              "econ": 14.0,
              "dots": 9,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1534217-bw-1-1",
              "name": "AD Russell",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 16,
              "wickets": 0,
              "econ": 8.0,
              "dots": 6,
              "wides": 0,
              "noBalls": 1,
              "fantasyPts": 0
            },
            {
              "id": "1534217-bw-1-2",
              "name": "Hunain Shah",
              "overs": "2.1",
              "ballsBowled": 13,
              "maidens": 0,
              "runs": 26,
              "wickets": 0,
              "econ": 12.0,
              "dots": 5,
              "wides": 6,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1534217-bw-1-3",
              "name": "KMA Paul",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 18,
              "wickets": 0,
              "econ": 6.0,
              "dots": 5,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1534217-bw-1-4",
              "name": "VO Lawes",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 32,
              "wickets": 1,
              "econ": 8.0,
              "dots": 6,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 25
            },
            {
              "id": "1534217-bw-1-5",
              "name": "Hassan Khan",
              "overs": "1.0",
              "ballsBowled": 6,
              "maidens": 0,
              "runs": 14,
              "wickets": 0,
              "econ": 14.0,
              "dots": 2,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1534217-bw-1-6",
              "name": "R Powell",
              "overs": "1.3",
              "ballsBowled": 9,
              "maidens": 0,
              "runs": 23,
              "wickets": 0,
              "econ": 15.33,
              "dots": 0,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 0
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "20/1",
              "batter": "RRS Cornwall",
              "over": "0.6"
            },
            {
              "wicket": 2,
              "score": "84/2",
              "batter": "E Lewis",
              "over": "7.4"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "E Lewis • RRS Cornwall",
              "runs": 20,
              "balls": 6
            },
            {
              "wickets": "2",
              "batters": "AA Jangoo • E Lewis",
              "runs": 64,
              "balls": 40
            },
            {
              "wickets": "3*",
              "batters": "AA Jangoo • Hassan Nawaz",
              "runs": 89,
              "balls": 54
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 20,
              "wickets": 1,
              "cumulative": 20
            },
            {
              "over": 2,
              "runs": 8,
              "wickets": 0,
              "cumulative": 28
            },
            {
              "over": 3,
              "runs": 5,
              "wickets": 0,
              "cumulative": 33
            },
            {
              "over": 4,
              "runs": 18,
              "wickets": 0,
              "cumulative": 51
            },
            {
              "over": 5,
              "runs": 8,
              "wickets": 0,
              "cumulative": 59
            },
            {
              "over": 6,
              "runs": 17,
              "wickets": 0,
              "cumulative": 76
            },
            {
              "over": 7,
              "runs": 6,
              "wickets": 0,
              "cumulative": 82
            },
            {
              "over": 8,
              "runs": 2,
              "wickets": 1,
              "cumulative": 84
            },
            {
              "over": 9,
              "runs": 4,
              "wickets": 0,
              "cumulative": 88
            },
            {
              "over": 10,
              "runs": 12,
              "wickets": 0,
              "cumulative": 100
            },
            {
              "over": 11,
              "runs": 6,
              "wickets": 0,
              "cumulative": 106
            },
            {
              "over": 12,
              "runs": 14,
              "wickets": 0,
              "cumulative": 120
            },
            {
              "over": 13,
              "runs": 5,
              "wickets": 0,
              "cumulative": 125
            },
            {
              "over": 14,
              "runs": 13,
              "wickets": 0,
              "cumulative": 138
            },
            {
              "over": 15,
              "runs": 14,
              "wickets": 0,
              "cumulative": 152
            },
            {
              "over": 16,
              "runs": 7,
              "wickets": 0,
              "cumulative": 159
            },
            {
              "over": 17,
              "runs": 14,
              "wickets": 0,
              "cumulative": 173
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 76,
              "wickets": 1
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 76,
              "wickets": 1
            },
            {
              "name": "Death",
              "overs": "16–17",
              "runs": 21,
              "wickets": 0
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 28,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 43,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 33,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 38,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 31,
              "pct": 18
            }
          ]
        },
        {
          "teamCode": "JKI",
          "teamName": "Jamaica Kingsmen",
          "label": "JKI 1st Innings",
          "runs": 170,
          "wickets": 9,
          "overs": "20.0",
          "ballsFaced": 120,
          "runRate": 8.5,
          "extras": {
            "total": 12,
            "b": 1,
            "lb": 1,
            "w": 9,
            "nb": 1,
            "p": 0
          },
          "batters": [
            {
              "id": "1534217-b-0-0",
              "name": "Maaz Sadaqat",
              "role": "Batter",
              "dismissal": "c JM James b SK Springer",
              "runs": 114,
              "balls": 58,
              "fours": 8,
              "sixes": 9,
              "sr": 196.6,
              "isOut": true,
              "fantasyPts": 148
            },
            {
              "id": "1534217-b-0-1",
              "name": "KSA McKenzie",
              "role": "Batter",
              "dismissal": "c RRS Cornwall b JNT Seales",
              "runs": 0,
              "balls": 4,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            },
            {
              "id": "1534217-b-0-2",
              "name": "KU Carty",
              "role": "Batter",
              "dismissal": "c Shadab Khan b AS Joseph",
              "runs": 9,
              "balls": 8,
              "fours": 1,
              "sixes": 0,
              "sr": 112.5,
              "isOut": true,
              "fantasyPts": 10
            },
            {
              "id": "1534217-b-0-3",
              "name": "Saim Ayub",
              "role": "Batter",
              "dismissal": "c Hassan Nawaz b Sufiyan Muqeem",
              "runs": 29,
              "balls": 22,
              "fours": 2,
              "sixes": 1,
              "sr": 131.8,
              "isOut": true,
              "fantasyPts": 33
            },
            {
              "id": "1534217-b-0-4",
              "name": "R Powell",
              "role": "Batter",
              "dismissal": "c SK Springer b Sufiyan Muqeem",
              "runs": 0,
              "balls": 3,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            },
            {
              "id": "1534217-b-0-5",
              "name": "RR Morris",
              "role": "Batter",
              "dismissal": "lbw b Shadab Khan",
              "runs": 0,
              "balls": 3,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            },
            {
              "id": "1534217-b-0-6",
              "name": "Hassan Khan",
              "role": "Batter",
              "dismissal": "c JNT Seales b Sufiyan Muqeem",
              "runs": 1,
              "balls": 3,
              "fours": 0,
              "sixes": 0,
              "sr": 33.3,
              "isOut": true,
              "fantasyPts": 1
            },
            {
              "id": "1534217-b-0-7",
              "name": "KMA Paul",
              "role": "Batter",
              "dismissal": "st AA Jangoo b Sufiyan Muqeem",
              "runs": 3,
              "balls": 9,
              "fours": 0,
              "sixes": 0,
              "sr": 33.3,
              "isOut": true,
              "fantasyPts": 3
            },
            {
              "id": "1534217-b-0-8",
              "name": "AD Russell",
              "role": "Batter",
              "dismissal": "c Shadab Khan b AS Joseph",
              "runs": 2,
              "balls": 7,
              "fours": 0,
              "sixes": 0,
              "sr": 28.6,
              "isOut": true,
              "fantasyPts": 2
            },
            {
              "id": "1534217-b-0-9",
              "name": "Hunain Shah *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 0,
              "balls": 3,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": false,
              "fantasyPts": 0
            },
            {
              "id": "1534217-b-0-10",
              "name": "VO Lawes *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 0,
              "balls": 1,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": false,
              "fantasyPts": 0
            }
          ],
          "didNotBat": [],
          "bowlers": [
            {
              "id": "1534217-bw-0-0",
              "name": "JNT Seales",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 18,
              "wickets": 1,
              "econ": 9.0,
              "dots": 6,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 25
            },
            {
              "id": "1534217-bw-0-1",
              "name": "AS Joseph",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 27,
              "wickets": 2,
              "econ": 6.75,
              "dots": 11,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 54
            },
            {
              "id": "1534217-bw-0-2",
              "name": "RRS Cornwall",
              "overs": "3.0",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 35,
              "wickets": 0,
              "econ": 11.67,
              "dots": 5,
              "wides": 3,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1534217-bw-0-3",
              "name": "JM James",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 36,
              "wickets": 0,
              "econ": 18.0,
              "dots": 3,
              "wides": 1,
              "noBalls": 1,
              "fantasyPts": 0
            },
            {
              "id": "1534217-bw-0-4",
              "name": "Shadab Khan",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 28,
              "wickets": 1,
              "econ": 7.0,
              "dots": 10,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1534217-bw-0-5",
              "name": "Sufiyan Muqeem",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 14,
              "wickets": 4,
              "econ": 3.5,
              "dots": 16,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 104
            },
            {
              "id": "1534217-bw-0-6",
              "name": "SK Springer",
              "overs": "1.0",
              "ballsBowled": 6,
              "maidens": 0,
              "runs": 10,
              "wickets": 1,
              "econ": 10.0,
              "dots": 3,
              "wides": 2,
              "noBalls": 0,
              "fantasyPts": 25
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "7/1",
              "batter": "KSA McKenzie",
              "over": "0.6"
            },
            {
              "wicket": 2,
              "score": "30/2",
              "batter": "KU Carty",
              "over": "3.4"
            },
            {
              "wicket": 3,
              "score": "110/3",
              "batter": "Saim Ayub",
              "over": "11.2"
            },
            {
              "wicket": 4,
              "score": "110/4",
              "batter": "R Powell",
              "over": "11.5"
            },
            {
              "wicket": 5,
              "score": "112/5",
              "batter": "RR Morris",
              "over": "12.3"
            },
            {
              "wicket": 6,
              "score": "113/6",
              "batter": "Hassan Khan",
              "over": "13.1"
            },
            {
              "wicket": 7,
              "score": "127/7",
              "batter": "KMA Paul",
              "over": "15.5"
            },
            {
              "wicket": 8,
              "score": "159/8",
              "batter": "AD Russell",
              "over": "18.3"
            },
            {
              "wicket": 9,
              "score": "169/9",
              "batter": "Maaz Sadaqat",
              "over": "19.5"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "KSA McKenzie • Maaz Sadaqat",
              "runs": 7,
              "balls": 6
            },
            {
              "wickets": "2",
              "batters": "KU Carty • Maaz Sadaqat",
              "runs": 23,
              "balls": 16
            },
            {
              "wickets": "3",
              "batters": "Maaz Sadaqat • Saim Ayub",
              "runs": 80,
              "balls": 46
            },
            {
              "wickets": "4",
              "batters": "Maaz Sadaqat • R Powell",
              "runs": 0,
              "balls": 3
            },
            {
              "wickets": "5",
              "batters": "Maaz Sadaqat • RR Morris",
              "runs": 2,
              "balls": 4
            },
            {
              "wickets": "6",
              "batters": "Hassan Khan • Maaz Sadaqat",
              "runs": 1,
              "balls": 4
            },
            {
              "wickets": "7",
              "batters": "KMA Paul • Maaz Sadaqat",
              "runs": 14,
              "balls": 16
            },
            {
              "wickets": "8",
              "batters": "AD Russell • Maaz Sadaqat",
              "runs": 32,
              "balls": 16
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 7,
              "wickets": 1,
              "cumulative": 7
            },
            {
              "over": 2,
              "runs": 8,
              "wickets": 0,
              "cumulative": 15
            },
            {
              "over": 3,
              "runs": 11,
              "wickets": 0,
              "cumulative": 26
            },
            {
              "over": 4,
              "runs": 5,
              "wickets": 1,
              "cumulative": 31
            },
            {
              "over": 5,
              "runs": 15,
              "wickets": 0,
              "cumulative": 46
            },
            {
              "over": 6,
              "runs": 13,
              "wickets": 0,
              "cumulative": 59
            },
            {
              "over": 7,
              "runs": 4,
              "wickets": 0,
              "cumulative": 63
            },
            {
              "over": 8,
              "runs": 12,
              "wickets": 0,
              "cumulative": 75
            },
            {
              "over": 9,
              "runs": 6,
              "wickets": 0,
              "cumulative": 81
            },
            {
              "over": 10,
              "runs": 16,
              "wickets": 0,
              "cumulative": 97
            },
            {
              "over": 11,
              "runs": 11,
              "wickets": 0,
              "cumulative": 108
            },
            {
              "over": 12,
              "runs": 3,
              "wickets": 2,
              "cumulative": 111
            },
            {
              "over": 13,
              "runs": 2,
              "wickets": 1,
              "cumulative": 113
            },
            {
              "over": 14,
              "runs": 2,
              "wickets": 1,
              "cumulative": 115
            },
            {
              "over": 15,
              "runs": 9,
              "wickets": 0,
              "cumulative": 124
            },
            {
              "over": 16,
              "runs": 3,
              "wickets": 1,
              "cumulative": 127
            },
            {
              "over": 17,
              "runs": 24,
              "wickets": 0,
              "cumulative": 151
            },
            {
              "over": 18,
              "runs": 6,
              "wickets": 0,
              "cumulative": 157
            },
            {
              "over": 19,
              "runs": 2,
              "wickets": 1,
              "cumulative": 159
            },
            {
              "over": 20,
              "runs": 11,
              "wickets": 1,
              "cumulative": 170
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 59,
              "wickets": 2
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 65,
              "wickets": 4
            },
            {
              "name": "Death",
              "overs": "16–20",
              "runs": 46,
              "wickets": 3
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 27,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 42,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 32,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 37,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 31,
              "pct": 18
            }
          ]
        }
      ],
      "mvp": {
        "name": "Sufiyan Muqeem",
        "team": "JKI",
        "summary": "4/14 (4.0 ov)",
        "points": 98
      }
    },
    "commentary": [
      {
        "id": "1534217-i1-o17-d3",
        "stamp": "16.4",
        "overNumber": 17,
        "badge": "6",
        "tone": "emerald",
        "title": "R Powell to Hassan Nawaz — SIX!",
        "text": "Hassan Nawaz finds the boundary off R Powell! AABF now 173/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1534217-i1-o17-d0",
        "stamp": "16.1",
        "overNumber": 17,
        "badge": "6",
        "tone": "emerald",
        "title": "R Powell to Hassan Nawaz — SIX!",
        "text": "Hassan Nawaz finds the boundary off R Powell! AABF now 165/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1534217-i1-o16-d2",
        "stamp": "15.3",
        "overNumber": 16,
        "badge": "4",
        "tone": "cyan",
        "title": "KMA Paul to Hassan Nawaz — FOUR!",
        "text": "Hassan Nawaz finds the boundary off KMA Paul! AABF now 158/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1534217-i1-o15-d3",
        "stamp": "14.4",
        "overNumber": 15,
        "badge": "4",
        "tone": "cyan",
        "title": "VO Lawes to AA Jangoo — FOUR!",
        "text": "AA Jangoo finds the boundary off VO Lawes! AABF now 150/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1534217-i1-o15-d0",
        "stamp": "14.1",
        "overNumber": 15,
        "badge": "6",
        "tone": "emerald",
        "title": "VO Lawes to AA Jangoo — SIX!",
        "text": "AA Jangoo finds the boundary off VO Lawes! AABF now 144/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1534217-i1-o12-d4",
        "stamp": "11.5",
        "overNumber": 12,
        "badge": "6",
        "tone": "emerald",
        "title": "Hassan Khan to AA Jangoo — SIX!",
        "text": "AA Jangoo finds the boundary off Hassan Khan! AABF now 119/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1534217-i1-o12-d1",
        "stamp": "11.2",
        "overNumber": 12,
        "badge": "6",
        "tone": "emerald",
        "title": "Hassan Khan to Hassan Nawaz — SIX!",
        "text": "Hassan Nawaz finds the boundary off Hassan Khan! AABF now 112/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1534217-i1-o11-d4",
        "stamp": "10.5",
        "overNumber": 11,
        "badge": "4",
        "tone": "cyan",
        "title": "KMA Paul to Hassan Nawaz — FOUR!",
        "text": "Hassan Nawaz finds the boundary off KMA Paul! AABF now 105/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1534217-i1-o10-d4",
        "stamp": "9.5",
        "overNumber": 10,
        "badge": "4",
        "tone": "cyan",
        "title": "VO Lawes to Hassan Nawaz — FOUR!",
        "text": "Hassan Nawaz finds the boundary off VO Lawes! AABF now 100/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1534217-i1-o10-d1",
        "stamp": "9.2",
        "overNumber": 10,
        "badge": "4",
        "tone": "cyan",
        "title": "VO Lawes to AA Jangoo — FOUR!",
        "text": "AA Jangoo finds the boundary off VO Lawes! AABF now 93/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1534217-i1-w2",
        "stamp": "7.4",
        "overNumber": 8,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! E Lewis — b VO Lawes",
        "text": "VO Lawes breaks through! AABF 84/2 (7.4 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1534217-i1-o6-d6",
        "stamp": "5.6",
        "overNumber": 6,
        "badge": "4",
        "tone": "cyan",
        "title": "Saim Ayub to E Lewis — FOUR!",
        "text": "E Lewis finds the boundary off Saim Ayub! AABF now 76/1.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1534217-i1-o6-d4",
        "stamp": "5.4",
        "overNumber": 6,
        "badge": "6",
        "tone": "emerald",
        "title": "Saim Ayub to E Lewis — SIX!",
        "text": "E Lewis finds the boundary off Saim Ayub! AABF now 72/1.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1534217-i1-o6-d3",
        "stamp": "5.3",
        "overNumber": 6,
        "badge": "6",
        "tone": "emerald",
        "title": "Saim Ayub to E Lewis — SIX!",
        "text": "E Lewis finds the boundary off Saim Ayub! AABF now 66/1.",
        "category": "boundary",
        "team": "B"
      }
    ],
    "gender": "men"
  },
  {
    "id": "cricsheet-1494286",
    "sport": "cricket",
    "leagueId": "sa20",
    "leagueName": "SA20",
    "leagueShort": "SA20",
    "isInternational": false,
    "source": "cricsheet",
    "status": "FT",
    "startTimeIso": "2026-01-25T14:00:00Z",
    "title": "Sunrisers Eastern Cape vs Pretoria Capitals — SA20 (Final)",
    "shortScoreA": "162/4",
    "subScoreA": "(19.2 ov)",
    "shortScoreB": "158/7",
    "subScoreB": "(20.0 ov)",
    "statusLine": "Sunrisers Eastern Cape won by 6 wickets • 2026-01-25 (Cricsheet Verified)",
    "bubbleTicker": "SEC 162/4 vs PC 158/7",
    "bubbleDetail": "Sunrisers Eastern Cape won by 6 wickets",
    "teamA": {
      "code": "SEC",
      "name": "Sunrisers Eastern Cape",
      "shortName": "Sunrisers Eastern Cape",
      "color": "#10b981",
      "accent": "#06b6d4",
      "form": [
        "W",
        "W",
        "L",
        "W",
        "W"
      ]
    },
    "teamB": {
      "code": "PC",
      "name": "Pretoria Capitals",
      "shortName": "Pretoria Capitals",
      "color": "#3b82f6",
      "accent": "#8b5cf6",
      "form": [
        "L",
        "W",
        "L",
        "W",
        "L"
      ]
    },
    "winProbA": 100,
    "winProbB": 0,
    "winProbTimeline": [
      {
        "label": "Start",
        "a": 50,
        "b": 50
      },
      {
        "label": "1 ov",
        "a": 51,
        "b": 49
      },
      {
        "label": "4 ov",
        "a": 52,
        "b": 48
      },
      {
        "label": "7 ov",
        "a": 33,
        "b": 67
      },
      {
        "label": "10 ov",
        "a": 17,
        "b": 83
      },
      {
        "label": "13 ov",
        "a": 16,
        "b": 84
      },
      {
        "label": "16 ov",
        "a": 10,
        "b": 90
      },
      {
        "label": "19 ov",
        "a": 44,
        "b": 56
      },
      {
        "label": "FT",
        "a": 100,
        "b": 0
      }
    ],
    "h2h": {
      "played": 0,
      "teamAWins": 1,
      "teamBWins": 0,
      "draws": 0,
      "recent": [
        "Cricsheet #1494286 (2026-01-25)"
      ]
    },
    "meta": {
      "venue": "Newlands, Cape Town",
      "city": "Cape Town",
      "weather": "Played 2026-01-25",
      "temp": "Archive",
      "toss": "SEC won toss, chose to Field",
      "officials": "Umpires: A Paleker, A Jacobs • TV: Stephen Harris",
      "broadcast": [
        "Cricsheet Official Data"
      ],
      "stage": "Final",
      "series": "SA20"
    },
    "news": [
      "Verified ball-by-ball archive imported from Cricsheet (#1494286).",
      "Player of the Match: D Brevis (101 (56) • SR 180.4).",
      "Result: Sunrisers Eastern Cape won by 6 wickets at Newlands, Cape Town."
    ],
    "cricket": {
      "format": "T20",
      "totalOvers": 20,
      "target": 159,
      "equation": "Sunrisers Eastern Cape won by 6 wickets",
      "crr": 8.38,
      "currentOverBalls": [
        "3"
      ],
      "battingTeam": "A",
      "innings": [
        {
          "teamCode": "SEC",
          "teamName": "Sunrisers Eastern Cape",
          "label": "SEC 2nd Innings",
          "runs": 162,
          "wickets": 4,
          "overs": "19.2",
          "ballsFaced": 116,
          "runRate": 8.38,
          "extras": {
            "total": 9,
            "b": 1,
            "lb": 5,
            "w": 2,
            "nb": 1,
            "p": 0
          },
          "batters": [
            {
              "id": "1494286-b-1-0",
              "name": "Q de Kock",
              "role": "Batter",
              "dismissal": "c JM Cox b LB Williams",
              "runs": 18,
              "balls": 15,
              "fours": 1,
              "sixes": 1,
              "sr": 120.0,
              "isOut": true,
              "fantasyPts": 21
            },
            {
              "id": "1494286-b-1-1",
              "name": "JM Bairstow",
              "role": "Batter",
              "dismissal": "c SD Hope b L Ngidi",
              "runs": 0,
              "balls": 1,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            },
            {
              "id": "1494286-b-1-2",
              "name": "MP Breetzke *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 68,
              "balls": 49,
              "fours": 5,
              "sixes": 2,
              "sr": 138.8,
              "isOut": false,
              "fantasyPts": 85
            },
            {
              "id": "1494286-b-1-3",
              "name": "J Hermann",
              "role": "Batter",
              "dismissal": "c JM Cox b RL Chase",
              "runs": 3,
              "balls": 6,
              "fours": 0,
              "sixes": 0,
              "sr": 50.0,
              "isOut": true,
              "fantasyPts": 3
            },
            {
              "id": "1494286-b-1-4",
              "name": "JM Coles",
              "role": "Batter",
              "dismissal": "c RL Chase b KA Maharaj",
              "runs": 1,
              "balls": 5,
              "fours": 0,
              "sixes": 0,
              "sr": 20.0,
              "isOut": true,
              "fantasyPts": 1
            },
            {
              "id": "1494286-b-1-5",
              "name": "T Stubbs *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 63,
              "balls": 41,
              "fours": 2,
              "sixes": 4,
              "sr": 153.7,
              "isOut": false,
              "fantasyPts": 81
            }
          ],
          "didNotBat": [
            "M Jansen",
            "CJ Green",
            "S Muthusamy",
            "A Nortje",
            "L Sipamla"
          ],
          "bowlers": [
            {
              "id": "1494286-bw-1-0",
              "name": "L Ngidi",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 30,
              "wickets": 1,
              "econ": 7.5,
              "dots": 8,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1494286-bw-1-1",
              "name": "RL Chase",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 27,
              "wickets": 1,
              "econ": 6.75,
              "dots": 8,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1494286-bw-1-2",
              "name": "LB Williams",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 26,
              "wickets": 1,
              "econ": 6.5,
              "dots": 6,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 25
            },
            {
              "id": "1494286-bw-1-3",
              "name": "GG Peters",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 27,
              "wickets": 0,
              "econ": 13.5,
              "dots": 2,
              "wides": 1,
              "noBalls": 1,
              "fantasyPts": 0
            },
            {
              "id": "1494286-bw-1-4",
              "name": "KA Maharaj",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 23,
              "wickets": 1,
              "econ": 5.75,
              "dots": 6,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 25
            },
            {
              "id": "1494286-bw-1-5",
              "name": "B Parsons",
              "overs": "1.2",
              "ballsBowled": 8,
              "maidens": 0,
              "runs": 23,
              "wickets": 0,
              "econ": 17.25,
              "dots": 1,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "5/1",
              "batter": "JM Bairstow",
              "over": "0.4"
            },
            {
              "wicket": 2,
              "score": "39/2",
              "batter": "Q de Kock",
              "over": "5.6"
            },
            {
              "wicket": 3,
              "score": "45/3",
              "batter": "J Hermann",
              "over": "7.3"
            },
            {
              "wicket": 4,
              "score": "48/4",
              "batter": "JM Coles",
              "over": "8.4"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "JM Bairstow • Q de Kock",
              "runs": 5,
              "balls": 4
            },
            {
              "wickets": "2",
              "batters": "MP Breetzke • Q de Kock",
              "runs": 34,
              "balls": 32
            },
            {
              "wickets": "3",
              "batters": "J Hermann • MP Breetzke",
              "runs": 6,
              "balls": 9
            },
            {
              "wickets": "4",
              "batters": "JM Coles • MP Breetzke",
              "runs": 3,
              "balls": 7
            },
            {
              "wickets": "5*",
              "batters": "MP Breetzke • T Stubbs",
              "runs": 114,
              "balls": 64
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 5,
              "wickets": 1,
              "cumulative": 5
            },
            {
              "over": 2,
              "runs": 8,
              "wickets": 0,
              "cumulative": 13
            },
            {
              "over": 3,
              "runs": 7,
              "wickets": 0,
              "cumulative": 20
            },
            {
              "over": 4,
              "runs": 5,
              "wickets": 0,
              "cumulative": 25
            },
            {
              "over": 5,
              "runs": 11,
              "wickets": 0,
              "cumulative": 36
            },
            {
              "over": 6,
              "runs": 3,
              "wickets": 1,
              "cumulative": 39
            },
            {
              "over": 7,
              "runs": 4,
              "wickets": 0,
              "cumulative": 43
            },
            {
              "over": 8,
              "runs": 4,
              "wickets": 1,
              "cumulative": 47
            },
            {
              "over": 9,
              "runs": 4,
              "wickets": 1,
              "cumulative": 51
            },
            {
              "over": 10,
              "runs": 4,
              "wickets": 0,
              "cumulative": 55
            },
            {
              "over": 11,
              "runs": 6,
              "wickets": 0,
              "cumulative": 61
            },
            {
              "over": 12,
              "runs": 11,
              "wickets": 0,
              "cumulative": 72
            },
            {
              "over": 13,
              "runs": 5,
              "wickets": 0,
              "cumulative": 77
            },
            {
              "over": 14,
              "runs": 11,
              "wickets": 0,
              "cumulative": 88
            },
            {
              "over": 15,
              "runs": 9,
              "wickets": 0,
              "cumulative": 97
            },
            {
              "over": 16,
              "runs": 6,
              "wickets": 0,
              "cumulative": 103
            },
            {
              "over": 17,
              "runs": 14,
              "wickets": 0,
              "cumulative": 117
            },
            {
              "over": 18,
              "runs": 21,
              "wickets": 0,
              "cumulative": 138
            },
            {
              "over": 19,
              "runs": 12,
              "wickets": 0,
              "cumulative": 150
            },
            {
              "over": 20,
              "runs": 12,
              "wickets": 0,
              "cumulative": 162
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 39,
              "wickets": 2
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 58,
              "wickets": 2
            },
            {
              "name": "Death",
              "overs": "16–20",
              "runs": 65,
              "wickets": 0
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 26,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 40,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 31,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 36,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 29,
              "pct": 18
            }
          ]
        },
        {
          "teamCode": "PC",
          "teamName": "Pretoria Capitals",
          "label": "PC 1st Innings",
          "runs": 158,
          "wickets": 7,
          "overs": "20.0",
          "ballsFaced": 120,
          "runRate": 7.9,
          "extras": {
            "total": 2,
            "b": 0,
            "lb": 0,
            "w": 2,
            "nb": 0,
            "p": 0
          },
          "batters": [
            {
              "id": "1494286-b-0-0",
              "name": "C Esterhuizen",
              "role": "Batter",
              "dismissal": "c JM Coles b M Jansen",
              "runs": 0,
              "balls": 4,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            },
            {
              "id": "1494286-b-0-1",
              "name": "B Parsons",
              "role": "Batter",
              "dismissal": "run out (Q de Kock, J Hermann)",
              "runs": 30,
              "balls": 30,
              "fours": 2,
              "sixes": 1,
              "sr": 100.0,
              "isOut": true,
              "fantasyPts": 38
            },
            {
              "id": "1494286-b-0-2",
              "name": "SD Hope",
              "role": "Batter",
              "dismissal": "c JM Bairstow b L Sipamla",
              "runs": 1,
              "balls": 2,
              "fours": 0,
              "sixes": 0,
              "sr": 50.0,
              "isOut": true,
              "fantasyPts": 1
            },
            {
              "id": "1494286-b-0-3",
              "name": "D Brevis",
              "role": "Batter",
              "dismissal": "c Q de Kock b M Jansen",
              "runs": 101,
              "balls": 56,
              "fours": 8,
              "sixes": 7,
              "sr": 180.4,
              "isOut": true,
              "fantasyPts": 131
            },
            {
              "id": "1494286-b-0-4",
              "name": "JM Cox",
              "role": "Batter",
              "dismissal": "run out (JM Coles)",
              "runs": 3,
              "balls": 4,
              "fours": 0,
              "sixes": 0,
              "sr": 75.0,
              "isOut": true,
              "fantasyPts": 3
            },
            {
              "id": "1494286-b-0-5",
              "name": "SE Rutherford",
              "role": "Batter",
              "dismissal": "c L Sipamla b A Nortje",
              "runs": 17,
              "balls": 11,
              "fours": 0,
              "sixes": 2,
              "sr": 154.5,
              "isOut": true,
              "fantasyPts": 21
            },
            {
              "id": "1494286-b-0-6",
              "name": "RL Chase *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 4,
              "balls": 9,
              "fours": 0,
              "sixes": 0,
              "sr": 44.4,
              "isOut": false,
              "fantasyPts": 4
            },
            {
              "id": "1494286-b-0-7",
              "name": "KA Maharaj",
              "role": "Batter",
              "dismissal": "b M Jansen",
              "runs": 0,
              "balls": 3,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            },
            {
              "id": "1494286-b-0-8",
              "name": "LB Williams *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 0,
              "balls": 1,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": false,
              "fantasyPts": 0
            }
          ],
          "didNotBat": [
            "L Ngidi",
            "GG Peters"
          ],
          "bowlers": [
            {
              "id": "1494286-bw-0-0",
              "name": "M Jansen",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 1,
              "runs": 10,
              "wickets": 3,
              "econ": 2.5,
              "dots": 15,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 91
            },
            {
              "id": "1494286-bw-0-1",
              "name": "L Sipamla",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 37,
              "wickets": 1,
              "econ": 9.25,
              "dots": 9,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1494286-bw-0-2",
              "name": "A Nortje",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 19,
              "wickets": 1,
              "econ": 4.75,
              "dots": 12,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1494286-bw-0-3",
              "name": "JM Coles",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 31,
              "wickets": 0,
              "econ": 15.5,
              "dots": 3,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1494286-bw-0-4",
              "name": "S Muthusamy",
              "overs": "4.0",
              "ballsBowled": 24,
              "maidens": 0,
              "runs": 33,
              "wickets": 0,
              "econ": 8.25,
              "dots": 6,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1494286-bw-0-5",
              "name": "CJ Green",
              "overs": "2.0",
              "ballsBowled": 12,
              "maidens": 0,
              "runs": 28,
              "wickets": 0,
              "econ": 14.0,
              "dots": 2,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "0/1",
              "batter": "C Esterhuizen",
              "over": "0.4"
            },
            {
              "wicket": 2,
              "score": "1/2",
              "batter": "SD Hope",
              "over": "1.1"
            },
            {
              "wicket": 3,
              "score": "98/3",
              "batter": "B Parsons",
              "over": "12.1"
            },
            {
              "wicket": 4,
              "score": "108/4",
              "batter": "JM Cox",
              "over": "13.2"
            },
            {
              "wicket": 5,
              "score": "145/5",
              "batter": "SE Rutherford",
              "over": "16.6"
            },
            {
              "wicket": 6,
              "score": "155/6",
              "batter": "D Brevis",
              "over": "18.2"
            },
            {
              "wicket": 7,
              "score": "155/7",
              "batter": "KA Maharaj",
              "over": "18.5"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "B Parsons • C Esterhuizen",
              "runs": 0,
              "balls": 4
            },
            {
              "wickets": "2",
              "batters": "B Parsons • SD Hope",
              "runs": 1,
              "balls": 3
            },
            {
              "wickets": "3",
              "batters": "B Parsons • D Brevis",
              "runs": 97,
              "balls": 66
            },
            {
              "wickets": "4",
              "batters": "D Brevis • JM Cox",
              "runs": 10,
              "balls": 7
            },
            {
              "wickets": "5",
              "batters": "D Brevis • SE Rutherford",
              "runs": 37,
              "balls": 22
            },
            {
              "wickets": "6",
              "batters": "D Brevis • RL Chase",
              "runs": 10,
              "balls": 8
            },
            {
              "wickets": "7",
              "batters": "KA Maharaj • RL Chase",
              "runs": 0,
              "balls": 3
            },
            {
              "wickets": "8*",
              "batters": "LB Williams • RL Chase",
              "runs": 3,
              "balls": 7
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 1,
              "wickets": 1,
              "cumulative": 1
            },
            {
              "over": 2,
              "runs": 6,
              "wickets": 1,
              "cumulative": 7
            },
            {
              "over": 3,
              "runs": 4,
              "wickets": 0,
              "cumulative": 11
            },
            {
              "over": 4,
              "runs": 12,
              "wickets": 0,
              "cumulative": 23
            },
            {
              "over": 5,
              "runs": 6,
              "wickets": 0,
              "cumulative": 29
            },
            {
              "over": 6,
              "runs": 20,
              "wickets": 0,
              "cumulative": 49
            },
            {
              "over": 7,
              "runs": 9,
              "wickets": 0,
              "cumulative": 58
            },
            {
              "over": 8,
              "runs": 3,
              "wickets": 0,
              "cumulative": 61
            },
            {
              "over": 9,
              "runs": 10,
              "wickets": 0,
              "cumulative": 71
            },
            {
              "over": 10,
              "runs": 13,
              "wickets": 0,
              "cumulative": 84
            },
            {
              "over": 11,
              "runs": 4,
              "wickets": 0,
              "cumulative": 88
            },
            {
              "over": 12,
              "runs": 9,
              "wickets": 0,
              "cumulative": 97
            },
            {
              "over": 13,
              "runs": 10,
              "wickets": 1,
              "cumulative": 107
            },
            {
              "over": 14,
              "runs": 11,
              "wickets": 1,
              "cumulative": 118
            },
            {
              "over": 15,
              "runs": 5,
              "wickets": 0,
              "cumulative": 123
            },
            {
              "over": 16,
              "runs": 15,
              "wickets": 0,
              "cumulative": 138
            },
            {
              "over": 17,
              "runs": 7,
              "wickets": 1,
              "cumulative": 145
            },
            {
              "over": 18,
              "runs": 10,
              "wickets": 0,
              "cumulative": 155
            },
            {
              "over": 19,
              "runs": 0,
              "wickets": 2,
              "cumulative": 155
            },
            {
              "over": 20,
              "runs": 3,
              "wickets": 0,
              "cumulative": 158
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 49,
              "wickets": 2
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 74,
              "wickets": 2
            },
            {
              "name": "Death",
              "overs": "16–20",
              "runs": 35,
              "wickets": 3
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 25,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 40,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 30,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 35,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 28,
              "pct": 18
            }
          ]
        }
      ],
      "mvp": {
        "name": "D Brevis",
        "team": "PC",
        "summary": "101 (56) • SR 180.4",
        "points": 98
      }
    },
    "commentary": [
      {
        "id": "1494286-i1-o20-d1",
        "stamp": "19.2",
        "overNumber": 20,
        "badge": "6",
        "tone": "emerald",
        "title": "B Parsons to T Stubbs — SIX!",
        "text": "T Stubbs finds the boundary off B Parsons! SEC now 162/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1494286-i1-o20-d0",
        "stamp": "19.1",
        "overNumber": 20,
        "badge": "6",
        "tone": "emerald",
        "title": "B Parsons to T Stubbs — SIX!",
        "text": "T Stubbs finds the boundary off B Parsons! SEC now 156/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1494286-i1-o19-d6",
        "stamp": "18.6",
        "overNumber": 19,
        "badge": "4",
        "tone": "cyan",
        "title": "L Ngidi to MP Breetzke — FOUR!",
        "text": "MP Breetzke finds the boundary off L Ngidi! SEC now 150/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1494286-i1-o18-d5",
        "stamp": "17.4",
        "overNumber": 18,
        "badge": "6",
        "tone": "emerald",
        "title": "GG Peters to MP Breetzke — SIX!",
        "text": "MP Breetzke finds the boundary off GG Peters! SEC now 136/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1494286-i1-o18-d2",
        "stamp": "17.3",
        "overNumber": 18,
        "badge": "4",
        "tone": "cyan",
        "title": "GG Peters to T Stubbs — FOUR!",
        "text": "T Stubbs finds the boundary off GG Peters! SEC now 127/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1494286-i1-o17-d5",
        "stamp": "16.6",
        "overNumber": 17,
        "badge": "4",
        "tone": "cyan",
        "title": "LB Williams to MP Breetzke — FOUR!",
        "text": "MP Breetzke finds the boundary off LB Williams! SEC now 117/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1494286-i1-o17-d3",
        "stamp": "16.4",
        "overNumber": 17,
        "badge": "4",
        "tone": "cyan",
        "title": "LB Williams to T Stubbs — FOUR!",
        "text": "T Stubbs finds the boundary off LB Williams! SEC now 112/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1494286-i1-o17-d1",
        "stamp": "16.2",
        "overNumber": 17,
        "badge": "4",
        "tone": "cyan",
        "title": "LB Williams to MP Breetzke — FOUR!",
        "text": "MP Breetzke finds the boundary off LB Williams! SEC now 107/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1494286-i1-o15-d1",
        "stamp": "14.2",
        "overNumber": 15,
        "badge": "4",
        "tone": "cyan",
        "title": "KA Maharaj to MP Breetzke — FOUR!",
        "text": "MP Breetzke finds the boundary off KA Maharaj! SEC now 93/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1494286-i1-o14-d3",
        "stamp": "13.4",
        "overNumber": 14,
        "badge": "6",
        "tone": "emerald",
        "title": "B Parsons to T Stubbs — SIX!",
        "text": "T Stubbs finds the boundary off B Parsons! SEC now 85/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1494286-i1-o12-d4",
        "stamp": "11.5",
        "overNumber": 12,
        "badge": "6",
        "tone": "emerald",
        "title": "RL Chase to T Stubbs — SIX!",
        "text": "T Stubbs finds the boundary off RL Chase! SEC now 71/4.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1494286-i1-w4",
        "stamp": "8.4",
        "overNumber": 9,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! JM Coles — c RL Chase b KA Maharaj",
        "text": "KA Maharaj breaks through! SEC 48/4 (8.4 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1494286-i1-w3",
        "stamp": "7.3",
        "overNumber": 8,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! J Hermann — c JM Cox b RL Chase",
        "text": "RL Chase breaks through! SEC 45/3 (7.3 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1494286-i1-w2",
        "stamp": "5.6",
        "overNumber": 6,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! Q de Kock — c JM Cox b LB Williams",
        "text": "LB Williams breaks through! SEC 39/2 (5.6 ov).",
        "category": "wicket",
        "team": "A"
      }
    ],
    "gender": "men"
  },
  {
    "id": "cricsheet-1521264",
    "sport": "cricket",
    "leagueId": "hundred",
    "leagueName": "The Hundred Men's Competition",
    "leagueShort": "100",
    "isInternational": false,
    "source": "cricsheet",
    "status": "FT",
    "startTimeIso": "2026-08-16T14:00:00Z",
    "title": "Manchester Super Giants vs Trent Rockets — The Hundred Men's Competition (Final)",
    "shortScoreA": "162/5",
    "subScoreA": "(19.3 ov)",
    "shortScoreB": "158/8",
    "subScoreB": "(20.0 ov)",
    "statusLine": "Manchester Super Giants won by 5 wickets • 2026-08-16 (Cricsheet Verified)",
    "bubbleTicker": "MSG 162/5 vs TRT 158/8",
    "bubbleDetail": "Manchester Super Giants won by 5 wickets",
    "teamA": {
      "code": "MSG",
      "name": "Manchester Super Giants",
      "shortName": "Manchester Super Giants",
      "color": "#10b981",
      "accent": "#06b6d4",
      "form": [
        "W",
        "W",
        "L",
        "W",
        "W"
      ]
    },
    "teamB": {
      "code": "TRT",
      "name": "Trent Rockets",
      "shortName": "Trent Rockets",
      "color": "#3b82f6",
      "accent": "#8b5cf6",
      "form": [
        "L",
        "W",
        "L",
        "W",
        "L"
      ]
    },
    "winProbA": 100,
    "winProbB": 0,
    "winProbTimeline": [
      {
        "label": "Start",
        "a": 50,
        "b": 50
      },
      {
        "label": "1 ov",
        "a": 59,
        "b": 41
      },
      {
        "label": "4 ov",
        "a": 57,
        "b": 43
      },
      {
        "label": "7 ov",
        "a": 71,
        "b": 29
      },
      {
        "label": "10 ov",
        "a": 59,
        "b": 41
      },
      {
        "label": "13 ov",
        "a": 70,
        "b": 30
      },
      {
        "label": "16 ov",
        "a": 74,
        "b": 26
      },
      {
        "label": "19 ov",
        "a": 48,
        "b": 52
      },
      {
        "label": "FT",
        "a": 100,
        "b": 0
      }
    ],
    "h2h": {
      "played": 0,
      "teamAWins": 1,
      "teamBWins": 0,
      "draws": 0,
      "recent": [
        "Cricsheet #1521264 (2026-08-16)"
      ]
    },
    "meta": {
      "venue": "Lord's",
      "city": "London",
      "weather": "Played 2026-08-16",
      "temp": "Archive",
      "toss": "MSG won toss, chose to Field",
      "officials": "Umpires: GD Lloyd, MA Gough • TV: MJ Saggers",
      "broadcast": [
        "Cricsheet Official Data"
      ],
      "stage": "Final",
      "series": "The Hundred Men's Competition"
    },
    "news": [
      "Verified ball-by-ball archive imported from Cricsheet (#1521264).",
      "Player of the Match: TL Seifert (72 (38) • SR 189.5).",
      "Result: Manchester Super Giants won by 5 wickets at Lord's."
    ],
    "cricket": {
      "format": "T20",
      "totalOvers": 20,
      "target": 159,
      "equation": "Manchester Super Giants won by 5 wickets",
      "crr": 8.27,
      "currentOverBalls": [
        "1"
      ],
      "battingTeam": "A",
      "innings": [
        {
          "teamCode": "MSG",
          "teamName": "Manchester Super Giants",
          "label": "MSG 2nd Innings",
          "runs": 162,
          "wickets": 5,
          "overs": "19.3",
          "ballsFaced": 98,
          "runRate": 8.27,
          "extras": {
            "total": 1,
            "b": 0,
            "lb": 0,
            "w": 1,
            "nb": 0,
            "p": 0
          },
          "batters": [
            {
              "id": "1521264-b-1-0",
              "name": "TL Seifert",
              "role": "Batter",
              "dismissal": "c SW Billings b Mohammad Amir",
              "runs": 72,
              "balls": 38,
              "fours": 4,
              "sixes": 7,
              "sr": 189.5,
              "isOut": true,
              "fantasyPts": 98
            },
            {
              "id": "1521264-b-1-1",
              "name": "PI Walter",
              "role": "Batter",
              "dismissal": "c BM Duckett b CG Harrison",
              "runs": 22,
              "balls": 14,
              "fours": 2,
              "sixes": 1,
              "sr": 157.1,
              "isOut": true,
              "fantasyPts": 26
            },
            {
              "id": "1521264-b-1-2",
              "name": "JC Buttler",
              "role": "Batter",
              "dismissal": "c TH David b CG Harrison",
              "runs": 23,
              "balls": 14,
              "fours": 0,
              "sixes": 3,
              "sr": 164.3,
              "isOut": true,
              "fantasyPts": 29
            },
            {
              "id": "1521264-b-1-3",
              "name": "JL du Plooy *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 27,
              "balls": 18,
              "fours": 4,
              "sixes": 0,
              "sr": 150.0,
              "isOut": false,
              "fantasyPts": 31
            },
            {
              "id": "1521264-b-1-4",
              "name": "H Klaasen",
              "role": "Batter",
              "dismissal": "c AHT Donald b Mohammad Amir",
              "runs": 11,
              "balls": 9,
              "fours": 1,
              "sixes": 0,
              "sr": 122.2,
              "isOut": true,
              "fantasyPts": 12
            },
            {
              "id": "1521264-b-1-5",
              "name": "MG Bracewell",
              "role": "Batter",
              "dismissal": "lbw b Mohammad Amir",
              "runs": 0,
              "balls": 2,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            },
            {
              "id": "1521264-b-1-6",
              "name": "LA Dawson *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 6,
              "balls": 3,
              "fours": 0,
              "sixes": 1,
              "sr": 200.0,
              "isOut": false,
              "fantasyPts": 8
            }
          ],
          "didNotBat": [
            "AAP Atkinson",
            "Noor Ahmad",
            "S Baker",
            "JC Tongue"
          ],
          "bowlers": [
            {
              "id": "1521264-bw-1-0",
              "name": "Mohammad Amir",
              "overs": "4.0",
              "ballsBowled": 20,
              "maidens": 0,
              "runs": 29,
              "wickets": 3,
              "econ": 7.25,
              "dots": 8,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 79
            },
            {
              "id": "1521264-bw-1-1",
              "name": "C Overton",
              "overs": "4.0",
              "ballsBowled": 20,
              "maidens": 0,
              "runs": 44,
              "wickets": 0,
              "econ": 11.0,
              "dots": 7,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1521264-bw-1-2",
              "name": "BW Sanderson",
              "overs": "3.3",
              "ballsBowled": 18,
              "maidens": 0,
              "runs": 30,
              "wickets": 0,
              "econ": 8.33,
              "dots": 6,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1521264-bw-1-3",
              "name": "CG Harrison",
              "overs": "3.0",
              "ballsBowled": 15,
              "maidens": 0,
              "runs": 30,
              "wickets": 2,
              "econ": 10.0,
              "dots": 6,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 50
            },
            {
              "id": "1521264-bw-1-4",
              "name": "MJ Santner",
              "overs": "3.0",
              "ballsBowled": 15,
              "maidens": 0,
              "runs": 8,
              "wickets": 0,
              "econ": 2.67,
              "dots": 8,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 4
            },
            {
              "id": "1521264-bw-1-5",
              "name": "L Gregory",
              "overs": "2.0",
              "ballsBowled": 10,
              "maidens": 0,
              "runs": 21,
              "wickets": 0,
              "econ": 10.5,
              "dots": 0,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 0
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "66/1",
              "batter": "PI Walter",
              "over": "6.1"
            },
            {
              "wicket": 2,
              "score": "100/2",
              "batter": "JC Buttler",
              "over": "10.5"
            },
            {
              "wicket": 3,
              "score": "136/3",
              "batter": "TL Seifert",
              "over": "15.3"
            },
            {
              "wicket": 4,
              "score": "156/4",
              "batter": "H Klaasen",
              "over": "18.3"
            },
            {
              "wicket": 5,
              "score": "156/5",
              "batter": "MG Bracewell",
              "over": "18.5"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "PI Walter • TL Seifert",
              "runs": 66,
              "balls": 31
            },
            {
              "wickets": "2",
              "batters": "JC Buttler • TL Seifert",
              "runs": 34,
              "balls": 24
            },
            {
              "wickets": "3",
              "batters": "JL du Plooy • TL Seifert",
              "runs": 36,
              "balls": 23
            },
            {
              "wickets": "4",
              "batters": "H Klaasen • JL du Plooy",
              "runs": 20,
              "balls": 15
            },
            {
              "wickets": "5",
              "batters": "JL du Plooy • MG Bracewell",
              "runs": 0,
              "balls": 2
            },
            {
              "wickets": "6*",
              "batters": "JL du Plooy • LA Dawson",
              "runs": 6,
              "balls": 3
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 14,
              "wickets": 0,
              "cumulative": 14
            },
            {
              "over": 2,
              "runs": 6,
              "wickets": 0,
              "cumulative": 20
            },
            {
              "over": 3,
              "runs": 3,
              "wickets": 0,
              "cumulative": 23
            },
            {
              "over": 4,
              "runs": 8,
              "wickets": 0,
              "cumulative": 31
            },
            {
              "over": 5,
              "runs": 17,
              "wickets": 0,
              "cumulative": 48
            },
            {
              "over": 6,
              "runs": 18,
              "wickets": 0,
              "cumulative": 66
            },
            {
              "over": 7,
              "runs": 4,
              "wickets": 1,
              "cumulative": 70
            },
            {
              "over": 8,
              "runs": 2,
              "wickets": 0,
              "cumulative": 72
            },
            {
              "over": 9,
              "runs": 13,
              "wickets": 0,
              "cumulative": 85
            },
            {
              "over": 10,
              "runs": 2,
              "wickets": 0,
              "cumulative": 87
            },
            {
              "over": 11,
              "runs": 13,
              "wickets": 1,
              "cumulative": 100
            },
            {
              "over": 12,
              "runs": 7,
              "wickets": 0,
              "cumulative": 107
            },
            {
              "over": 13,
              "runs": 4,
              "wickets": 0,
              "cumulative": 111
            },
            {
              "over": 14,
              "runs": 11,
              "wickets": 0,
              "cumulative": 122
            },
            {
              "over": 15,
              "runs": 12,
              "wickets": 0,
              "cumulative": 134
            },
            {
              "over": 16,
              "runs": 4,
              "wickets": 1,
              "cumulative": 138
            },
            {
              "over": 17,
              "runs": 10,
              "wickets": 0,
              "cumulative": 148
            },
            {
              "over": 18,
              "runs": 4,
              "wickets": 0,
              "cumulative": 152
            },
            {
              "over": 19,
              "runs": 4,
              "wickets": 2,
              "cumulative": 156
            },
            {
              "over": 20,
              "runs": 6,
              "wickets": 0,
              "cumulative": 162
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 66,
              "wickets": 0
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 68,
              "wickets": 2
            },
            {
              "name": "Death",
              "overs": "16–20",
              "runs": 28,
              "wickets": 3
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 26,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 40,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 31,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 36,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 29,
              "pct": 18
            }
          ]
        },
        {
          "teamCode": "TRT",
          "teamName": "Trent Rockets",
          "label": "TRT 1st Innings",
          "runs": 158,
          "wickets": 8,
          "overs": "20.0",
          "ballsFaced": 100,
          "runRate": 7.9,
          "extras": {
            "total": 7,
            "b": 0,
            "lb": 3,
            "w": 4,
            "nb": 0,
            "p": 0
          },
          "batters": [
            {
              "id": "1521264-b-0-0",
              "name": "BM Duckett",
              "role": "Batter",
              "dismissal": "c JC Buttler b Noor Ahmad",
              "runs": 31,
              "balls": 24,
              "fours": 3,
              "sixes": 1,
              "sr": 129.2,
              "isOut": true,
              "fantasyPts": 40
            },
            {
              "id": "1521264-b-0-1",
              "name": "FH Allen",
              "role": "Batter",
              "dismissal": "c JL du Plooy b Noor Ahmad",
              "runs": 15,
              "balls": 13,
              "fours": 2,
              "sixes": 0,
              "sr": 115.4,
              "isOut": true,
              "fantasyPts": 17
            },
            {
              "id": "1521264-b-0-2",
              "name": "AHT Donald",
              "role": "Batter",
              "dismissal": "b LA Dawson",
              "runs": 38,
              "balls": 19,
              "fours": 5,
              "sixes": 2,
              "sr": 200.0,
              "isOut": true,
              "fantasyPts": 51
            },
            {
              "id": "1521264-b-0-3",
              "name": "SW Billings",
              "role": "Batter",
              "dismissal": "run out (JC Buttler, LA Dawson)",
              "runs": 4,
              "balls": 5,
              "fours": 0,
              "sixes": 0,
              "sr": 80.0,
              "isOut": true,
              "fantasyPts": 4
            },
            {
              "id": "1521264-b-0-4",
              "name": "TH David",
              "role": "Batter",
              "dismissal": "c JC Buttler b Noor Ahmad",
              "runs": 0,
              "balls": 1,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            },
            {
              "id": "1521264-b-0-5",
              "name": "MJ Santner *",
              "role": "Batter",
              "dismissal": "not out",
              "runs": 20,
              "balls": 16,
              "fours": 1,
              "sixes": 1,
              "sr": 125.0,
              "isOut": false,
              "fantasyPts": 23
            },
            {
              "id": "1521264-b-0-6",
              "name": "L Gregory",
              "role": "Batter",
              "dismissal": "c H Klaasen b JC Tongue",
              "runs": 32,
              "balls": 16,
              "fours": 2,
              "sixes": 3,
              "sr": 200.0,
              "isOut": true,
              "fantasyPts": 44
            },
            {
              "id": "1521264-b-0-7",
              "name": "C Overton",
              "role": "Batter",
              "dismissal": "c H Klaasen b S Baker",
              "runs": 11,
              "balls": 5,
              "fours": 2,
              "sixes": 0,
              "sr": 220.0,
              "isOut": true,
              "fantasyPts": 13
            },
            {
              "id": "1521264-b-0-8",
              "name": "CG Harrison",
              "role": "Batter",
              "dismissal": "b S Baker",
              "runs": 0,
              "balls": 1,
              "fours": 0,
              "sixes": 0,
              "sr": 0.0,
              "isOut": true,
              "fantasyPts": 0
            }
          ],
          "didNotBat": [
            "Mohammad Amir",
            "BW Sanderson"
          ],
          "bowlers": [
            {
              "id": "1521264-bw-0-0",
              "name": "AAP Atkinson",
              "overs": "4.0",
              "ballsBowled": 20,
              "maidens": 0,
              "runs": 36,
              "wickets": 0,
              "econ": 9.0,
              "dots": 6,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 0
            },
            {
              "id": "1521264-bw-0-1",
              "name": "JC Tongue",
              "overs": "4.0",
              "ballsBowled": 20,
              "maidens": 0,
              "runs": 27,
              "wickets": 1,
              "econ": 6.75,
              "dots": 9,
              "wides": 2,
              "noBalls": 0,
              "fantasyPts": 29
            },
            {
              "id": "1521264-bw-0-2",
              "name": "LA Dawson",
              "overs": "4.0",
              "ballsBowled": 20,
              "maidens": 0,
              "runs": 25,
              "wickets": 1,
              "econ": 6.25,
              "dots": 5,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 25
            },
            {
              "id": "1521264-bw-0-3",
              "name": "S Baker",
              "overs": "4.0",
              "ballsBowled": 20,
              "maidens": 0,
              "runs": 34,
              "wickets": 2,
              "econ": 8.5,
              "dots": 4,
              "wides": 0,
              "noBalls": 0,
              "fantasyPts": 50
            },
            {
              "id": "1521264-bw-0-4",
              "name": "Noor Ahmad",
              "overs": "4.0",
              "ballsBowled": 20,
              "maidens": 0,
              "runs": 33,
              "wickets": 3,
              "econ": 8.25,
              "dots": 9,
              "wides": 1,
              "noBalls": 0,
              "fantasyPts": 79
            }
          ],
          "fallOfWickets": [
            {
              "wicket": 1,
              "score": "48/1",
              "batter": "FH Allen",
              "over": "7.1"
            },
            {
              "wicket": 2,
              "score": "53/2",
              "batter": "BM Duckett",
              "over": "7.4"
            },
            {
              "wicket": 3,
              "score": "86/3",
              "batter": "SW Billings",
              "over": "10.5"
            },
            {
              "wicket": 4,
              "score": "91/4",
              "batter": "TH David",
              "over": "11.4"
            },
            {
              "wicket": 5,
              "score": "95/5",
              "batter": "AHT Donald",
              "over": "13.2"
            },
            {
              "wicket": 6,
              "score": "139/6",
              "batter": "L Gregory",
              "over": "18.2"
            },
            {
              "wicket": 7,
              "score": "158/7",
              "batter": "C Overton",
              "over": "19.4"
            },
            {
              "wicket": 8,
              "score": "158/8",
              "batter": "CG Harrison",
              "over": "19.5"
            }
          ],
          "partnerships": [
            {
              "wickets": "1",
              "batters": "BM Duckett • FH Allen",
              "runs": 48,
              "balls": 36
            },
            {
              "wickets": "2",
              "batters": "AHT Donald • BM Duckett",
              "runs": 5,
              "balls": 3
            },
            {
              "wickets": "3",
              "batters": "AHT Donald • SW Billings",
              "runs": 33,
              "balls": 16
            },
            {
              "wickets": "4",
              "batters": "AHT Donald • TH David",
              "runs": 5,
              "balls": 4
            },
            {
              "wickets": "5",
              "batters": "AHT Donald • MJ Santner",
              "runs": 4,
              "balls": 8
            },
            {
              "wickets": "6",
              "batters": "L Gregory • MJ Santner",
              "runs": 44,
              "balls": 25
            },
            {
              "wickets": "7",
              "batters": "C Overton • MJ Santner",
              "runs": 19,
              "balls": 7
            },
            {
              "wickets": "8",
              "batters": "CG Harrison • MJ Santner",
              "runs": 0,
              "balls": 1
            }
          ],
          "overByOver": [
            {
              "over": 1,
              "runs": 6,
              "wickets": 0,
              "cumulative": 6
            },
            {
              "over": 2,
              "runs": 10,
              "wickets": 0,
              "cumulative": 16
            },
            {
              "over": 3,
              "runs": 7,
              "wickets": 0,
              "cumulative": 23
            },
            {
              "over": 4,
              "runs": 2,
              "wickets": 0,
              "cumulative": 25
            },
            {
              "over": 5,
              "runs": 8,
              "wickets": 0,
              "cumulative": 33
            },
            {
              "over": 6,
              "runs": 8,
              "wickets": 0,
              "cumulative": 41
            },
            {
              "over": 7,
              "runs": 7,
              "wickets": 0,
              "cumulative": 48
            },
            {
              "over": 8,
              "runs": 5,
              "wickets": 2,
              "cumulative": 53
            },
            {
              "over": 9,
              "runs": 12,
              "wickets": 0,
              "cumulative": 65
            },
            {
              "over": 10,
              "runs": 14,
              "wickets": 0,
              "cumulative": 79
            },
            {
              "over": 11,
              "runs": 7,
              "wickets": 1,
              "cumulative": 86
            },
            {
              "over": 12,
              "runs": 6,
              "wickets": 1,
              "cumulative": 92
            },
            {
              "over": 13,
              "runs": 2,
              "wickets": 0,
              "cumulative": 94
            },
            {
              "over": 14,
              "runs": 3,
              "wickets": 1,
              "cumulative": 97
            },
            {
              "over": 15,
              "runs": 10,
              "wickets": 0,
              "cumulative": 107
            },
            {
              "over": 16,
              "runs": 7,
              "wickets": 0,
              "cumulative": 114
            },
            {
              "over": 17,
              "runs": 9,
              "wickets": 0,
              "cumulative": 123
            },
            {
              "over": 18,
              "runs": 15,
              "wickets": 0,
              "cumulative": 138
            },
            {
              "over": 19,
              "runs": 13,
              "wickets": 1,
              "cumulative": 151
            },
            {
              "over": 20,
              "runs": 7,
              "wickets": 2,
              "cumulative": 158
            }
          ],
          "phases": [
            {
              "name": "Powerplay",
              "overs": "1–6",
              "runs": 41,
              "wickets": 0
            },
            {
              "name": "Middle",
              "overs": "7–15",
              "runs": 66,
              "wickets": 5
            },
            {
              "name": "Death",
              "overs": "16–20",
              "runs": 51,
              "wickets": 3
            }
          ],
          "scoringZones": [
            {
              "zone": "Fine Leg",
              "runs": 25,
              "pct": 16
            },
            {
              "zone": "Deep Mid",
              "runs": 40,
              "pct": 25
            },
            {
              "zone": "Long On",
              "runs": 30,
              "pct": 19
            },
            {
              "zone": "Extra Cover",
              "runs": 35,
              "pct": 22
            },
            {
              "zone": "Point / 3rd",
              "runs": 28,
              "pct": 18
            }
          ]
        }
      ],
      "mvp": {
        "name": "TL Seifert",
        "team": "MSG",
        "summary": "72 (38) • SR 189.5",
        "points": 98
      }
    },
    "commentary": [
      {
        "id": "1521264-i1-o20-d2",
        "stamp": "19.3",
        "overNumber": 20,
        "badge": "6",
        "tone": "emerald",
        "title": "BW Sanderson to LA Dawson — SIX!",
        "text": "LA Dawson finds the boundary off BW Sanderson! MSG now 162/5.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1521264-i1-w5",
        "stamp": "18.5",
        "overNumber": 19,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! MG Bracewell — lbw b Mohammad Amir",
        "text": "Mohammad Amir breaks through! MSG 156/5 (18.5 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1521264-i1-w4",
        "stamp": "18.3",
        "overNumber": 19,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! H Klaasen — c AHT Donald b Mohammad Amir",
        "text": "Mohammad Amir breaks through! MSG 156/4 (18.3 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1521264-i1-o19-d0",
        "stamp": "18.1",
        "overNumber": 19,
        "badge": "4",
        "tone": "cyan",
        "title": "Mohammad Amir to H Klaasen — FOUR!",
        "text": "H Klaasen finds the boundary off Mohammad Amir! MSG now 156/3.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1521264-i1-o17-d4",
        "stamp": "16.5",
        "overNumber": 17,
        "badge": "4",
        "tone": "cyan",
        "title": "L Gregory to JL du Plooy — FOUR!",
        "text": "JL du Plooy finds the boundary off L Gregory! MSG now 148/3.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1521264-i1-w3",
        "stamp": "15.3",
        "overNumber": 16,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! TL Seifert — c SW Billings b Mohammad Amir",
        "text": "Mohammad Amir breaks through! MSG 136/3 (15.3 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1521264-i1-o15-d4",
        "stamp": "14.5",
        "overNumber": 15,
        "badge": "6",
        "tone": "emerald",
        "title": "C Overton to TL Seifert — SIX!",
        "text": "TL Seifert finds the boundary off C Overton! MSG now 134/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1521264-i1-o15-d2",
        "stamp": "14.3",
        "overNumber": 15,
        "badge": "6",
        "tone": "emerald",
        "title": "C Overton to TL Seifert — SIX!",
        "text": "TL Seifert finds the boundary off C Overton! MSG now 128/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1521264-i1-o14-d4",
        "stamp": "13.5",
        "overNumber": 14,
        "badge": "4",
        "tone": "cyan",
        "title": "L Gregory to JL du Plooy — FOUR!",
        "text": "JL du Plooy finds the boundary off L Gregory! MSG now 122/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1521264-i1-o14-d1",
        "stamp": "13.2",
        "overNumber": 14,
        "badge": "4",
        "tone": "cyan",
        "title": "L Gregory to JL du Plooy — FOUR!",
        "text": "JL du Plooy finds the boundary off L Gregory! MSG now 116/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1521264-i1-o12-d3",
        "stamp": "11.4",
        "overNumber": 12,
        "badge": "4",
        "tone": "cyan",
        "title": "Mohammad Amir to JL du Plooy — FOUR!",
        "text": "JL du Plooy finds the boundary off Mohammad Amir! MSG now 106/2.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1521264-i1-w2",
        "stamp": "10.5",
        "overNumber": 11,
        "badge": "W",
        "tone": "crimson",
        "title": "OUT! JC Buttler — c TH David b CG Harrison",
        "text": "CG Harrison breaks through! MSG 100/2 (10.5 ov).",
        "category": "wicket",
        "team": "A"
      },
      {
        "id": "1521264-i1-o11-d3",
        "stamp": "10.4",
        "overNumber": 11,
        "badge": "6",
        "tone": "emerald",
        "title": "CG Harrison to JC Buttler — SIX!",
        "text": "JC Buttler finds the boundary off CG Harrison! MSG now 100/1.",
        "category": "boundary",
        "team": "B"
      },
      {
        "id": "1521264-i1-o11-d2",
        "stamp": "10.3",
        "overNumber": 11,
        "badge": "6",
        "tone": "emerald",
        "title": "CG Harrison to JC Buttler — SIX!",
        "text": "JC Buttler finds the boundary off CG Harrison! MSG now 94/1.",
        "category": "boundary",
        "team": "B"
      }
    ],
    "gender": "men"
  }
];
