import { Logger } from '../src/utils/Logger.js';

class BaseQueue {
  constructor(queueName) {
    this.name = queueName;
    // In a production app, we would initialize BullMQ/RabbitMQ here.
    // For now, we simulate async job processing.
  }

  async add(jobName, payload) {
    Logger.info(`[${this.name}] Job ${jobName} added to queue. Payload:`, payload);
    
    // Simulating background processing without blocking the main thread
    setImmediate(() => {
      this.process(jobName, payload).catch(err => {
        Logger.error(`[${this.name}] Job ${jobName} failed`, err);
      });
    });
  }

  async process(jobName, payload) {
    // Override this method in subclasses
    throw new Error('Process method must be implemented by subclasses');
  }
}

export default BaseQueue;
