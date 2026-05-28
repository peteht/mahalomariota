<pre>
<?php
$season2012 = "Arkansas State,22,18,200,3;Fresno State,27,19,166,1;Tennessee Tech,28,21,308,4;Arizona,35,20,260,2;Washington State,32,21,169,1;Washington,24,15,198,4;Arizona State,12,9,46,1;Colorado,14,10,136,2;USC,23,20,304,4;California,34,27,377,6;Stanford,37,21,207,1;Oregon State,24,17,140,1;Kansas State,24,12,166,2";
$season2012weeks = explode(';', $season2012);

$season2013 = "Nicholls State,21,12,234,1;Virginia, 28,14,199,2;Tennessee,33,23,456,4;California,25,11,114,2;Colorado,27,16,355,5;Washington,31,24,366,3;Washington State,32,23,327,2;UCLA,28,21,230,1;Stanford,34,20,250,2;Utah 26,19,288,3;Arizona,41,27,308,2;Oregon State,34,17,285,3;Texas,26,18,253,1";
$season2013weeks = explode(';', $season2013);

$season2014 = "South Dakota,20,14,267,3;Michigan State,28,17,318,3;Wyoming,23,19,221,2;Washington State,25,21,329,5;Arizona,32,20,276,2;UCLA,27,17,210,2;Washington,33,24,336,2;California,30,18,326,5;Stanford,30,19,258,2;Utah,29,17,239,3;Colorado,32,24,323,3;Oregon State,25,19,367,4;Arizona,38,25,313,2";
$season2014weeks = explode(';', $season2014);


$season2012scores = "57-34,42-25,63-14,49-0,51-26,52-21,43-21,70-14,62-51,59-17,14-17,48-24,35-17";
$weeklyScores2012 = explode(",", $season2012scores);
$season2013scores = "66-3,59-10,59-14,55-16,57-16,45-24,62-38,42-14,20-26,44-21,16-42,36-35,30-7";
$weeklyScores2013 = explode(",", $season2013scores);
$season2014scores = "62-13,46-27,48-14,38-31,24-31,42-30,45-20,59-41,45-16,51-27,44-10,47-19,51-13";
$weeklyScores2014 = explode(",", $season2014scores);

$season2012quotes = 'Led the Ducks to touchdowns on their first seven drives of the game before exiting with 7:06 to play in the 2nd quarter. Became the first freshman to start at QB for Oregon since Danny O\'Neil in 1991.---------- Extended his remarkable debut of leading the Ducks to touchdown drives to nine straight. Completed passes to nine different receivers. "All of our wide receivers are awesome, they are all extremely athletic. It\'s fun spreading the ball to them all and watching what they can do after the catch." - Marcus Mariota---------- Became the first freshman quarterback in Oregon history to throw for 300 yards (308) in a game.---------- Among UO\'s seven touchdowns in the shutout win was a 55-yard pass to Bralon Addison, marking the longest pass play on the season to date. First career Pac-12 game for Marcus. "I\'m happy with Marcus. He has grown every game." - Chip Kelly---------- Completed 8 of 10 passes on the opening drive of the 3rd quarter, a 16-play, 76-yard touchdown drive that took 6:10 off the clock and swung momentum clearly back in Oregon\'s favor.---------- Tied his season-high with four touchdown passes. "W\' played a great overall game out there. Offensively, defensively, special teams, we were clicking on all cylinders."---------- Became the first Oregon player since Joey Harrington in the 2000 Holiday Bowl to score touchdowns passing, rushing and receiving in the same game.His 86-yard touchdown run by was the longest in school history by a quarterback and fifth-longest by any player.---------- Totaled three touchdowns led the Ducks to a 49-0 lead before exiting with more than six minutes left in the second quarter. "M\' competitive side hates when Coach Kelly tells me I am done for the game, but on the other hand I love watching Bryan (Bennett) and Dustin (Haines) play." - Marcus Mariota---------- Hit the 400-yard mark in total offense for the first time in his career.---------- Tied the UO record with six touchdown passes. The last player with that many in a conference game was Joey Harrington vs. Arizona State in 2001. Set career bests with 377 yards passing and 419 yards of total offense.---------- "I\'learned a lot, this was my first overtime I\'ve ever played in. I feel like as a team we grew tonight, we just have to come back Monday and work. It hurts, but the guys in the locker room have done a great job of keeping my head up. It\'s one loss, it doesn\'t define a season." - Marcus Mariota---------- Started what would become a nine-game streak with both a passing and rushing touchdown.---------- Set the Oregon single-season record for total touchdowns with 38 (32 passing, 5 rushing, 1 receiving), breaking the previous mark of 36 shared by Darron Thomas (2011) and Akili Smith (1998). Was named Fiesta Bowl offensive player of the game and set the UO season mark for completion percentage at 68.5%."';


