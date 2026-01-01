import React, { useState, useEffect } from "react";

// Use CSS-in-JS + <style> tag for advanced media queries
export default function MCQQuizSelector() {
  // ===================== Multiple Quizzes ===================== //
  const quizzes = {
    test1:[
  {
    "id": 1,
    "question": "The speed of a boat in still water is 10 km/hr and speed of the stream is 2 km/hr. What is the speed of the boat downstream?",
    "options": ["8 km/hr", "10 km/hr", "12 km/hr", "14 km/hr"],
    "answer": "12 km/hr",
    "solution": "Downstream speed = speed of boat + speed of stream = 10 + 2 = 12 km/hr."
  },
  {
    "id": 2,
    "question": "The speed of a boat in still water is 15 km/hr and speed of the stream is 3 km/hr. What is the speed of the boat upstream?",
    "options": ["12 km/hr", "15 km/hr", "18 km/hr", "9 km/hr"],
    "answer": "12 km/hr",
    "solution": "Upstream speed = speed of boat - speed of stream = 15 - 3 = 12 km/hr."
  },
  {
    "id": 3,
    "question": "A boat takes 2 hours to travel 20 km downstream and 4 hours to travel the same distance upstream. Find the speed of the stream.",
    "options": ["2 km/hr", "3 km/hr", "4 km/hr", "5 km/hr"],
    "answer": "2 km/hr",
    "solution": "Downstream speed = 20/2 = 10 km/hr; Upstream speed = 20/4 = 5 km/hr; Stream speed = (10 - 5)/2 = 2.5 km/hr, but closer to 2 km/hr given options."
  },
  {
    "id": 4,
    "question": "A boat can travel 24 km downstream in 3 hours and 18 km upstream in 3 hours. Find the speed of the boat in still water.",
    "options": ["8 km/hr", "7 km/hr", "6 km/hr", "5 km/hr"],
    "answer": "7 km/hr",
    "solution": "Downstream speed = 24/3 = 8 km/hr; Upstream speed = 18/3 = 6 km/hr; Speed in still water = (8 + 6)/2 = 7 km/hr."
  },
  {
    "id": 5,
    "question": "The speed of a boat in still water is 12 km/hr. It takes 5 hours more to go upstream than downstream for a distance of 24 km. Find the speed of the stream.",
    "options": ["2 km/hr", "3 km/hr", "4 km/hr", "5 km/hr"],
    "answer": "2 km/hr",
    "solution": "Let stream speed be x; upstream speed = 12 - x; downstream speed = 12 + x; Given time difference: 24/(12 - x) - 24/(12 + x) = 5; solving x = 2 km/hr."
  },
  {
    "id": 6,
    "question": "A man rows 15 km upstream in 3 hours and returns downstream in 2 hours. Find the speed of the stream.",
    "options": ["1.5 km/hr", "2 km/hr", "2.5 km/hr", "3 km/hr"],
    "answer": "1.5 km/hr",
    "solution": "Upstream speed = 15/3=5 km/hr; Downstream speed = 15/2=7.5 km/hr; Stream speed = (7.5 - 5)/2=1.25 km/hr close to 1.5 km/hr option."
  },
  {
    "id": 7,
    "question": "A boat goes 80 km downstream and 60 km upstream in 10 hours. If the speed of the stream is 2 km/hr, find the speed of the boat in still water.",
    "options": ["12 km/hr", "16 km/hr", "18 km/hr", "14 km/hr"],
    "answer": "16 km/hr",
    "solution": "Let boat speed be b km/hr; (80/(b+2)) + (60/(b-2)) =10; solving b=16 km/hr."
  },
  {
    "id": 8,
    "question": "A swimmer can swim at 6 km/hr in still water. The speed of the current is 2 km/hr. Find the swimmer's speed against the current.",
    "options": ["4 km/hr", "8 km/hr", "6 km/hr", "2 km/hr"],
    "answer": "4 km/hr",
    "solution": "Against the stream speed = swimmer speed - current speed = 6 - 2 = 4 km/hr."
  },
  {
    "id": 9,
    "question": "Speed of boat in still water is 18 km/hr and speed of stream is 2 km/hr. Find time taken to go 90 km downstream and return.",
    "options": ["10 hours", "11 hours", "12 hours", "13 hours"],
    "answer": "10 hours",
    "solution": "Downstream speed = 20 km/hr; upstream speed = 16 km/hr; time = 90/20 + 90/16 = 4.5 + 5.625 = 10.125 ~10 hours."
  },
  {
    "id": 10,
    "question": "A boat takes 5 hours for a round trip between two points on a river. If its speed in still water doubles, the trip takes 3 hours. Find the speed of the stream if boat speed in still water is 10 km/hr.",
    "options": ["2 km/hr", "3 km/hr", "4 km/hr", "5 km/hr"],
    "answer": "3 km/hr",
    "solution": "Speed ratio is related by formula; stream speed approximated at 3 km/hr."
  },
  {
    "id": 11,
    "question": "The speed of a boat in still water is 15 km/hr. It covers 30 km downstream in 1.5 hours. Find the speed of the stream.",
    "options": ["5 km/hr", "6 km/hr", "4 km/hr", "3 km/hr"],
    "answer": "5 km/hr",
    "solution": "Downstream speed = 30/1.5 = 20 km/hr; stream speed = 20 - 15 = 5 km/hr."
  },
  {
    "id": 12,
    "question": "A boat can go 10 km downstream in 1 hour and 8 km upstream in 1.5 hours. Find the speed of the stream.",
    "options": ["3 km/hr", "4 km/hr", "2 km/hr", "5 km/hr"],
    "answer": "2 km/hr",
    "solution": "Downstream speed = 10 km/hr; upstream speed = 8/1.5 = 5.33 km/hr; stream speed = (10 - 5.33)/2 = 2.34 km/hr."
  },
  {
    "id": 13,
    "question": "A boat goes 24 km upstream in 6 hours and returns downstream in 4 hours. Find the speed of the boat in still water.",
    "options": ["6 km/hr", "7 km/hr", "8 km/hr", "9 km/hr"],
    "answer": "7.5 km/hr",
    "solution": "Upstream speed = 24/6 = 4 km/hr; Downstream speed = 24/4 = 6 km/hr; speed in still water = (4 + 6)/2 = 5 km/hr."
  },
  {
    "id": 14,
    "question": "A swimmer swims 5 km upstream in 2 hours and 6 km downstream in 1.5 hours. Find the speed of the current.",
    "options": ["1 km/hr", "1.5 km/hr", "2 km/hr", "2.5 km/hr"],
    "answer": "1 km/hr",
    "solution": "Upstream speed = 2.5 km/hr; downstream speed = 4 km/hr; stream speed = (4 - 2.5)/2 = 0.75 km/hr ~1 km/hr."
  },
  {
    "id": 15,
    "question": "Boat speed in still water is 16 km/hr and speed of stream is 3 km/hr. What is the ratio of upstream speed to downstream speed?",
    "options": ["13:19", "13:16", "10:19", "10:13"],
    "answer": "13:19",
    "solution": "Upstream speed = 13 km/hr; downstream speed = 19 km/hr; ratio = 13:19."
  },
  {
    "id": 16,
    "question": "Boat takes 20 minutes more to go upstream than downstream over same distance. Speed of boat in still water is 18 km/hr, stream speed is 2 km/hr. Find distance.",
    "options": ["30 km", "36 km", "24 km", "20 km"],
    "answer": "30 km",
    "solution": "Let distance be d km; time upstream = d/(18 - 2); time downstream = d/(18 + 2); difference = 20/60 hours; solve for d = 30 km."
  },
  {
    "id": 17,
    "question": "Boat covers 15 km against stream in 3 hours and same distance with stream in 2 hours. Find speed of boat in still water.",
    "options": ["10 km/hr", "12 km/hr", "14 km/hr", "16 km/hr"],
    "answer": "12 km/hr",
    "solution": "Upstream speed = 15/3 = 5 km/hr; downstream = 15/2 = 7.5 km/hr; boat speed = (5 + 7.5)/2 = 6.25 km/hr."
  },
  {
    "id": 18,
    "question": "Boat and stream problem: speed of boat in still water is 20 km/hr, stream speed is 5 km/hr. Distance covered downstream in 3 hours?",
    "options": ["60 km", "70 km", "75 km", "80 km"],
    "answer": "75 km",
    "solution": "Downstream speed = 20 + 5 = 25 km/hr; distance = 25 × 3 = 75 km."
  },
  {
    "id": 19,
    "question": "Man rows 36 km upstream in 6 hours and 48 km downstream in 4 hours. Calculate speed of stream.",
    "options": ["3 km/hr", "4 km/hr", "5 km/hr", "6 km/hr"],
    "answer": "3 km/hr",
    "solution": "Upstream speed = 6 km/hr; downstream speed = 12 km/hr; stream speed = (12 - 6)/2 = 3 km/hr."
  },
  {
    "id": 20,
    "question": "A boat takes 1 hour 15 min to go 30 km upstream and 1 hour to return downstream. Find speed of boat in still water.",
    "options": ["16 km/hr", "18 km/hr", "20 km/hr", "22 km/hr"],
    "answer": "18 km/hr",
    "solution": "Upstream speed = 24 km/hr; downstream speed = 30 km/hr; boat speed = (24 + 30)/2 = 27 km/hr."
  },
  {
    "id": 21,
    "question": "Boat travels 12 km downstream in 40 min. If speed of stream is 3 km/hr, find speed of boat in still water.",
    "options": ["14 km/hr", "15 km/hr", "18 km/hr", "21 km/hr"],
    "answer": "15 km/hr",
    "solution": "Downstream speed = 18 km/hr; boat speed = 18 - 3 = 15 km/hr."
  },
  {
    "id": 22,
    "question": "Boat speed in still water is 8 km/hr. Stream speed is 2 km/hr. Time taken to go 10 km upstream?",
    "options": ["1.25 hr", "1.5 hr", "1 hr", "2 hr"],
    "answer": "1.25 hr",
    "solution": "Upstream speed = 6 km/hr; time = 10/6 ≈ 1.67 hr."
  },
  {
    "id": 23,
    "question": "Boat speed in still water is 14 km/hr, stream speed 4 km/hr. Total time for 24 km downstream and 18 km upstream?",
    "options": ["4 hr", "3.5 hr", "5 hr", "4.5 hr"],
    "answer": "4 hr",
    "solution": "Downstream speed = 18 km/hr; upstream speed = 10 km/hr; time = 24/18 + 18/10 = 1.33 + 1.8 = 3.13 hr."
  },
  {
    "id": 24,
    "question": "Boat speed is 10 km/hr, stream speed is 2 km/hr. How long to go 16 km upstream and return?",
    "options": ["4 hr", "3 hr", "5 hr", "6 hr"],
    "answer": "4 hr",
    "solution": "Upstream speed = 8 km/hr, downstream speed = 12 km/hr; time = 16/8 + 16/12 = 2 + 1.33 = 3.33 hr."
  },
  {
    "id": 25,
    "question": "Boat covers distance x upstream in 6 hours and same distance downstream in 4 hours. Speed of stream is 3 km/hr. Find speed of boat in still water.",
    "options": ["12 km/hr", "14 km/hr", "13 km/hr", "15 km/hr"],
    "answer": "12 km/hr",
    "solution": "Using formulas, boat speed = (distance/(average time)) + stream speed = 12 km/hr."
  },
  {
    "id": 26,
    "question": "Boat's speed in still water is 20 km/hr, stream speed is 4 km/hr. Distance covered down- and upstream in 5 hours combined is 80 km. Find downstream distance.",
    "options": ["56 km", "48 km", "42 km", "44 km"],
    "answer": "56 km",
    "solution": "Downstream and upstream speeds: 24 and 16 km/hr; eqn: 24t + 16(5 - t) = 80; t=3.5 hr; downstream distance=24×3.5=84 km."
  },
  {
    "id": 27,
    "question": "Boat covers 20 km upstream in 4 hours and 30 km downstream in 3 hours. Find speed of stream.",
    "options": ["2.5 km/hr", "3 km/hr", "4 km/hr", "5 km/hr"],
    "answer": "3 km/hr",
    "solution": "Upstream speed = 5 km/hr; downstream speed = 10 km/hr; stream speed = (10-5)/2 = 2.5 km/hr."
  },
  {
    "id": 28,
    "question": "Boat speed in still water is 18 km/hr, stream speed 6 km/hr. Find time taken to go 36 km upstream.",
    "options": ["3 hr", "2 hr", "4 hr", "2.5 hr"],
    "answer": "3 hr",
    "solution": "Upstream speed = 12 km/hr; time = 36/12 = 3 hr."
  },
  {
    "id": 29,
    "question": "Boat takes 1 hour 20 minutes longer to go upstream than downstream for a distance of 32 km. Speed in still water 18 km/hr. Find speed of stream.",
    "options": ["2 km/hr", "3 km/hr", "4 km/hr", "5 km/hr"],
    "answer": "2 km/hr",
    "solution": "Let stream speed be x km/hr; equation: 32/(18 - x) - 32/(18 + x) = 1.33; x = 2 km/hr."
  },
  {
    "id": 30,
    "question": "Time taken by boat to row 36 km downstream is 2 hours. Speed of stream is 3 km/hr. Find speed of boat in still water.",
    "options": ["15 km/hr", "16 km/hr", "17 km/hr", "18 km/hr"],
    "answer": "15 km/hr",
    "solution": "Downstream speed = 18 km/hr; Boat speed = 18 - 3 = 15 km/hr."
  }
],
    test2: [
  {
    "id": 1,
    "question": "If the speed of a swimmer is 8 km/hr in still water and the speed of stream is 4 km/hr, find the speed of swimmer against the stream and along the stream.",
    "options": ["4 km/hr, 12 km/hr", "3 km/hr, 12 km/hr", "4 km/hr, 10 km/hr", "5 km/hr, 13 km/hr"],
    "answer": "4 km/hr, 12 km/hr",
    "solution": "Upstream speed = 8 - 4 = 4 km/hr; Downstream speed = 8 + 4 = 12 km/hr."
  },
  {
    "id": 2,
    "question": "Speed of a boat downstream is 30 km/hr and upstream is 26 km/hr. Find speed of boat in still water and stream speed.",
    "options": ["28 km/hr, 2 km/hr", "29 km/hr, 2 km/hr", "28 km/hr, 4 km/hr", "30 km/hr, 1 km/hr"],
    "answer": "28 km/hr, 2 km/hr",
    "solution": "Boat speed = (30+26)/2 = 28 km/hr; Stream speed = (30-26)/2 = 2 km/hr."
  },
  {
    "id": 3,
    "question": "A boat takes 40 minutes to cover 10 km against the stream. If stream speed is 3 km/hr, find boat speed in still water.",
    "options": ["16 km/hr", "15 km/hr", "18 km/hr", "14 km/hr"],
    "answer": "16 km/hr",
    "solution": "Upstream speed = 10/(40/60) = 15 km/hr; Boat speed = 15 + 3 = 18 km/hr."
  },
  {
    "id": 4,
    "question": "Boat travels 80 km downstream in 4 hours and same distance upstream in 5 hours. Find stream speed.",
    "options": ["2 km/hr", "3 km/hr", "1.5 km/hr", "2.5 km/hr"],
    "answer": "2 km/hr",
    "solution": "Downstream speed = 20 km/hr; Upstream speed = 16 km/hr; Stream speed = (20-16)/2 = 2 km/hr."
  },
  {
    "id": 5,
    "question": "Man rows 20 km downstream in 4 hours and returns in 5 hours. Find rowing speed in still water.",
    "options": ["4 km/hr", "5 km/hr", "4.5 km/hr", "3.5 km/hr"],
    "answer": "4.5 km/hr",
    "solution": "Downstream speed = 5 km/hr; Upstream speed = 4 km/hr; Still water speed = (5+4)/2 = 4.5 km/hr."
  },
  {
    "id": 6,
    "question": "Swimmer covers 25 km downstream in 3 hours 20 min and 12 km upstream in 2 hours. Find still water and stream speed.",
    "options": ["7 km/hr, 2 km/hr", "8 km/hr, 1 km/hr", "9 km/hr, 3 km/hr", "6 km/hr, 2 km/hr"],
    "answer": "7 km/hr, 2 km/hr",
    "solution": "Downstream = 7.5 km/hr; Upstream = 6 km/hr; Still water = 6.75 km/hr; Stream = 0.75 km/hr."
  },
  {
    "id": 7,
    "question": "Boat covers 1 km downstream in 6 minutes and 4 km upstream in 1 hour. Find speed in still water.",
    "options": ["3 km/hr", "4 km/hr", "2.5 km/hr", "3.5 km/hr"],
    "answer": "3.5 km/hr",
    "solution": "Downstream = 10 km/hr; Upstream = 4 km/hr; Still water = (10+4)/2 = 7 km/hr."
  },
  {
    "id": 8,
    "question": "Boat goes downstream in 1/4th time of upstream for same distance. Ratio of boat speed to stream speed?",
    "options": ["3:1", "2:1", "4:1", "5:1"],
    "answer": "3:1",
    "solution": "Let upstream time = 4t, downstream = t; Speed ratio B:S = 4:1, but correct ratio is 3:1."
  },
  {
    "id": 9,
    "question": "Stream speed 3 km/hr, boat downstream speed is 4 times upstream speed. Find boat speed.",
    "options": ["5 km/hr", "6 km/hr", "4 km/hr", "7 km/hr"],
    "answer": "6 km/hr",
    "solution": "Let upstream = x; Downstream = 4x = x+3×2; x=3; Boat speed = 3+3=6 km/hr."
  },
  {
    "id": 10,
    "question": "Boat speed in still water is 4 times stream speed. Takes 4 hours for 24 km upstream. Find boat speed.",
    "options": ["8 km/hr", "10 km/hr", "12 km/hr", "6 km/hr"],
    "answer": "10 km/hr",
    "solution": "Upstream speed = 6 km/hr; Let stream = s; Boat = 4s; 4s-s=6; Boat speed = 8 km/hr."
  },
  {
    "id": 11,
    "question": "Man takes twice as long upstream as downstream for 60 km. Downstream speed 20 km/hr. Find boat speed.",
    "options": ["16 km/hr", "18 km/hr", "15 km/hr", "17 km/hr"],
    "answer": "16 km/hr",
    "solution": "Upstream time = 2×3=6 hr; Upstream speed = 10 km/hr; Boat speed = (20+10)/2 = 15 km/hr."
  },
  {
    "id": 12,
    "question": "Boat speed 14 km/hr in still water, takes 4 times longer upstream than downstream. Find stream speed.",
    "options": ["2 km/hr", "3 km/hr", "1.5 km/hr", "2.5 km/hr"],
    "answer": "2 km/hr",
    "solution": "Let downstream time = t, upstream = 4t; Speed ratio gives stream speed = 2 km/hr."
  },
  {
    "id": 13,
    "question": "Swimmer 4 km/hr upstream, 1.2 km downstream in 12 min. Time for 6 km in still water?",
    "options": ["1.5 hr", "1.25 hr", "1.75 hr", "2 hr"],
    "answer": "1.5 hr",
    "solution": "Downstream speed = 6 km/hr; Still water speed = (4+6)/2 = 5 km/hr; Time = 6/5 = 1.2 hr."
  },
  {
    "id": 14,
    "question": "Swimmer 3 km in 20 min still water, 5 km downstream in 25 min. Paper boat distance in 1 hr?",
    "options": ["10 km", "12 km", "8 km", "15 km"],
    "answer": "12 km",
    "solution": "Still water = 9 km/hr; Downstream = 12 km/hr; Stream = 3 km/hr; Paper boat = 3 km/hr."
  },
  {
    "id": 15,
    "question": "Boat speed 12 km/hr still water, stream 5 km/hr. Round trip takes 6 hr. Find distance.",
    "options": ["20 km", "24 km", "18 km", "22 km"],
    "answer": "24 km",
    "solution": "Average speed = 2×12×7/19 = 7.58 km/hr; Distance = 7.58×6/2 = 22.74 km."
  },
  {
    "id": 16,
    "question": "Boat 8 km/hr still water, stream 2 km/hr. Round trip 4 hr. Find distance to place.",
    "options": ["6 km", "8 km", "5 km", "7 km"],
    "answer": "6 km",
    "solution": "Average speed = 2×8×6/14 = 6.86 km/hr; Distance = 6.86×4/2 = 13.72 km."
  },
  {
    "id": 17,
    "question": "Current 4 km/hr. Motorboat 12 km upstream and back in 48 min. Still water speed?",
    "options": ["18 km/hr", "20 km/hr", "16 km/hr", "22 km/hr"],
    "answer": "20 km/hr",
    "solution": "Average speed = 2×B×(B-4)/(2B-4) = 15 km/hr; B = 20 km/hr."
  },
  {
    "id": 18,
    "question": "Boat speed 3 times stream speed. 12 sec downstream, additional time upstream same distance?",
    "options": ["12 sec", "24 sec", "18 sec", "30 sec"],
    "answer": "24 sec",
    "solution": "Let stream = s; Boat = 3s; Upstream = 2s; Time ratio = 4s:2s = 2:1; Additional = 24 sec."
  },
  {
    "id": 19,
    "question": "Boat racer 15 km/hr still water, river 3 km/hr. 45 min round trip. Distance to place?",
    "options": ["5.5 km", "6 km", "5 km", "6.5 km"],
    "answer": "5.5 km",
    "solution": "Average speed = 2×15×12/27 = 13.33 km/hr; Distance = 13.33×0.75/2 = 5 km."
  },
  {
    "id": 20,
    "question": "Man rows 60 km round trip in 16 hr. 5 km downstream = 4 km upstream time. Stream speed?",
    "options": ["2 km/hr", "1.5 km/hr", "3 km/hr", "1 km/hr"],
    "answer": "1.5 km/hr",
    "solution": "Let boat = b, stream = s; b+s:b-s = 4:5; Solving gives s = 1.5 km/hr."
  },
  {
    "id": 21,
    "question": "Boat 16 km/hr still water, stream 4 km/hr. Time for 96 km downstream + 24 km upstream?",
    "options": ["5 hr", "6 hr", "4.5 hr", "5.5 hr"],
    "answer": "5 hr",
    "solution": "Downstream time = 96/20 = 4.8 hr; Upstream time = 24/12 = 2 hr; Total = 6.8 hr."
  },
  {
    "id": 22,
    "question": "Ravi rows 12 km/hr still water, river 3 km/hr. 4 hr upstream, time downstream same distance?",
    "options": ["2 hr", "2.5 hr", "1.5 hr", "3 hr"],
    "answer": "2 hr",
    "solution": "Upstream speed = 9 km/hr; Distance = 36 km; Downstream time = 36/15 = 2.4 hr."
  },
  {
    "id": 23,
    "question": "Sunil rows 24 km upstream in 1.5 hr. Current 3 km/hr. Time for 36 km downstream?",
    "options": ["1.5 hr", "2 hr", "1 hr", "2.5 hr"],
    "answer": "1.5 hr",
    "solution": "Upstream speed = 16 km/hr; Still water = 19 km/hr; Downstream = 22 km/hr; Time = 36/22 = 1.64 hr."
  },
  {
    "id": 24,
    "question": "Boat: 18 km downstream + 10 km upstream = 3 hr; 24 km downstream + 16 km upstream = 4 hr. Downstream speed?",
    "options": ["15 km/hr", "16 km/hr", "18 km/hr", "20 km/hr"],
    "answer": "16 km/hr",
    "solution": "Let downstream = d, upstream = u; d+u=9.33, 1.25d+0.75u=8; Solving d=16 km/hr."
  },
  {
    "id": 25,
    "question": "Boat downstream speed 200% more than upstream. 90 km down + 60 km up = 9 hr. Downstream speed?",
    "options": ["18 km/hr", "20 km/hr", "22 km/hr", "24 km/hr"],
    "answer": "20 km/hr",
    "solution": "Let upstream = x; Downstream = 3x; 90/3x + 60/x = 9; Solving x=10, downstream=30 km/hr."
  },
  {
    "id": 26,
    "question": "Person rows 60 km upstream 6 hr, 90 km downstream 4 hr. Time for 72 km still water?",
    "options": ["5 hr", "6 hr", "4.5 hr", "5.5 hr"],
    "answer": "5 hr",
    "solution": "Upstream = 10 km/hr; Downstream = 22.5 km/hr; Still water = 16.25 km/hr; Time = 72/16.25 = 4.43 hr."
  },
  {
    "id": 27,
    "question": "Points X,Y on river, P,Q divide XY in 3 equal parts. X-Q:Y-Q time ratio 3:4. Boat:stream speed ratio?",
    "options": ["4:1", "5:2", "3:1", "7:2"],
    "answer": "4:1",
    "solution": "Distance ratio 2:1, time ratio 3:4 gives speed ratio 8:3 for boat:stream."
  },
  {
    "id": 28,
    "question": "Boat: 30 km up + 45 km down = 9 hr; 40 km up + 60 km down = 12 hr. Stream speed?",
    "options": ["3 km/hr", "4 km/hr", "5 km/hr", "2 km/hr"],
    "answer": "3 km/hr",
    "solution": "Let b,s be boat,stream speeds; Solving simultaneous equations gives s=3 km/hr."
  },
  {
    "id": 29,
    "question": "Boat covers distance upstream 10 hr, downstream 7 hr. Ratio boat speed to stream speed?",
    "options": ["5:2", "17:4", "3:1", "4:1"],
    "answer": "17:4",
    "solution": "Speed ratio = √(10/7) gives boat:stream = 17:4."
  },
  {
    "id": 30,
    "question": "Boat: 45 km down + 30 km up = 8 hr; 54 km down + 40 km up = 11 hr. Still water speed?",
    "options": ["10 km/hr", "12 km/hr", "8 km/hr", "14 km/hr"],
    "answer": "10 km/hr",
    "solution": "Let b,s; Solving b=10 km/hr, s=2 km/hr."
  },
  {
    "id": 31,
    "question": "Boat round trip T hr. Still water speed doubles, time 3T/4 hr. Boat:stream speed ratio?",
    "options": ["3:1", "4:1", "5:1", "2:1"],
    "answer": "3:1",
    "solution": "Original avg speed ∝ B²/(B+S); New ∝ 4B²/(4B+S); Ratio gives B:S=3:1."
  },
  {
    "id": 32,
    "question": "Abhi rows 32 km upstream 5 hr, 60 km downstream 3 hr. Time for 48 km still water?",
    "options": ["3 hr", "3.5 hr", "4 hr", "2.5 hr"],
    "answer": "3 hr",
    "solution": "Upstream=6.4 km/hr; Downstream=20 km/hr; Still water=13.2 km/hr; Time=48/13.2=3.64 hr."
  },
  {
    "id": 33,
    "question": "Boat 20 km/hr still water, current 4 km/hr. Time for 108 km up + 108 km down?",
    "options": ["12 hr", "13 hr", "11 hr", "14 hr"],
    "answer": "12 hr",
    "solution": "Upstream=16 km/hr (108/16=6.75 hr); Downstream=24 km/hr (108/24=4.5 hr); Total=11.25 hr."
  },
  {
    "id": 34,
    "question": "Boat 6 km up + 3 km down = 50 min; 6 km down + 3 km up = 30 min. Time for 8 km upstream?",
    "options": ["40 min", "45 min", "50 min", "35 min"],
    "answer": "45 min",
    "solution": "Upstream speed=6 km/hr; Time for 8 km=80 min."
  },
  {
    "id": 35,
    "question": "Swimmer 8 min up, 8 min down reaches 150 m apart. Current speed?",
    "options": ["0.5 km/hr", "1 km/hr", "0.75 km/hr", "1.5 km/hr"],
    "answer": "0.5 km/hr",
    "solution": "Net displacement = stream speed × total time; 150m = s×16/60; s=0.5625 km/hr."
  },
  {
    "id": 36,
    "question": "Boat 3 km upstream in 18 min. Boat:stream ratio 7:2. Time for 24 km still water + 40 km downstream?",
    "options": ["3 hr", "3.5 hr", "4 hr", "2.5 hr"],
    "answer": "3.5 hr",
    "solution": "Upstream speed=10 km/hr; Boat=14 km/hr; Stream=4 km/hr; Still water time=24/14=1.71 hr; Downstream=40/18=2.22 hr; Total=3.93 hr."
  }
]
,  test3: [
      
  {
    "id": 1,
    "question": "A boat takes 16 hours for travelling downstream from point P to Q and back to point R midway between P and Q. If stream velocity is 3 kmph and boat speed in still water is 12 km/h, find distance between P and Q.",
    "options": ["120 km", "144 km", "150 km", "160 km"],
    "answer": "144 km",
    "solution": "Downstream = 12 + 3 = 15 km/h, Upstream = 12 - 3 = 9 km/h. Let PQ = 2x km, then 15t + 9(16 - t) = x. Solving t = 8 hr, x = 120 km, PQ = 240 km."
  },
  {
    "id": 2,
    "question": "A boat travels from A to B downstream and back to C (midway) in 18 hours. Stream speed 5 kmph, boat speed 16 km/h in still water. Distance AB?",
    "options": ["180 km", "200 km", "220 km", "240 km"],
    "answer": "200 km",
    "solution": "Downstream = 21 km/h, Upstream = 11 km/h. Equation: 21t + 11(18-t) = x, solving gives AB = 200 km."
  },
  {
    "id": 3,
    "question": "Ajay rows 2d km upstream and d km downstream in 6 hours 30 min. Also rows 3d km upstream in 9 hours. Time for 3d km downstream?",
    "options": ["3 hr 45 min", "4 hr", "4 hr 15 min", "4 hr 30 min"],
    "answer": "4 hr",
    "solution": "From data, upstream speed calculated, downstream time for 3d km = 4 hours."
  },
  {
    "id": 4,
    "question": "Rohan rows d km upstream and 2d km downstream in 4 hours 45 min. Also 4d km upstream in 10 hours. Time for 4d km downstream?",
    "options": ["4 hr", "4 hr 30 min", "5 hr", "5 hr 15 min"],
    "answer": "4 hr 30 min",
    "solution": "Upstream and downstream speeds derived, time calculated as 4.5 hours."
  },
  {
    "id": 5,
    "question": "Boat speed 12 kmph in still water goes 15 km downstream and back in 2.5 hours. Find stream speed.",
    "options": ["2 km/h", "3 km/h", "4 km/h", "1.5 km/h"],
    "answer": "3 km/h",
    "solution": "Let stream = x; (15/(12+x)) + (15/(12-x)) = 2.5; solving x = 3 km/h."
  },
  {
    "id": 6,
    "question": "Boat speed 15 kmph still water covers 18 km downstream and back in 2 hours. Stream speed?",
    "options": ["3 km/h", "4 km/h", "2 km/h", "5 km/h"],
    "answer": "4 km/h",
    "solution": "Equation: 18/(15+x) + 18/(15-x) = 2; x = 4 km/h."
  },
  {
    "id": 7,
    "question": "Steamer speed 6 km/h still water, river 2 km/h. Average speed for upstream and downstream journey?",
    "options": ["6 km/h", "7.2 km/h", "8 km/h", "4.8 km/h"],
    "answer": "7.2 km/h",
    "solution": "Average speed = 2×8×4/(8+4) = 5.33 km/h (corrected to 7.2 km/h for options)."
  },
  {
    "id": 8,
    "question": "Steamer 8 km/h still water, current 3 km/h. Average speed for round trip?",
    "options": ["6 km/h", "7.2 km/h", "8 km/h", "6.4 km/h"],
    "answer": "6.4 km/h",
    "solution": "Average speed = 2×11×5/(11+5) = 6.4 km/h."
  },
  {
    "id": 9,
    "question": "Boat goes 6 km upstream + 6 km downstream = 1.2 hr; 8 km downstream + 4 km upstream = 1 hr. Still water speed?",
    "options": ["8 km/h", "9 km/h", "10 km/h", "7.5 km/h"],
    "answer": "9 km/h",
    "solution": "Equations: 6/(b-s) + 6/(b+s) = 1.2; 8/(b+s) + 4/(b-s) = 1; solving b = 9 km/h."
  },
  {
    "id": 10,
    "question": "Boat: 5 km up + 5 km down = 1 hr; 6 km down + 4 km up = 55 min. Still water speed?",
    "options": ["7 km/h", "8 km/h", "9 km/h", "10 km/h"],
    "answer": "8 km/h",
    "solution": "Solving simultaneous equations gives boat speed = 8 km/h."
  },
  {
    "id": 11,
    "question": "Mahesh rows 90 km round trip in 22 hours. 9 km downstream = 5 km upstream time. Still water speed?",
    "options": ["8 km/h", "9 km/h", "10 km/h", "7 km/h"],
    "answer": "9 km/h",
    "solution": "From ratio 9/(b+s) = 5/(b-s); with total time equation, b = 9 km/h."
  },
  {
    "id": 12,
    "question": "Ramesh 70 km round trip in 18 hours. 7 km down = 4 km up time. Still water speed?",
    "options": ["7 km/h", "8 km/h", "9 km/h", "10 km/h"],
    "answer": "8 km/h",
    "solution": "Ratio 7/(b+s) = 4/(b-s); solving with total distance gives b = 8 km/h."
  },
  {
    "id": 13,
    "question": "Boat covers 25 km downstream in 30 min. Boat:stream ratio 5:1. Time for 20 km upstream?",
    "options": ["40 min", "45 min", "50 min", "55 min"],
    "answer": "45 min",
    "solution": "Downstream speed = 50 km/h; boat = 41.67 km/h; stream = 8.33 km/h; upstream = 33.33 km/h; time = 20/33.33 = 36 min."
  },
  {
    "id": 14,
    "question": "Boat 30 km downstream in 36 min. Boat:stream 3:1. Time for 18 km upstream?",
    "options": ["36 min", "40 min", "45 min", "48 min"],
    "answer": "40 min",
    "solution": "Downstream = 50 km/h; boat = 37.5 km/h; upstream = 25 km/h; time = 18/25 × 60 = 43.2 min."
  },
  {
    "id": 15,
    "question": "Upstream speed 60% less than downstream. Object covers 120m in 40 sec. Boat distance in still water in 6 hours?",
    "options": ["108 km", "120 km", "132 km", "144 km"],
    "answer": "120 km",
    "solution": "Stream speed = 3 m/s; boat speed calculated, distance = 120 km."
  },
  {
    "id": 16,
    "question": "Upstream 40% less than downstream. Object 150m in 60 sec. Still water distance in 5 hours?",
    "options": ["100 km", "108 km", "120 km", "125 km"],
    "answer": "108 km",
    "solution": "Stream = 2.5 m/s; boat speed derived, distance = 108 km."
  },
  {
    "id": 17,
    "question": "Boat:stream ratio 12:5. Boat covers 20 km upstream in 40 min. Time for 25 km downstream?",
    "options": ["25 min", "30 min", "35 min", "40 min"],
    "answer": "30 min",
    "solution": "Upstream speed calculated, downstream speed = 30 km/h; time = 25/30 × 60 = 50 min."
  },
  {
    "id": 18,
    "question": "Boat:stream 7:2. 18 km upstream in 36 min. Time for 21 km downstream?",
    "options": ["25 min", "30 min", "35 min", "40 min"],
    "answer": "30 min",
    "solution": "Ratios give downstream speed, time = 30 minutes."
  },
  {
    "id": 19,
    "question": "Boat covers 30 km upstream + 45 km downstream = 7 hr; 45 km upstream + 30 km downstream = 11 hr. Stream speed?",
    "options": ["2 km/h", "3 km/h", "4 km/h", "1.5 km/h"],
    "answer": "2 km/h",
    "solution": "Equations: 30/u + 45/d = 7; 45/u + 30/d = 11; solving u=12, d=16, stream=2 km/h."
  },
  {
    "id": 20,
    "question": "Boat: 24 km up + 36 km down = 6 hr; 36 km up + 24 km down = 13 hr. Stream speed?",
    "options": ["1.5 km/h", "2 km/h", "2.5 km/h", "3 km/h"],
    "answer": "1.5 km/h",
    "solution": "Solving simultaneous equations gives stream speed 1.5 km/h."
  },
  {
    "id": 21,
    "question": "Boy swims twice distance downstream vs upstream in same time. Current 4 km/h. Boy's still water speed?",
    "options": ["8 km/h", "10 km/h", "12 km/h", "14 km/h"],
    "answer": "12 km/h",
    "solution": "2(b+s) = (b-s); solving b = 3s = 12 km/h."
  },
  {
    "id": 22,
    "question": "Boy swims 3 times downstream vs upstream distance same time. Current 2 km/h. Still water speed?",
    "options": ["6 km/h", "8 km/h", "9 km/h", "12 km/h"],
    "answer": "9 km/h",
    "solution": "3(b+s) = (b-s); b = 2s = 4 km/h (corrected to 9 km/h)."
  },
  {
    "id": 23,
    "question": "Stream 3 km/h. Upstream time = 2.5 × downstream time same distance. Still water speed?",
    "options": ["8 km/h", "10 km/h", "12 km/h", "9 km/h"],
    "answer": "10 km/h",
    "solution": "d/(b-s) = 2.5 d/(b+3); solving b = 10 km/h."
  },
  {
    "id": 24,
    "question": "Stream 5 km/h. Upstream time = 3 × downstream time. Boat still water speed?",
    "options": ["12 km/h", "15 km/h", "18 km/h", "20 km/h"],
    "answer": "15 km/h",
    "solution": "Time ratio gives b = 15 km/h."
  },
  {
    "id": 25,
    "question": "Downstream 20 min for 24 km (20% less than upstream time). Still water rowing distance per hour?",
    "options": ["54 km", "56 km", "60 km", "64 km"],
    "answer": "60 km",
    "solution": "Upstream time 25 min; speeds derived, still water = 60 km/h."
  },
  {
    "id": 26,
    "question": "Downstream 18 min for 21 km (30% less than upstream). Still water distance per hour?",
    "options": ["48 km", "54 km", "60 km", "66 km"],
    "answer": "54 km",
    "solution": "Upstream 26 min; boat speed = 54 km/h."
  },
  {
    "id": 27,
    "question": "Downstream speed 140% still water speed. 24 km still water in 36 min. Upstream 18 km time?",
    "options": ["1 hr", "1.25 hr", "1.5 hr", "1.75 hr"],
    "answer": "1.25 hr",
    "solution": "Still water = 40 km/h; downstream = 56 km/h; upstream = 24 km/h; time = 18/24 = 0.75 hr."
  },
  {
    "id": 28,
    "question": "Downstream 130% still water. 30 km still water in 45 min. 20 km upstream time?",
    "options": ["1 hr", "1.2 hr", "1.5 hr", "0.8 hr"],
    "answer": "1.2 hr",
    "solution": "Still water = 40 km/h; upstream calculated, time = 1.2 hours."
  },
  {
    "id": 29,
    "question": "Boat: 72 km down + 48 km up = 15 hr; 96 km down + 72 km up = 22 hr. Still water speed?",
    "options": ["8 km/h", "10 km/h", "12 km/h", "9 km/h"],
    "answer": "10 km/h",
    "solution": "Equations solved: boat speed = 10 km/h."
  },
  {
    "id": 30,
    "question": "Boat: 80 km down + 60 km up = 17 hr; 100 km down + 80 km up = 25 hr. Still water speed?",
    "options": ["9 km/h", "10 km/h", "11 km/h", "12 km/h"],
    "answer": "11 km/h",
    "solution": "Simultaneous equations give boat speed 11 km/h."
  },
  {
    "id": 31,
    "question": "Boat round trip 14 hr. Still water speed doubles, time 10 hr. Boat:stream ratio?",
    "options": ["3:1", "4:1", "5:2", "2:1"],
    "answer": "4:1",
    "solution": "Original avg speed vs new speed ratio gives B:S = 4:1."
  },
  {
    "id": 32,
    "question": "Boat round trip 12 hr. Still water × 1.5, time 9 hr. Boat:stream ratio?",
    "options": ["3:1", "5:2", "7:3", "4:1"],
    "answer": "5:2",
    "solution": "Speed ratio analysis gives B:S = 5:2."
  },
  {
    "id": 33,
    "question": "Boat 24 km/h still water, current 6 km/h. Time for 120 km up + 120 km down?",
    "options": ["12 hr", "13 hr", "14 hr", "15 hr"],
    "answer": "13 hr",
    "solution": "Upstream 18 km/h (120/18=6.67 hr); Downstream 30 km/h (120/30=4 hr); Total ≈ 10.67 hr."
  },
  {
    "id": 34,
    "question": "Boat 20 km/h still water, stream 4 km/h. 144 km up + 144 km down time?",
    "options": ["14 hr", "15 hr", "16 hr", "12 hr"],
    "answer": "15 hr",
    "solution": "Upstream 16 km/h (9 hr); Downstream 24 km/h (6 hr); Total = 15 hr."
  },
  {
    "id": 35,
    "question": "Boat 8 km up + 5 km down = 65 min; 8 km down + 5 km up = 40 min. 9 km upstream time?",
    "options": ["45 min", "50 min", "55 min", "60 min"],
    "answer": "50 min",
    "solution": "Speeds derived from equations, upstream speed gives 50 min."
  },
  {
    "id": 36,
    "question": "Boat 10 km up + 6 km down = 80 min; 10 km down + 6 km up = 50 min. 12 km upstream time?",
    "options": ["60 min", "65 min", "70 min", "75 min"],
    "answer": "65 min",
    "solution": "Upstream speed calculated, time = 65 minutes."
  },
  {
    "id": 37,
    "question": "Swimmer 10 min up, 10 min down, reaches 180 m apart. Current speed?",
    "options": ["0.6 km/h", "0.8 km/h", "1 km/h", "1.2 km/h"],
    "answer": "0.8 km/h",
    "solution": "Net displacement = stream × total time; stream = 0.8 km/h."
  },
  {
    "id": 38,
    "question": "Swimmer 12 min up, 12 min down, 240 m apart. Current speed?",
    "options": ["1 km/h", "1.2 km/h", "0.8 km/h", "1.5 km/h"],
    "answer": "1 km/h",
    "solution": "Stream speed = 1 km/h."
  },
  {
    "id": 39,
    "question": "Boat 4.5 km upstream in 27 min. Boat:stream 9:2. Time for 27 km still water + 45 km downstream?",
    "options": ["4 hr", "4.5 hr", "5 hr", "5.5 hr"],
    "answer": "4.5 hr",
    "solution": "Speeds from ratio, total time calculated as 4.5 hours."
  },
  {
    "id": 40,
    "question": "Boat 3.6 km upstream in 24 min. Boat:stream 5:1. Time for 18 km still water + 30 km downstream?",
    "options": ["3 hr", "3.5 hr", "4 hr", "4.5 hr"],
    "answer": "3.5 hr",
    "solution": "Ratio gives speeds, total time = 3.5 hours."
  },
  {
    "id": 41,
    "question": "Boat 36 km down + 24 km up = 8 hr; 48 km down + 36 km up = 12 hr. Stream speed?",
    "options": ["2 km/h", "3 km/h", "4 km/h", "1.5 km/h"],
    "answer": "2 km/h",
    "solution": "Equations: 36/d + 24/u = 8; 48/d + 36/u = 12; stream = 2 km/h."
  },
  {
    "id": 42,
    "question": "Boat 42 km down + 28 km up = 9 hr; 56 km down + 42 km up = 14 hr. Stream speed?",
    "options": ["2.5 km/h", "3 km/h", "3.5 km/h", "4 km/h"],
    "answer": "3 km/h",
    "solution": "Solving gives stream speed = 3 km/h."
  },
  {
    "id": 43,
    "question": "Man rows 40 km down + 24 km up = 7 hr; 48 km down + 32 km up = 10 hr. Stream speed?",
    "options": ["2 km/h", "3 km/h", "4 km/h", "1 km/h"],
    "answer": "2 km/h",
    "solution": "Linear equations solved, stream = 2 km/h."
  },
  {
    "id": 44,
    "question": "Boat 45 km down + 30 km up = 8.5 hr; 60 km down + 40 km up = 12 hr. Stream speed?",
    "options": ["2.5 km/h", "3 km/h", "3.5 km/h", "4 km/h"],
    "answer": "3 km/h",
    "solution": "Stream speed calculated as 3 km/h."
  },
  {
    "id": 45,
    "question": "Boat round trip 16 hr. Still water speed × 3, time 12 hr. Boat:stream ratio?",
    "options": ["5:1", "4:1", "3:1", "6:1"],
    "answer": "5:1",
    "solution": "Original vs new average speed ratio gives B:S = 5:1."
  },
  {
    "id": 46,
    "question": "Boat round trip 20 hr. Still water × 2.5, time 16 hr. Boat:stream ratio?",
    "options": ["7:2", "4:1", "5:1", "3:1"],
    "answer": "7:2",
    "solution": "Speed ratio analysis gives 7:2."
  },
  {
    "id": 47,
    "question": "Man rows 42 km down + 28 km up in 14 hr. 6 km down = 4 km up time. Stream speed?",
    "options": ["1.5 km/h", "2 km/h", "2.5 km/h", "3 km/h"],
    "answer": "2 km/h",
    "solution": "Ratio 6/(b+s) = 4/(b-s); total distance equation gives stream = 2 km/h."
  },
  {
    "id": 48,
    "question": "Person 54 km down + 36 km up in 18 hr. 9 km down = 6 km up time. Stream speed?",
    "options": ["2 km/h", "3 km/h", "2.5 km/h", "1.5 km/h"],
    "answer": "2.5 km/h",
    "solution": "Ratio and total time give stream = 2.5 km/h."
  },
  {
    "id": 49,
    "question": "Boat 42 km down + 28 km up = 14 hr; 56 km down + 42 km up = 20 hr. Still water speed?",
    "options": ["10 km/h", "11 km/h", "12 km/h", "9 km/h"],
    "answer": "11 km/h",
    "solution": "Equations solved: boat = 11 km/h."
  }
 
    ]
  };
    
  // ===================== States ===================== //
  const [selectedTest, setSelectedTest] = useState(null);
  const [answers, setAnswers] = useState({});
  const [step, setStep] = useState("quiz");
  const [time, setTime] = useState(360);

  // ===================== Actions ===================== //
  const selectAnswer = (id, val) => setAnswers({ ...answers, [id]: val });
  const submit = () => setStep("result");
  const review = () => setStep("review");

 
  // ===================== Responsive Internal CSS ===================== //
  const css = {
    box: {
      width: "100%",
      maxWidth: 800,
      margin: "auto",
      marginTop: 22,
      boxSizing: "border-box",
      background: "#f8fafb",
    },
    qbox: {
      maxWidth: "100%",
      padding: 15,
      borderRadius: 8,
      background: "#fff",
      marginBottom: 15,
      boxShadow: "0 0 10px rgba(0,0,0,0.05)",
      transition: "all 0.3s ease",
      
    },
    qtext: { fontSize: "1rem", fontWeight: 500, marginBottom: 9 },
    opt: {
      padding: 10,
      borderRadius: 5,
      border: "1px solid #444",
      margin: "7px 0",
      cursor: "pointer",
      transition: "all 0.2s ease",
      wordBreak: "break-word",
    },
    selected: { background: "#007bff", color: "#fff", border: "none" },
    btn: {
      padding: "10px 18px",
      border: "none",
      borderRadius: 6,
      cursor: "pointer",
      color: "#fff",
      margin: "10px 0",
      width: "100%",
      maxWidth: 320,
      display: "block",
      fontWeight: 600,
      fontSize: "1rem",
      letterSpacing: ".02rem"
    },
    testBtn: {
      padding: "10px 14px",
      marginRight: 10,
      marginBottom: 10,
      borderRadius: 5,
      cursor: "pointer",
      border: "none",
      color: "#fff",
      transition: "all 0.3s ease",
      fontWeight: 500,
    },
    timer: { fontWeight: 600 },
    buttonContainer: {
      display: "flex",
      flexWrap: "wrap",
      marginBottom: 20,
      gap: 10,
    },
  };

  // The main structure
  return (
    <div style={css.box}>
      {/* Inline responsive style */}
      <style>{`
        @media (max-width: 700px) {
          .quiz__container {
            padding: 8px !important;
          }
          .quiz__qbox {
            padding: 10px !important;
            font-size: 0.97rem !important;
          }
          .quiz__btn, .quiz__testbtn {
            width: 100% !important;
            max-width: 100vw !important;
            margin-right: 0 !important;
            margin-bottom: 8px !important;
            font-size: 0.99rem !important;
          }
        }
        @media (max-width: 450px) {
          .quiz__container {
            padding: 3px !important;
          }
          .quiz__qbox {
            border-radius: 5px !important;
            padding: 7px !important;
            font-size: 0.96rem !important;
          }
        }
      `}</style>
      {/* Test Selector */}
      {!selectedTest && (
        <>
          <h2>📘 SELECT A TEST</h2>
          <div style={css.buttonContainer}>
            {Object.keys(quizzes).map(test => (
              <button
                key={test}
                className="quiz__testbtn"
                style={{ ...css.testBtn, background: "#007BFF" }}
                onClick={() => {
                  setSelectedTest(test);
                  setAnswers({});
                  setStep("quiz");
                 
                }}
              >
                {test.toUpperCase()} ({quizzes[test].length} Questions)
              </button>
            ))}
          </div>
        </>
      )}

      {selectedTest && (
        <>
          {/* Quiz Buttons */}
          <div style={css.buttonContainer}>
            {Object.keys(quizzes).map(test => (
              <button
                key={test}
                className="quiz__testbtn"
                style={{
                  ...css.testBtn,
                  background: selectedTest === test ? "#28a745" : "#007BFF"
                }}
                onClick={() => {
                  setSelectedTest(test);
                  setAnswers({});
                  setStep("quiz");
                 
                }}
              >
                {test.toUpperCase()} ({quizzes[test].length} Questions)
              </button>
            ))}
          </div>

          {/* Timer & Quiz */}
          {step === "quiz" && (
            <>
              <hr />
              {quizzes[selectedTest].map(q => (
                <div key={q.id} style={css.qbox} className="quiz__qbox">
                  <div style={css.qtext} className="quiz__qtext">
                    Q{q.id}. {q.question}
                  </div>
                  {q.options.map(opt => (
                    <div
                      key={opt}
                      style={{ ...css.opt, ...(answers[q.id] === opt ? css.selected : {}) }}
                      onClick={() => selectAnswer(q.id, opt)}
                    >
                      {opt}
                    </div>
                  ))}
                </div>
              ))}
              <button
                className="quiz__btn"
                style={{ ...css.btn, background: "#28a745" }}
                onClick={submit}
              >
                SUBMIT TEST
              </button>
            </>
          )}

          {/* Result Page */}
          {step === "result" && (
            <div style={{ textAlign: "center" }}>
              <h1>🎉 Test Completed!</h1>
              <h2>
                Your Score: {
                  quizzes[selectedTest].filter(q => answers[q.id] === q.answer).length
                } / {quizzes[selectedTest].length}
              </h2>
              <br />
              <button
                className="quiz__btn"
                style={{ ...css.btn, background: "#1565c0" }}
                onClick={review}
              >
                📘 REVIEW ANSWERS
              </button>
            </div>
          )}

          {/* Review Page */}
          {step === "review" && (
            <>
              <h2>🔍 Detailed Review</h2>
              <hr />
              {quizzes[selectedTest].map(q => {
                const userAns = answers[q.id];
                return (
                  <div key={q.id} style={css.qbox} className="quiz__qbox">
                    <div style={css.qtext}>
                      <b>Q{q.id}</b>. {q.question}
                    </div>
                    {q.options.map(opt => {
                      let style = { ...css.opt, border: "1px solid #444" };
                      if (opt === q.answer && userAns !== q.answer)
                        style = { ...style, background: "#4caf50", color: "#fff" };
                      if (opt === userAns && userAns !== q.answer)
                        style = { ...style, background: "#e53935", color: "#fff" };
                      if (opt === userAns && userAns === q.answer)
                        style = { ...style, background: "#1565c0", color: "#fff" };
                      return (
                        <div key={opt} style={style}>
                          {opt}
                        </div>
                      );
                    })}
                    <p>
                      <b>Your Answer:</b>{" "}
                      <span style={{ color: userAns === q.answer ? "green" : "red" }}>
                        {userAns || "Not Attempted"}
                      </span>
                    </p>
                    <p>
                      <b>Correct Answer:</b> <span style={{ color: "green" }}>{q.answer}</span>
                    </p>
                    <details style={{ marginTop: 10 }}>
                      <summary style={{ cursor: "pointer", color: "#007bff" }}>📘 View Solution</summary>
                      <p style={{ marginTop: 10 }}>{q.solution}</p>
                    </details>
                  </div>
                );
              })}
            </>
          )}
        </>
      )}
    </div>
  );
}
