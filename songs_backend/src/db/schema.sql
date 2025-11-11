
CREATE TABLE Songs (
  song_id INT IDENTITY(1,1) PRIMARY KEY,
  song_name VARCHAR(255) NOT NULL,
  release_date DATE,
  is_listened BIT DEFAULT 0,
  produced_at DATETIME2 DEFAULT GETDATE()
);
SELECT*FROM Songs
