// Supabase Project Configuration
window.SUPABASE_URL = 'https://vqhpfbjooffnkblfckso.supabase.co';
window.SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZxaHBmYmpvb2ZmbmtibGZja3NvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk5Nzc4NjUsImV4cCI6MjA4NTU1Mzg2NX0.CBwNiUxNjokkMzMv9tvLfZkBedKjU8sSxlwYH1x9DpY';

// Backend URL - uses current domain in production, localhost in development
if (typeof window !== 'undefined') {
  const isDevelopment = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  window.BACKEND_URL = isDevelopment ? 'http://localhost:54321' : window.location.origin;
}