$rushingAndQuotesData2012 = '2012,1,4,24,0;2012,2,14,67,0;2012,3,4,17,0;2012,4,5,17,0;2012,5,9,56,1;2012,6,7,40,0;2012,7,10,135,1;2012,8,4,22,1;2012,9,15,96,0;2012,10,6,42,0;2012,11,12,89,0;2012,12,8,85,1;2012,13,8,62,1;2013,1,5,113,2,"Scored three touchdowns in the first half, extending his streak of passing for at least one score to 14 straight games.";2013,2,4,122,1,Became the first UO quarterback to rush for 100 or more yards in back to back games. His total included a 71-yd TD run.;2013,3,6,27,1,"Marcus picked the first SEC opponent of his career to have a career day through the air, passing for 456 yards - tying Akili Smith (Aloha Bowl vs. Colorado in 1998) and Danny O\'Neil (Rose Bowl vs. Penn State in 1995). His 483 yards of total offense (456 pass, 27 rush) was second to Bill Musgrave (489 at BYU in 1989) in a single game at Oregon.";2013,4,6,33,1,"Managed to total three touchdowns despite driving rain and wind throughout the game. "O\'viously there were times tonight when the rain was really coming down, but that can\'t be an excuse that\'s something you have to deal with. I\'ve been playing in the rain since I was a little kid so that didn\'t really bother me. I think that offensively we executed as well as we could." - Marcus Mariota";2013,5,7,43,2,"Set a modern UO record with seven total touchdowns (5 passing, 2 rushing).";2013,6,13,88,1,"The Oregon quarterback upped his total touchdowns to 25 on the season (17 passing, 8 rushing) against zero turnovers.";2013,7,8,67,1,"Extended his streak of passing and rushing for touchdowns to nine straight games. Mariota has now gone 265 attempts without an interception, extending his UO and Pac-12 record. His last pick came in the first half vs. Stanford in 2012. "I\'think Marcus is a stud. He played great. Marcus is an amazing, driven guy. He prepared really well this week." - Mark Helfrich";2013,8,7,18,0,"Mariota was a perfect 10-of-10 for 99 yards and his only touchdown in the second half. "The message at halftime was one play at a time. That is kind of what we live by around here. The guys around me stepped up. The defense did a great job holding a really good offense to 14 points." - Marcus Mariota";2013,9,6,16,0,"With the Ducks down 26-0 and 11:32 to play in the 4th quarter, Mariota went 8-for-8 with a pair of touchdown passes over the final two drives, but a failed on-side kick attempt prevented the complete comeback in a six-point defeat.";2013,10,4,18,0,Extended his Pac-12 record streak of pass attempts without an interception to 353. The old mark was 216 by USC\'s Brad Otton from 1994-95. Mariota became the NCAA career leader in interception percentage at 0.97% (600 or more attempts).;2013,11,8,52,0,"Mariota\'s 360 yards of total offense (308 passing, 52 rushing) gave him 7,085 yards for his career, making him the fifth UO player to eclipse the 7,000-yard mark.";2013,12,7,53,0,"Set Oregon\'s single-season record for total touchdowns at 39 (30 passing, 9 rushing) and total offense with 3,994 yards. "It feels good, first and foremost, to come out with the win. We had to battle through some adversity. It feels great to be honest with you. Those guys in the locker room really battled and it feels great to come out with the victory." - Marcus Mariota. "H\' was great. Every time we huddled, he was taking it one play at a time. Just one play at a time. Just believe in each other. When Marcus talks, we all listen." - Hroniss Grasu";2013,13,15,133,0,"Named Alamo Bowl offensive MVP. Finished the year as the only player in Oregon history to account for more than 4,000 yards of total offense in a season with 4,380.";2014,1,6,43,1,"Tied Darron Thomas for the UO career record for touchdown passes at 66. Set the Ducks\' all-time mark for total touchdowns with 82, passing Joey Harrington (78).";2014,2,9,42,0,"Led the Ducks back from an 11-point second-half deficit. Set the Oregon career record for total offense (8,479), eclipsing Bill Musgrave\'s mark of 8,140. "I\'should have to pay to watch that guy play. It\'s just unbelievable to watch him train, to watch him prepare, and then to see him come to fruition in this game. We think very highly of Marcus." - Mark Helfrich. "I\'get the opportunity to see him every day in practice, and believe it or not, he does that every single day in practice. It\'s easy to have confidence out there as a receiver and as an offense and as a team in general when you have a quarterback like that." - Keanon Lowe";2014,3,5,71,2,"Became the fourth Oregon quarterback to pass for 7,000 yards in a career. Scored the game\'s most memorable touchdown on a diving, head over heels play into the end zone";2014,4,13,58,0,Recorded the highest passing efficiency rating of his career (260.5) while throwing more touchdown passes than incompletions in a pivotal early season road win.;2014,5,9,1,0,Made his second career touchdown reception on a 26-yard pass from freshman running back Royce Freeman.;2014,6,7,75,2,His third of four touchdowns was the 100th total score of his career - a first by a player at UO.;2014,7,7,1,0,"Surpassed 10,000 yards of total offense. "T\'ese are the reasons you come back to school, to enjoy experiences like this. To see those guys, especially Kenny Wheaton, enjoying that moment just signifies such a huge turnaround in this program. It was awesome to be a part of and something I will remember for the rest of my life." - Marcus Mariota on the throwback theme surrounding the 20th anniversary of Wheaton\'s iconic interception.";2014,8,6,36,0,"Set the Oregon career record for passing yards at 8,625. Made it eight straight games with multiple touchdown passes while moving into third on the Pac-12\'s all-time list for passing TDs with 87.";2014,9,9,85,2,"Took the national lead in total touchdowns with 34. The win over the Cardinal gave Marcus a victory over all 11 conference opponents during his career. "Anytime you can put the ball in Marcus Mariota\'s hands and not have it be in (Stanford WR) Ty Montgomery\'s hands, that was the big goal tonight." - Mark Helfrich";2014,10,18,114,1,The Ducks clinched the Pac-12 North Division title behind Joe Walker\'s 100-yard fumble return and Mariota\'s four touchdowns.;2014,11,8,73,1,"Became the sixth player in FBS history to pass for 9,000 yards and rush for 2,000 yards, and just the second to do so in less than four seasons. Ducks improved to 18-0 in games when Mariota rushes for a touchdown. "What he\'s doing is really difficult. His decision making, competitiveness, his command of the team is so outstanding. It\'s great to be around him because he makes you want to work harder as a coach. The other guys feed off of him." - Mark Helfich. On the game…"I\' this was my last game at Autzen, it was truly special. It will be one of those things I will hold close to my heart for the rest of my life." - Marcus Mariota";2014,12,10,39,2,"Extended his own Pac-12 single season record for total touchdowns to 48. His nine games with four or more touchdowns is the most in the FBS this season. Set a new UO single-season mark for TD passes with 36, breaking Darron Thomas\' former mark of 33 in 2011.";2014,13,10,33,3,"Named MVP for the third time in three career postseason games. Set a career-high with three rushing touchdowns, tying a Pac-12 championship game record. Set the Pac-12 single-season record with 4,452 yards of total offense."';

