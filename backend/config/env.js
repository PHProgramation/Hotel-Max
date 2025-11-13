require('dotenv').config();

module.exports = {
  supabase: {
    url: process.env.SUPABASE_URL || 'https://txzlugkbywyrthrrdygl.supabase.co',
    anonKey: process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR4emx1Z2tieXd5cnRocnJkeWdsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAwMzg0NjEsImV4cCI6MjA3NTYxNDQ2MX0.NClAYpmUqZMzDy2nRqs81NktHBEcc7aWZFy0nXpEhMA',
    serviceKey: process.env.SUPABASE_SERVICE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR4emx1Z2tieXd5cnRocnJkeWdsIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MDAzODQ2MSwiZXhwIjoyMDc1NjE0NDYxfQ.Hy2ueksNpQ1fVcZQHgcNQEolcmFSFt05zVgXxwIPgJg'
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'seu_jwt_secret_muito_seguro_aqui_2024',
    expiresIn: '24h'
  },
  server: {
    port: process.env.PORT || 3000,
    nodeEnv: process.env.NODE_ENV || 'development'
  }
};
