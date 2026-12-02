import os

import psycopg
from dotenv import load_dotenv
from flask import Flask, request, render_template
from flask_login import (LoginManager, UserMixin, current_user,
                        login_required, login_user, logout_user)
from werkzeug.security import check_password_hash
from werkzeug.security import generate_password_hash
import requests
import logging

from flask_cors import CORS

load_dotenv()
conn_str = os.environ["DATABASE_URL"]

app = Flask(__name__)

CORS(app,
     supports_credentials=True,
     allow_headers=["Content-Type", "Authorization"],
     origins=["http://127.0.0.1:5000", "http://192.168.110.157:5500, http://192.168.111.253, http://localhost:5000, http://127.0.0.1:5500, http://192.168.110.247:5500, http://192.168.110.247"])
     


logging.info("Server start")

#Returns the the requested amount for the leaderboard
@app.route("/api/leaderboard/top=<int:top>")
def leaderboard(top):
    try:
        with psycopg.connect(conn_str) as conn:
            with conn.cursor() as cur:
                cur.execute(f"SELECT playerName, score, timeTaken FROM runInfo ORDER BY score DESC, timeTaken, playerName")

                data = cur.fetchall()
                
                leaderboard = {0:{
                                "Name":"",
                                "Score":0,
                                "Time":0.00}}
                try:
                    for i in range(0,top):
                        leaderboard.update({i:{"Name":data[i][0]}})
                        leaderboard[i]["Score"] = data[i][1]
                        leaderboard[i]["Time"] = data[i][2]
                except Exception:
                    pass

                return(leaderboard)
    except Exception:
            return {"error": "Could not load data"}, 500

id = 0
#Adds information sent from game into the server
@app.route("/api/addtoruninfo", methods=["POST"])
def addToRunInfo():
    # try:
    with psycopg.connect(conn_str) as conn:
        with conn.cursor() as cur:
            global id

            data = request.get_json()

            id = cur.execute("SELECT id FROM runInfo ORDER BY id DESC LIMIT 1;").fetchone()
            if (id == None):
                id = 0
            else:
                id = int(id[0])+1
            name = data["name"]
            score = data["score"]
            timeTaken = data["time"]
            run_colors = data["sequence"]

            addToColors(id, run_colors)

            if (cur.execute("SELECT * FROM player WHERE playerName = %s;", (name, )).fetchall() == []):
                cur.execute("INSERT INTO player (playerName) VALUES (%s);", (name, ))
            
            cur.execute("INSERT INTO runInfo (id, playerName, score, timeTaken) VALUES (%s, %s, %s, %s);", (id, name, score, timeTaken, ))

            return "Recieved"


    # except Exception:
    #     return {"error": "Could not load data"}, 500

# @app.route("/api/colors", methods=["POST", "GET"])
#Adds each color in a run to the database
def addToColors(run_id, run_colors):
    # try:
    with psycopg.connect(conn_str) as conn:
        with conn.cursor() as cur:
            round = 0
            for c in run_colors:
                round += 1
                cur.execute("INSERT INTO colors (runId, round, color) VALUES (%s, %s, %s);", (run_id, round, c))


    # except Exception:
    #     return {"error": "Could not load data"}, 500



#Remove later
#Like acuatlly remove it when testing is done
#Or at least make it admin only (NO DON'T DO THIS IT NEEDS A LOGIN) 
@app.route("/api/clear", methods=["POST", "GET"])
def clearTables():
    # try:
    with psycopg.connect(conn_str) as conn:
        with conn.cursor() as cur:
            cur.execute("DELETE FROM runInfo;")
            cur.execute("DELETE FROM runInfo;")
            cur.execute("DELETE FROM colors;")

            return "Cleared tables"

@app.after_request
def add_cors_headers(resp):
    resp.headers["Access-Control-Allow-Origin"] = "*"
    resp.headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization"
    resp.headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, DELETE, OPTIONS"
    return resp

@app.route('/leaderboard')
def home():
    # Render and return the HTML file from the templates folder
    return render_template('index.html')
@app.route("/game", methods=["GET", "POST"])
def game():
    return render_template("game.html")     

if __name__ == "__main__":
    app.run(debug=True, host='0.0.0.0', port=5000)