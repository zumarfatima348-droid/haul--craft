\# HaulCraft - Assignment #3

Student: Luqman Arshad

Roll No: FA24-BSCS-262

Last Digit R = 2



\## Business Rules

Discount: 7% (5 + R) on 3 or more distinct items

Service Charge: PKR 140 (100 + 20 x R) for non-empty plan

Maximum Quantity: 4 (2 + R) or capacity, whichever is smaller



\## Additional Business Rule

If 2 or more Training courses are selected, one free study guide is provided.

Purpose: To encourage students to choose Training courses.

Implementation: In calc() function, count Training items. If count >= 2, show message.



\## Files

\- index.html : Home page, Embedded JavaScript for summary

\- planner.html : Planner page, External planner.js

\- registration.html : Form page, External registration.js

\- data.js : 8 records, 3 categories, array of objects

\- style.css : Shared responsive CSS

\- planner.js : Search, filter, add, remove, calculation, budget

\- registration.js : Validation, character count, try...catch

\- loop\_practice.js : for, while, do...while practice

\- TESTING.md : 12+ test cases



\## JavaScript Concepts Used

Variables (let/const), Functions (6+), for loop, while loop, do...while loop,

Array methods (map, filter, find, forEach, push, splice), Math.min/max,

Date for date validation, getElementById, querySelector, textContent,

classList, style.color, click/input/change/submit events, try...catch



\## DOM Tree

section (parent)

&#x20;   - h2 (child 1)

&#x20;   - p#summary (child 2, sibling of h2)

&#x20;       - text node "Total Courses: 8..."



\## Assistance Declaration

Pseudocode and manual calculations were done independently.

AI was consulted for syntax. I checked, changed and understood the code myself.

I can explain and modify this code.



\## How To Run

Open index.html in browser. Click PLANNER.

