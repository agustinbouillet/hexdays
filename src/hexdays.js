var hexdays = {
  version: "1.1",
  /**
   * Verifica que el valor sea un número hexadecimal de 1 o 2 dígitos.
   * @param  {string}  value Número hexadecimal (ej. "A", "ff")
   * @return {boolean}
   */
  isHex: function (value) {
    if (typeof value !== 'string') {
      return false;
    }
    return /^[a-fA-F0-9]{1,2}$/.test(value);
  },

  /**
   * Convierte el arreglo de días a números.
   * @param  {Array}      value Arreglo de días
   * @return {Array|null} Arreglo de números o null si no es un arreglo
   */
  toNumbers: function (value) {
    if (!Array.isArray(value)) {
      return null;
    }
    return value.map(Number);
  },

  /**
   * Valida que el arreglo contenga solo enteros entre 0 y 7.
   * @param  {Array}   value Arreglo de días
   * @return {boolean}
   */
  validateInput: function (value) {
    if (!Array.isArray(value) || value.length === 0) {
      return false;
    }

    return value.every(function (e) {
      // Acepta números o cadenas de solo dígitos (ej. "3"), pero no
      // "3abc", "", "0x3" o null
      const isDigits = typeof e === 'string' && /^\d+$/.test(e);
      const n = isDigits ? Number(e) : e;
      return Number.isInteger(n) && n >= 0 && n <= 7;
    });
  },

  /**
   * Codifica un arreglo de días (0 a 7) en un hexadecimal de 2 dígitos.
   * @param  {Array}       days Arreglo de días
   * @return {string|null} Hexadecimal de 2 dígitos, o null si la entrada
   *                       no es válida
   */
  encode: function (days) {
    if (!this.validateInput(days)) {
      return null;
    }

    const numbers = this.toNumbers(days);
    var bin = [];

    for (var i of Array(8).keys()) {
      bin.push(numbers.includes(i) ? 1 : 0);
    }
    bin.reverse();

    var number = bin.join("");
    var hexa = parseInt(number, 2).toString(16).toUpperCase();

    return hexa.padStart(2, "0");
  },

  /**
   * Decodifica un hexadecimal de 1 o 2 dígitos en un arreglo de días.
   * @param  {string}     hex Número hexadecimal
   * @return {Array|null} Arreglo de días (0 a 7), o null si la entrada
   *                      no es válida
   */
  decode: function (hex) {
    if (typeof hex === 'string') {
      hex = hex.trim();
    }
    if (!this.isHex(hex)) {
      return null;
    }

    const binary = parseInt(hex, 16).toString(2).padStart(8, "0");
    const bin_to_list = binary.split("");
    bin_to_list.reverse();

    var days = [];
    for (var i = 0; i < bin_to_list.length; i++) {
      if (bin_to_list[i] === "1") {
        days.push(i);
      }
    }
    return days;
  }
};