$gameByGameRushingQuotes = explode(';',$rushingAndQuotesData2012);

$quotes2012 = explode("----------", $season2012quotes);


$i = 0;
foreach ($season2012weeks as $key => $week)
{
	$stats = explode(',', $week);
	// print_r($stats);
	
	$seasonStats['2012'][$i]['week'] = $i + 1;
	$seasonStats['2012'][$i]['opponent'] = $stats[0];
	$seasonStats['2012'][$i]['attcomp'] = $stats[2] . '/' . $stats[1];
	$seasonStats['2012'][$i]['yards'] = $stats[3];
	$seasonStats['2012'][$i]['tds'] = $stats[4];
	$i++;
}
$i = 0;
foreach($weeklyScores2012 as $score)
{
	$bothScores = explode("-",$score);
	$seasonStats['2012'][$i]['score_oregon'] = $bothScores[0];
	$seasonStats['2012'][$i]['score_opponent'] = $bothScores[1];
	$i++;
}

$i = 0;
foreach($quotes2012 as $quote)
{
	$bothScores = explode("-",$score);
	$seasonStats['2012'][$i]['quote'] = $quote;
	$i++;
}
$i = 0;
foreach ($season2013weeks as $key => $week)
{
	$stats = explode(',', $week);
	// print_r($stats);
	
	$seasonStats['2013'][$i]['week'] = $i + 1;
	$seasonStats['2013'][$i]['opponent'] = $stats[0];
	$seasonStats['2013'][$i]['attcomp'] = $stats[2] . '/' . $stats[1];
	$seasonStats['2013'][$i]['yards'] = $stats[3];
	$seasonStats['2013'][$i]['tds'] = $stats[4];
	$i++;
}
$i = 0;
foreach($weeklyScores2013 as $score)
{
	$bothScores = explode("-",$score);
	$seasonStats['2013'][$i]['score_oregon'] = $bothScores[0];
	$seasonStats['2013'][$i]['score_opponent'] = $bothScores[1];
	$i++;
}

