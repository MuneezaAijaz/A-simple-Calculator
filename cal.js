
    var selectedOp = '+';
    var sym = { '+':'+', '-':'−', '*':'×', '/':'÷', '%':'%' };

    function selectOp(el, op) {
      selectedOp = op;
      var pills = document.querySelectorAll('.op-pill');
      for (var i = 0; i < pills.length; i++) pills[i].classList.remove('active');
      el.classList.add('active');
    }

    function calculate() {
      var a = parseFloat(document.getElementById('num1').value);
      var b = parseFloat(document.getElementById('num2').value);
      var out = document.getElementById('output');
      var expr = document.getElementById('expr');
      var box = document.getElementById('result');
      var result;

      box.classList.remove('show');
      void box.offsetWidth;
      box.classList.add('show');

      if (isNaN(a) || isNaN(b)) { err('Please enter valid numbers 🌸'); return; }

      if (selectedOp === '+') result = a + b;
      if (selectedOp === '-') result = a - b;
      if (selectedOp === '*') result = a * b;
      if (selectedOp === '/') { if (b === 0) { err('Cannot divide by zero 🙈'); return; } result = a / b; }
      if (selectedOp === '%') { if (b === 0) { err('Cannot mod by zero 🙈'); return; } result = a % b; }

      out.className = 'result-value';
      out.textContent = result;
      expr.textContent = a + ' ' + sym[selectedOp] + ' ' + b + ' = ' + result;

      function err(msg) {
        out.className = 'result-value error';
        out.textContent = msg;
        expr.textContent = '';
      }
    }
 