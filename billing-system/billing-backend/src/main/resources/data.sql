INSERT INTO customers (name, email, industry) VALUES
('ABC商事', 'accounting@abc.co.jp', '卸売'),
('XYZテック', 'finance@xyz-tech.jp', 'IT'),
('山田工業', 'keiri@yamada-kogyo.jp', '製造');

INSERT INTO invoices (customer_id, title, amount, due_date, status, note) VALUES
(1, '3月分システム保守費用', 150000, '2025-03-31', 'UNPAID', '締め支払'),
(1, '4月分システム保守費用', 150000, '2025-04-30', 'PAID', '振込済'),
(2, 'Webサイト改修一式', 800000, '2025-03-15', 'OVERDUE', '督促中'),
(3, '機械メンテナンス費用', 300000, '2025-04-10', 'UNPAID', null);
