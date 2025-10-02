class logger {
  constructor() {
    if (logger.instance) {
      return logger.instance;
    }
    this.logs = [];
    logger.instance = this;
    this.counter = 0;
  }

  logMessage() {
    this.counter++;
    this.logs.push("printer");
    console.log("Log:", this.counter, "logArray:", this.logs);
  }
}
const insta = new logger();
insta.logMessage();
insta.logMessage();
insta.logMessage();
insta.logMessage();
insta.logMessage();
insta.logMessage();
