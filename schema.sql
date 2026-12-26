
CREATE TABLE IF NOT EXISTS applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    application_reference TEXT NOT NULL UNIQUE,

    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    whatsapp TEXT,

    gender TEXT NOT NULL,
    state TEXT NOT NULL,
    city TEXT NOT NULL,

    skills TEXT NOT NULL,
    experience TEXT NOT NULL,

    device TEXT NOT NULL,
    internet TEXT NOT NULL,
    availability TEXT NOT NULL,

    motivation TEXT NOT NULL,
    referral TEXT,

    application_status TEXT NOT NULL DEFAULT 'pending',
    payment_status TEXT NOT NULL DEFAULT 'unpaid',

    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_applications_email
ON applications(email);

CREATE INDEX IF NOT EXISTS idx_applications_status
ON applications(application_status);

CREATE INDEX IF NOT EXISTS idx_applications_created
ON applications(created_at);