$i = 0;
foreach ($season2014weeks as $key => $week)
{
	$stats = explode(',', $week);
	// print_r($stats);
	
	$seasonStats['2014'][$i]['week'] = $i + 1;
	$seasonStats['2014'][$i]['opponent'] = $stats[0];
	$seasonStats['2014'][$i]['attcomp'] = $stats[2] . '/' . $stats[1];
	$seasonStats['2014'][$i]['yards'] = $stats[3];
	$seasonStats['2014'][$i]['tds'] = $stats[4];
	$i++;
}
$i = 0;
foreach($weeklyScores2014 as $score)
{
	$bothScores = explode("-",$score);
	$seasonStats['2014'][$i]['score_oregon'] = $bothScores[0];
	$seasonStats['2014'][$i]['score_opponent'] = $bothScores[1];
	$i++;
}

$i = 0;
$j = 0;
$k = 0;

foreach($gameByGameRushingQuotes as $week)
{
	$weekStats = explode(',',$week);
	// print_r($weekStats);

	switch($weekStats[0]) 
	{
		case '2012' :
			$seasonStats['2012'][$i]['rushing_attempts'] = $weekStats[2];
			$seasonStats['2012'][$i]['rushing_yards'] = $weekStats[3];
			$seasonStats['2012'][$i]['rushing_tds'] = $weekStats[4];
			$i++;
			break;
		case '2013' :
			$seasonStats['2013'][$j]['rushing_attempts'] = $weekStats[2];
			$seasonStats['2013'][$j]['rushing_yards'] = $weekStats[3];
			$seasonStats['2013'][$j]['rushing_tds'] = $weekStats[4];
			$seasonStats['2013'][$j]['quote'] = $weekStats[5];
			$j++;
			break;
		case '2014' :
			$seasonStats['2014'][$k]['rushing_attempts'] = $weekStats[2];
			$seasonStats['2014'][$k]['rushing_yards'] = $weekStats[3];
			$seasonStats['2014'][$k]['rushing_tds'] = $weekStats[4];
			$seasonStats['2014'][$k]['quote'] = $weekStats[5];
			$k++;
			break;
	}
}
// print_r($seasonStats);
echo json_encode($seasonStats);
?>
</pre>

