//Função de aparecer as coisas na imagem do cartao
const input = document.getElementById("name");
const namecard = document.getElementById("NameCard");

input.addEventListener("input", () => {
  const formattedName = input.value.toUpperCase();
  namecard.textContent = formattedName || "JANE APPLESEED";
});

const input3 = document.getElementById("month");
const monthcard = document.getElementById("monthYear");

input3.addEventListener("input", () => {
  monthcard.textContent = input3.value || "00";
});

const input4 = document.getElementById("year");
const year1 = document.getElementById("year1");

input4.addEventListener("input", () => {
  year1.textContent = input4.value || "00";
});

const input5 = document.getElementById("cvc");
const codcard = document.getElementById("codCard");

input5.addEventListener("input", () => {
  codcard.textContent = input5.value || "000";
});
//Função de aparecer as coisas na imagem do cartao

// formatação: espaço a cada 4 dígitos
const input2 = document.getElementById("number");
const numbercard = document.getElementById("numberCard");

document.addEventListener("DOMContentLoaded", () => {
  const input2 = document.getElementById("number");
  const numbercard = document.getElementById("numberCard");

  function formatCardNumber(s) {
    return s.replace(/\D/g, "").replace(/\d{4}(?=.)/g, "$& ");
  }

  input2.addEventListener("input", (e) => {
    const formatted = formatCardNumber(e.target.value);
    e.target.value = formatted;
    numbercard.textContent = formatted || "0000 0000 0000 0000";
  });
});
//formatação: espaço a cada 4 dígitos

document.getElementById("form-card1").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const number = document.getElementById("number").value.trim();
  const datemonth = document.getElementById("month").value.trim();
  const dateyear = document.getElementById("year").value.trim();
  const cvc = document.getElementById("cvc").value.trim();

  if (
    name === "" ||
    number === "" ||
    datemonth === "" ||
    dateyear === "" ||
    cvc === ""
  ) {
    alert("Preencha todos os dados!!");
    return;
  }

  document.getElementById("modal").style.visibility = "visible";
});

const btncontinue = document.getElementById("btn-continue");
const form = document.getElementById("form-card1");

btncontinue.addEventListener("click", () => {
  form.reset();
  document.getElementById("modal").style.visibility = "hidden";

  document.getElementById("numberCard").textContent = "0000 0000 0000 0000";
  document.getElementById("NameCard").textContent = "JANE APPLESEED";
  document.getElementById("monthYear").textContent = "00";
  document.getElementById("year1").textContent = "00";
  document.getElementById("codCard").textContent = "000";
});
