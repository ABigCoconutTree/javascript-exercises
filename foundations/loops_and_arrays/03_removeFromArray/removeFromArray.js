const removeFromArray = function(array, ...removeables) {
  return array.filter((item) => !removeables.includes(item));
};
// Do not edit below this line
module.exports = removeFromArray;
