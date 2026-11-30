// This file sends one simple error message back to React.
// Express 5 sends async errors here automatically.
export const errorHandler = (error, req, res, next) => {
  const statusCode = error.statusCode || 500;
  const message =
    statusCode === 500 ? "Something went wrong." : error.message;

  if (statusCode === 500) console.error(error);

  res.status(statusCode).json({ error: message });
};

export const notFound = (req, res) => {
  res.status(404).json({ error: "Route not found." });
};
