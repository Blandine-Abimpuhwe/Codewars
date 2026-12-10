
// Retrieve the toString method for booleans, numbers, arrays, and objects

Boolean.prototype.toString = function () {
  return this.valueOf() ? "true" : "false";
};

Number.prototype.toString = function () {
  return String(this.valueOf());
};

Array.prototype.toString = function () {
  return `[${this.map(number => String(number)).join(",")}]`;
};
