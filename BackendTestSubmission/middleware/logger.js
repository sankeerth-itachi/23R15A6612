//logging
const logger = (req, res, next) => {
  const logEntry = `[${new Date().toISOString()}] ${req.method} ${
    req.originalUrl
  }`;
  console.log(logEntry);
  next();
};

export default logger;
