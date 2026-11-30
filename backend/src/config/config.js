// This file keeps settings in one place.
// Later, Kubernetes will supply these values as environment variables:
// ConfigMap gives the normal values, and Secret gives DB_PASSWORD.
// The values after || are local defaults for running on your laptop.
export const config = {
  port: Number(process.env.PORT) || 5000,
  database: {
    // In Kubernetes, DB_HOST will be postgres, the PostgreSQL Service name.
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME || "notes_db",
    user: process.env.DB_USER || "notes_user",
    password: process.env.DB_PASSWORD || "notes_password",
  },
};
