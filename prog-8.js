class Logger {
  show(message) {
    console.log("Default Message:", message);
  }
};
class ConsoleLogger extends Logger {
  show(message) {
    console.log("Console Message:", message);
  }
};
class FileLogger extends Logger {
  show(message) {
    console.log("Writing to file Message:", message);
  }
};
class DBLogger extends Logger {
  show(message) {
    console.log("Saving to database Message:", message);
  }
};
function logMessage(logger, message) {
  logger.show(message);
};
logMessage(new ConsoleLogger(), "User logged in Successfully");
logMessage(new FileLogger(), "User order saved Successfully");
logMessage(new DBLogger(), "Error: Database connection failed");