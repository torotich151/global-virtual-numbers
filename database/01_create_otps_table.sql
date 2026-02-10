-- Create OTPs table for storing OTP codes and verification status
CREATE TABLE IF NOT EXISTS otps (
    id BIGSERIAL PRIMARY KEY,
    email TEXT NOT NULL,
    code TEXT NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL,
    verified BOOLEAN DEFAULT false,
    verified_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    
    -- Add index on email and created_at for efficient queries
    CONSTRAINT email_not_empty CHECK (email != '')
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_otps_email ON otps(email);
CREATE INDEX IF NOT EXISTS idx_otps_email_created ON otps(email, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_otps_expires_at ON otps(expires_at);

-- Create OTP logs table for audit trail
CREATE TABLE IF NOT EXISTS otp_logs (
    id BIGSERIAL PRIMARY KEY,
    email TEXT NOT NULL,
    action TEXT NOT NULL, -- 'sent', 'verified', 'failed', 'expired'
    reason TEXT,
    ip_address TEXT,
    user_agent TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_otp_logs_email ON otp_logs(email);
CREATE INDEX IF NOT EXISTS idx_otp_logs_created_at ON otp_logs(created_at DESC);

-- Create function to automatically update the updated_at column
CREATE OR REPLACE FUNCTION update_otps_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for updated_at
DROP TRIGGER IF EXISTS trigger_otps_updated_at ON otps;
CREATE TRIGGER trigger_otps_updated_at
    BEFORE UPDATE ON otps
    FOR EACH ROW
    EXECUTE FUNCTION update_otps_updated_at();

-- Cleanup policy: Delete verified OTPs older than 24 hours and unverified OTPs older than 24 hours
-- This helps keep the database clean
CREATE OR REPLACE FUNCTION cleanup_old_otps()
RETURNS void AS $$
BEGIN
    DELETE FROM otps 
    WHERE (verified = true AND verified_at < now() - interval '24 hours')
       OR (verified = false AND expires_at < now());
END;
$$ LANGUAGE plpgsql;
