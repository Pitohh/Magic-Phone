-- Table contacts
CREATE TABLE IF NOT EXISTS contacts (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  photo_url TEXT,
  color VARCHAR(10) DEFAULT '#3B82F6',
  role VARCHAR(20) DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table messages
CREATE TABLE IF NOT EXISTS messages (
  id VARCHAR(50) PRIMARY KEY,
  sender_id VARCHAR(50) NOT NULL,
  recipient_id VARCHAR(50) NOT NULL,
  video_url TEXT NOT NULL,
  duration INTEGER NOT NULL,
  file_size BIGINT NOT NULL,
  status VARCHAR(20) DEFAULT 'sent',
  viewed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Données de test
INSERT INTO contacts (id, name, photo_url, color, role) VALUES
('parent-1', 'Papa', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', '#3B82F6', 'admin'),
('parent-2', 'Maman', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400', '#EC4899', 'admin'),
('parent-3', 'Mamie', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400', '#10B981', 'admin')
ON CONFLICT (id) DO NOTHING;

-- Messages de test
INSERT INTO messages (id, sender_id, recipient_id, video_url, duration, file_size, status) VALUES
('msg-1', 'child-1', 'parent-1', 'https://example.com/video1.mp4', 10, 102400, 'viewed'),
('msg-2', 'child-1', 'parent-2', 'https://example.com/video2.mp4', 5, 51200, 'sent')
ON CONFLICT (id) DO NOTHING;
