CREATE TABLE IF NOT EXISTS customers (
    customer_id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL CHECK (NAME != ''),
    email VARCHAR(255) NOT NULL CHECK (email != '')
);

CREATE TABLE IF NOT EXISTS orders (
    order_id SERIAL PRIMARY KEY,
    "sum" money NOT NULL CHECK ("sum" > 0::money),
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    customer_id INT NOT NULL REFERENCES customers(customer_id) ON DELETE NO ACTION
);

INSERT INTO customers (name, email) VALUES
    ('Дмитрий', 'dmitry@ya.ru'),
    ('Андрей', 'andrey@ya.ru'),
    ('Сергей', 'sergey@ya.ru');

INSERT INTO orders ("sum", customer_id) VALUES
    (100, 1),
    (200, 2),
    (300, 3),
    (400, 1);

SELECT
    c.name,
    o."sum"
FROM
    customers c
    LEFT JOIN orders o ON c.customer_id = o.customer_id;

