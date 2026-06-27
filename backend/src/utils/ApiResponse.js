class ApiResponse {
  constructor(statusCode, data, message = 'Success', meta = {}) {
    this.success = statusCode < 400;
    this.message = message;
    this.data = data;
    this.meta = meta;
  }
}

export { ApiResponse };
