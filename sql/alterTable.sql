-- 1. Drop the actual existing constraint ("colorcheck")
ALTER TABLE colors
DROP CONSTRAINT IF EXISTS colorcheck;

-- 2. Shorten existing full-word values to single letters
UPDATE colors
SET color = LOWER(LEFT(TRIM(color), 1))
WHERE TRIM(color) IN ('red', 'green', 'blue', 'yellow', 'fail');

-- 3. Change the column type and add the new single-letter constraint
ALTER TABLE colors
ALTER COLUMN color TYPE CHAR(1),
ALTER COLUMN color SET NOT NULL,
ADD CONSTRAINT colorcheck CHECK (color IN ('r', 'g', 'b', 'y', 'f'));
