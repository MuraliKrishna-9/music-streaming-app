-- Sample SQL to insert initial tracks (optional)
CREATE TABLE IF NOT EXISTS track (id BIGINT AUTO_INCREMENT PRIMARY KEY, title VARCHAR(255), artist VARCHAR(255), album VARCHAR(255), url VARCHAR(1024));
INSERT INTO track (title, artist, album, url) VALUES ('Sample Song', 'Sample Artist', 'Sample Album', '');
