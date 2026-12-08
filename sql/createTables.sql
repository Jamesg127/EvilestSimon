DROP TABLE IF EXISTS player CASCADE;
DROP TABLE IF EXISTS runInfo CASCADE;
DROP TABLE IF EXISTS colors CASCADE;


CREATE TABLE player (
     playerName varchar(255) NOT NULL PRIMARY KEY
);

CREATE TABLE runInfo (
     id INTEGER PRIMARY KEY,
     playerName varchar(255) REFERENCES player(playerName),
     score INTEGER,
     timeTaken DECIMAL(10, 2) CHECK (timeTaken >= 0)
);

ALTER TABLE player
ADD COLUMN bestRunId INTEGER REFERENCES runInfo(id); 

CREATE TABLE colors (
     runId INTEGER,
     round INTEGER NOT NULL CHECK (round >= 1),
     color varchar(255) NOT NULL CHECK (color IN('tr','br','tl','bl','f'))
    -- FOREIGN KEY (runId) REFERENCES runInfo(id)
 );
