const list = document.querySelector('ul') // onde os lanches aparecem

const showAllButton = document.querySelector('.show-all')
const mapButton = document.querySelector('.map')
const sumButton = document.querySelector('.sum')
const filterButton = document.querySelector('.filter')

// FUNÇÃO PRA MOSTRAR OS LANCHES NA TELA
function showProducts(productsArray) {
  let myLi = ''

  productsArray.forEach(product => {
    myLi += `
      <li>
       <img src="${product.src}" alt="${product.name}" />
        <p>${product.name}</p>
        <p class="item-price">R$ ${product.price.toFixed(2)}</p>
      </li>
    `
  })

  list.innerHTML = myLi
}

// 1️⃣ MOSTRAR TODOS (forEach)
showAllButton.addEventListener('click', () => {
  showProducts(menuOptions)
})

// 2️⃣ MAPEAR – DESCONTO 10%
mapButton.addEventListener('click', () => {
  const discountProducts = menuOptions.map(product => ({
    ...product,
    price: product.price * 0.9
  }))

  showProducts(discountProducts)
})

// 3️⃣ SOMAR TUDO – REDUCE
sumButton.addEventListener('click', () => {
  const totalValue = menuOptions.reduce((acc, product) => {
    return acc + product.price
  }, 0)

  list.innerHTML = `
    <li class="total">
      <p>Valor total dos lanches</p>
     <p class="item-price">R$ ${totalValue.toFixed(2)}</p>
    </li>
  `
})

// 4️⃣ FILTRAR – VEGANOS
filterButton.addEventListener('click', () => {
  const veganProducts = menuOptions.filter(product => product.vegan)

  showProducts(veganProducts)
})
