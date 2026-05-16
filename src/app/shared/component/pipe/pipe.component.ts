import { Component, OnInit } from '@angular/core';
import { ICrci } from '../../models/crciketers';

@Component({
  selector: 'app-pipe',
  templateUrl: './pipe.component.html',
  styleUrls: ['./pipe.component.scss']
})
export class PipeComponent implements OnInit {

  cricketerArr : ICrci[]= [
  {
    name: "Sachin Tendulkar",
    country: "India",
    odiRuns: 18426,
    testRuns: 15921,
    debutYear: 1989
  },
  {
    name: "Brian Lara",
    country: "West Indies",
    odiRuns: 10405,
    testRuns: 11953,
    debutYear: 1990
  },
  {
    name: "Sourav Ganguly",
    country: "India",
    odiRuns: 11363,
    testRuns: 7212,
    debutYear: 1992
  },
  {
    name: "Ricky Ponting",
    country: "Australia",
    odiRuns: 13704,
    testRuns: 13378,
    debutYear: 1995
  },
  {
    name: "Jacques Kallis",
    country: "South Africa",
    odiRuns: 11579,
    testRuns: 13289,
    debutYear: 1995
  },
  {
    name: "Rahul Dravid",
    country: "India",
    odiRuns: 10889,
    testRuns: 13288,
    debutYear: 1996
  },
  {
    name: "Inzamam-ul-Haq",
    country: "Pakistan",
    odiRuns: 11739,
    testRuns: 8830,
    debutYear: 1991
  },
  {
    name: "Sanath Jayasuriya",
    country: "Sri Lanka",
    odiRuns: 13430,
    testRuns: 6973,
    debutYear: 1989
  },
  {
    name: "Muttiah Muralitharan",
    country: "Sri Lanka",
    odiRuns: 674,
    testRuns: 1261,
    debutYear: 1992
  },
  {
    name: "Glenn McGrath",
    country: "Australia",
    odiRuns: 115,
    testRuns: 641,
    debutYear: 1993
  },
  {
    name: "Wasim Akram",
    country: "Pakistan",
    odiRuns: 3717,
    testRuns: 2898,
    debutYear: 1984
  },
  {
    name: "Waqar Younis",
    country: "Pakistan",
    odiRuns: 969,
    testRuns: 1010,
    debutYear: 1989
  },
  {
    name: "Anil Kumble",
    country: "India",
    odiRuns: 938,
    testRuns: 2506,
    debutYear: 1990
  },
  {
    name: "Curtly Ambrose",
    country: "West Indies",
    odiRuns: 630,
    testRuns: 772,
    debutYear: 1988
  },
  {
    name: "Allan Donald",
    country: "South Africa",
    odiRuns: 95,
    testRuns: 123,
    debutYear: 1991
  },
  {
    name: "Stephen Fleming",
    country: "New Zealand",
    odiRuns: 8037,
    testRuns: 7172,
    debutYear: 1994
  },
  {
    name: "Adam Gilchrist",
    country: "Australia",
    odiRuns: 9619,
    testRuns: 5570,
    debutYear: 1996
  },
  {
    name: "Shane Warne",
    country: "Australia",
    odiRuns: 1018,
    testRuns: 3154,
    debutYear: 1992
  },
  {
    name: "Mohammad Azharuddin",
    country: "India",
    odiRuns: 9378,
    testRuns: 6215,
    debutYear: 1984
  },
  {
    name: "Aravinda de Silva",
    country: "Sri Lanka",
    odiRuns: 9284,
    testRuns: 6361,
    debutYear: 1984
  }
];

  constructor() { }

  ngOnInit(): void {
  }

  searchPlayer : string='';
searchType: string = 'name';
}
