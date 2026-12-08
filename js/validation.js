// Form rules used by the login, checkout and contact pages.
// Works in the browser (window.Validation) and in Node (for tests/validation.test.js).
(function (root) {
  const Validation = {
    isEmail(value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value).trim());
    },
    isPassword(value) {
      return String(value).length >= 6;
    },
    isZip(value) {
      return /^\d{5,6}$/.test(String(value).trim());
    },
    isCardNumber(value) {
      return /^\d{16}$/.test(String(value).replace(/\s+/g, ''));
    },
    isRequired(value) {
      return String(value || '').trim().length > 0;
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = Validation;
  else root.Validation = Validation;
})(this);
