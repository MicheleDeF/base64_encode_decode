/**
 * Encodes a string or a Buffer into Base64.
 * @param {string|Buffer} data - The data to encode.
 * @returns {string} The Base64-encoded string.
 */
function base64Encode(data) {
  if (data === null || data === undefined) {
    throw new TypeError('The data to be encoded cannot be null or undefined');
  }
  return Buffer.from(String(data), 'utf8').toString('base64');
}

/**
 * Decodes a Base64 string into UTF-8.
 * @param {string} data - The Base64 string to be decoded.
 * @returns {string} The decoded string.
 */
function base64Decode(data) {
  if (typeof data !== 'string') {
    throw new TypeError('The data to be decoded must be a string');
  }
  return Buffer.from(data, 'base64').toString('utf8');
}

module.exports = {
  base64Encode,
  base64Decode,
};

