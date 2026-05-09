const winston = require('winston');

const logger = winston.createLogger({
  transports: [
    new winston.transports.Console(), // Shows in CMD
    new winston.transports.File({ filename: 'security.log' })
]
});

logger.info('Security Application started on Port 3000');