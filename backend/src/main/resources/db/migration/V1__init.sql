CREATE TABLE unit (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(20) NOT NULL,
    name VARCHAR(100) NOT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    CONSTRAINT uq_unit_code UNIQUE (code)
);

CREATE TABLE shift (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    unit_id BIGINT NOT NULL,
    category VARCHAR(20) NOT NULL,
    capacity INT NOT NULL DEFAULT 1,
    start_time DATETIME NOT NULL,
    end_time DATETIME NOT NULL,
    hourly_rate DECIMAL(10, 2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'OPEN',
    notes VARCHAR(500),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_shift_unit FOREIGN KEY (unit_id) REFERENCES unit (id),
    CONSTRAINT chk_shift_hourly_rate CHECK (hourly_rate > 0),
    CONSTRAINT chk_shift_capacity CHECK (capacity BETWEEN 1 AND 5),
    CONSTRAINT chk_shift_end_after_start CHECK (end_time > start_time)
);

CREATE INDEX idx_shift_status ON shift (status);
CREATE INDEX idx_shift_category ON shift (category);
CREATE INDEX idx_shift_unit ON shift (unit_id);
