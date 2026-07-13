CREATE table IF NOT EXISTS employees (
    employee_id SERIAL PRIMARY KEY,
    "name" VARCHAR(255) NOT NULL CHECK ("name" != ''),
    "position_id" INTEGER REFERENCES positions ("position_id") ON DELETE SET NULL,
    "salary" INTEGER NOT NULL CHECK (salary > 0)
);

DROP TABLE IF EXISTS employees;

CREATE table IF NOT EXISTS positions (
    "position_id" SERIAL PRIMARY KEY,
    "title" VARCHAR(255) NOT NULL CHECK ("title" != '') UNIQUE
);

INSERT INTO
    positions ("title")
VALUES ('директор'),
    ('заместитель'),
    ('frontend-программиcт');

INSERT INTO
    employees ("name", "position_id", "salary")
VALUES ('Павел', (SELECT position_id FROM positions WHERE title = 'директор'), 200000),
    (
        'Сергей',
        (SELECT position_id FROM positions WHERE title = 'заместитель'),
        190000
    ),
    (
        'Марина',
        (SELECT position_id FROM positions WHERE title = 'frontend-программиcт'),
        180000
    ),
    (
        'Тимур',
        (SELECT position_id FROM positions WHERE title = 'frontend-программиcт'),
        120000
    );


SELECT * FROM employees e JOIN positions p ON e."position_id" = p."position_id";
