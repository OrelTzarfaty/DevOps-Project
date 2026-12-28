-- רץ פעם אחת בלבד, כשה-volume של ה-db ריק
CREATE TABLE orders (
  id   SERIAL PRIMARY KEY,
  item TEXT NOT NULL
);

INSERT INTO orders (item) VALUES ('laptop'), ('book');
