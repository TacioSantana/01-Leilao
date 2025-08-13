const formSelect = document.querySelector(".form-select")
const calcButton = document.querySelector(".calc-button")

function calcVal() {
  // cria variaveis e busca os valores de acordo com as classes
  const inputTotal = document.querySelector(".input-total").value
  const formInputValue = document.querySelector(".formInput-value")
  const formAuctioneerValue = document.querySelector(".formAuctioneer-value")
  const formDocumentValue = document.querySelector(".formDocument-value")
  const formDebtsValue = document.querySelector(".formDebts-value")
  let total = 0
  const formPartner1 = document.querySelector(".formPartner-1")
  const formPartner2 = document.querySelector(".formPartner-2")
  const formPartner3 = document.querySelector(".formPartner-3")
  const formPartnerTotal = document.querySelector(".formPartner-total")

  // coloca o valor de cada custo em seu lugar
  formInputValue.innerHTML = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(inputTotal * 0.05)

  formAuctioneerValue.innerHTML = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(inputTotal * 0.05)

  formDocumentValue.innerHTML = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(inputTotal * 0.05)

  formDebtsValue.innerHTML = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(inputTotal * 0.10)

  //soma dos custos
  total = (inputTotal * 0.05) + (inputTotal * 0.05) + (inputTotal * 0.05) + (inputTotal * 0.1)

  //custo total para apenas uma pessoa
  if (formSelect.value == "one") {
    formPartner1.innerHTML = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL"
    }).format(total)
  }

  //divide o valor do custo total por 2
  if (formSelect.value == "two") {

    formPartner1.innerHTML = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL"
    }).format(total / 2)

    formPartner2.innerHTML = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL"
    }).format(total / 2)
  }

  //divide o valor do custo total por 3
  if (formSelect.value == "three") {

    formPartner1.innerHTML = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL"
    }).format(total / 3)

    formPartner2.innerHTML = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL"
    }).format(total / 3)

    formPartner3.innerHTML = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL"
    }).format(total / 3)
  }
  //soma do total gasto
  formPartnerTotal.innerHTML = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(total)
}

//aguarda o evento do botão calcular ser clicado
calcButton.addEventListener("click", calcVal)

