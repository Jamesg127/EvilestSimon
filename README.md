# Evilest Simon

API Contract: Evil Simon
Team members: James Gioia, Alex Cepeda, Benjamin Faier, Ezekiel Abernathy, Olive Ascani
 Last updated: 2026/11/13
1. Use Cases
A user can play the game
A user can see their score
A user can see other peoples scores
2. Business Rules
A player must have a username
A player on the leaderboard must have a score and a username
You can share a username with someone else 
3. Resources
Resource: runInfo
Field
Type
Required?
Notes
id
integer
Yes
PK, Unique ID
playerName
string
Yes
FK from player, Unique 
length
int
Yes
>=0
time
decimal
Yes
>=0





Resource: colors
Field
Type
Required?
Notes
runId
integer
Yes
FK from runInfo, Unique ID
color
string
Yes
One of the colors
round
integer
Yes
What number in the run a color is

4. Endpoint Summary
Endpoint name
Method
URL
Login required?
leaderboard
GET
/api/leaderboard/amount=
No
addtoruninfo
POST
/api/addtoruninfo
No
home
GET, POST
/leaderboard
No
game
GET, POST
/game
No

5. Endpoint Details
Endpoint: leaderboard
Method + URL: Leaderboard /api/leaderboard/top=<int:top>
Description: Gets the top ‘top’ amount of scores.
Login required? No
Roles allowed: Any user
Owner (back end): NA
Used by (front-end page/component): Leaderboard
Success response: status 200
Endpoint: addtoruninfo
Method + URL: Leaderboard /api/addtoruninfo
Description: Receives a JSON file and adds the contents to the runInfo table
Login required? No
Roles allowed: Any user
Owner (back end): NA
Used by (front-end page/component): Game
Request
{
  "name": name
  "score": score
  "time": time
  "sequence": sequence
}
Success response: status 200
{
  "Recieved"
}

6. Error Format
Every error response will look like:
{
  "error": "Could not load data"
}
Status codes we use:
Status
Meaning in our API
500 Internal Server Error
Something was sent wrong

7. Logins and Roles
Does our program have user logins? No
8. Changing This Contract
How to propose a change: Example: open a GitHub issue, or post in our team chat
Who needs to approve a change: Everyone
How we'll tell the rest of the team: In person
Change Log
Date
Change
Approved by
12/2
Not using player, removed from database
Team


