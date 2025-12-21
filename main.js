// MASSIVE OF CARDS
let cards = [
	{
		name: 'Nike Dunk SB',
		cost: 10000,
		desc: '',
		img: '/img/Nikeshoes.png',
		brand: 'nike',
		category: 'shoes',
	},
	{
		name: 'Adidas Evo',
		cost: 4000,
		desc: '',
		img: '/img/AdidasShoes.png',
		brand: 'adidas',
		category: 'shoes',
	},
	{
		name: 'Puma Inhale',
		cost: 12000,
		desc: '',
		img: '/img/PumaShoes.png',
		brand: 'puma',
		category: 'shoes',
	},
	{
		name: 'Nike pants',
		cost: 11000,
		desc: '',
		img: '/img/NikePants.png',
		brand: 'nike',
		category: 'pants',
	},
	{
		name: 'Adidas Yeezy',
		cost: 23000,
		desc: '',
		img: '/img/AdidasShoes2.png',
		brand: 'adidas',
		category: 'shoes',
	},
	{
		name: 'Puma Hoodie',
		cost: 9000,
		desc: '',
		img: '/img/PumaHudi.png',
		brand: 'puma',
		category: 'hudi',
	},
	{
		name: 'Bape Hoodie',
		cost: 5000,
		desc: '',
		img: '/img/BapeHudi.png',
		brand: 'bape',
		category: 'hudi',
	},
	{
		name: 'Nike T-Shirt',
		cost: 6000,
		desc: '',
		img: '/img/NikeTshirt.png',
		brand: 'nike',
		category: 'tshirts',
	},
	{
		name: 'Puma Dunk SB',
		cost: 10000,
		desc: '',
		img: '/img/PumaShoes2.png',
		brand: 'puma',
		category: 'shoes',
	},
]

// CREATE CARD ELEMENT
const arrCards = document.querySelector('.cards')
function addCardElements(card) {
	let cardDiv = document.createElement('div')
	cardDiv.classList.add('card')

	let cardDivImg = document.createElement('div')
	cardDivImg.classList.add('card-image')

	let cardDivText = document.createElement('div')
	cardDivText.classList.add('card-text')

	let img = document.createElement('img')
	img.classList.add('card-img')
	img.src = card.img

	let cost = document.createElement('h2')
	cost.classList.add('card-cost')
	cost.textContent = card.cost + 'р'

	let name = document.createElement('h3')
	name.classList.add('card-name')
	name.textContent = card.name

	let desc = document.createElement('p')
	desc.classList.add('card-desc')
	desc.textContent = card.desc

	let cardBtn = document.createElement('button')
	let cardBtnText = document.createElement('span')
	let cardBtnPlus = document.createElement('span')
	cardBtnPlus.classList.add('plus')
	cardBtnText.classList.add('card-btn-text')
	cardBtn.classList.add('card-btn')
	cardBtnText.textContent = 'Добавить'
	cardBtnPlus.textContent = '+'
	cardBtn.addEventListener('click', function () {
		sum += card.cost
		addBuscetElement(card)
		let fafafa = document.querySelectorAll('.sidebar-card')
		bascet.textContent = fafafa.length
	})
	cardBtn.append(cardBtnText)
	cardBtn.append(cardBtnPlus)

	cardDivText.append(cost)
	cardDivText.append(name)
	cardDivText.append(desc)
	cardDivText.append(cardBtn)

	cardDivImg.append(img)

	cardDiv.append(cardDivImg)
	cardDiv.append(cardDivText)

	arrCards.append(cardDiv)
}

function addCard(arr) {
	arr = [...cards]
	for (let card of arr) {
		addCardElements(card)
	}
}
addCard(cards)
//  FILTER CARDS
let btnFilter = document.querySelector('.sidebar-button')
let checkboxes__brand = document.querySelectorAll('.radio-input-right')
let checkboxes__category = document.querySelectorAll('.radio-input-left')
let range = document.querySelector('.sidebar-range-count')
let arr = [...cards]
btnFilter.addEventListener('click', function () {
	let cardMas = []
	let count__brand = 0
	let count__cat = 0
	let count__card = 0
	let count__input = +range.value

	for (let i of checkboxes__brand) {
		if (i.checked) {
			count__brand += 1
		}
	}
	for (let i of checkboxes__category) {
		if (i.checked) {
			count__cat += 1
		}
	}
	if (count__brand > 0 && count__cat == 0) {
		arrCards.innerHTML = ''
		for (let i of checkboxes__brand) {
			if (i.checked) {
				for (let card of cards) {
					if (i.id == card.brand) {
						count__card += 1
						cardMas.push(card)
					}
				}
			}
		}
	}
	if (count__card == 0 && count__brand > 0) {
		arrCards.innerHTML = ''
		let noItems = document.createElement('h1')
		noItems.textContent = 'Нет в наличии'
		noItems.classList.add('no-items')
		arrCards.append(noItems)
	}
	if (count__cat > 0 && count__brand == 0) {
		arrCards.innerHTML = ''
		for (let i of checkboxes__category) {
			if (i.checked) {
				for (let card of cards) {
					if (i.id == card.category) {
						count__card += 1
						cardMas.push(card)
					}
				}
			}
		}
	}
	if (count__card == 0 && count__cat > 0) {
		arrCards.innerHTML = ''
		let noItems = document.createElement('h1')
		noItems.textContent = 'Нет в наличии'
		noItems.classList.add('no-items')
		arrCards.append(noItems)
	}

	if (count__brand > 0 && count__cat > 0) {
		arrCards.innerHTML = ''
		for (let i of checkboxes__brand) {
			if (i.checked) {
				for (let card of cards) {
					if (i.id == card.brand) {
						count__card += 1
						cardMas.push(card)
					}
				}
			}
		}
		for (let i of checkboxes__category) {
			if (i.checked) {
				for (let card of cardMas) {
					if (i.id != card.category) {
						count__card -= 1
						cardMas = cardMas.filter(function (n) {
							return i.id == n.category
						})
					}
				}
			}
		}
	}
	if (count__card == 0 && count__brand > 0 && count__cat > 0) {
		arrCards.innerHTML = ''
		let noItems = document.createElement('h1')
		noItems.textContent = 'Нет в наличии'
		noItems.classList.add('no-items')
		arrCards.append(noItems)
	}

	if (count__brand == 0 && count__cat == 0) {
		arrCards.innerHTML = ''
		addCard(cards)
	}
	if (count__input != 0 && cardMas.length > 0) {
		for (let card of cardMas) {
			if (count__input < card.cost) {
				count__card -= 1
				cardMas = cardMas.filter(function (n) {
					return count__input >= n.cost
				})
			}
		}
	}
	if (
		count__input != 0 &&
		cardMas.length == 0 &&
		count__brand == 0 &&
		count__cat == 0
	) {
		console.log('kook')
		for (let card of arr) {
			if (count__input < card.cost) {
				count__card -= 1
				arr = arr.filter(function (n) {
					return count__input >= n.cost
				})
			}
		}
	}

	if (cardMas.length != 0) {
		for (let card of cardMas) {
			addCardElements(card)
		}
	}
	if (cardMas.length == 0) {
		arrCards.innerHTML = ''
		for (let card of arr) {
			addCardElements(card)
		}
	}
	if (
		count__input != 0 &&
		cardMas.length == 0 &&
		count__brand != 0 &&
		count__cat != 0
	) {
		console.log('koook')
		arrCards.innerHTML = ''
		let noItems = document.createElement('h1')
		noItems.textContent = 'Нет в наличии'
		noItems.classList.add('no-items')
		arrCards.append(noItems)
	}
	console.log(cardMas.length)
	console.log(count__brand)
	console.log(arr.length)
})
let sideDelBtn = document.querySelector('.sidebar-delButton')
sideDelBtn.addEventListener('click', function () {
	arrCards.innerHTML = ''
	addCard(cards)
	let checkboxes = document.querySelectorAll('.radio-input')
	for (let i of checkboxes) {
		i.checked = false
	}
	range.value = ''
})
// BASCET
let sum = 0
let buscetBtn = document.querySelector('.button')
let buscetCloseBtn = document.querySelector('.modal-close-btn')
let buscetModal = document.querySelector('.modal')
let buscetSum = document.querySelector('.modal-sum')

buscetBtn.addEventListener('click', function () {
	buscetModal.classList.add('open')
	buscetSum.textContent = `Итого : ${sum}`
	console.log(sum)
})
buscetCloseBtn.addEventListener('click', function () {
	buscetModal.classList.remove('open')
})

const bascet = document.querySelector('.numberItemsBascet')
let bascetArr = []
const arrBascet = document.querySelector('.modal-cards')
function addBuscetElement(card) {
	let cardDiv = document.createElement('div')
	cardDiv.classList.add('sidebar-card')

	let cardDivImg = document.createElement('div')
	cardDivImg.classList.add('sidebar-card-image')

	let cardDivText = document.createElement('div')
	cardDivText.classList.add('sidebar-card-text')

	let img = document.createElement('img')
	img.classList.add('sidebar-card-img')
	img.src = card.img

	let cost = document.createElement('h2')
	cost.classList.add('sidebar-card-cost')
	cost.textContent = card.cost + 'р'

	let name = document.createElement('h3')
	name.classList.add('sidebar-card-name')
	name.textContent = card.name

	let desc = document.createElement('p')
	desc.classList.add('sidebar-card-desc')
	desc.textContent = card.desc

	let cardBtn = document.createElement('button')
	let cardBtnText = document.createElement('span')
	let cardBtnPlus = document.createElement('span')
	cardBtnPlus.classList.add('minus')
	cardBtnText.classList.add('sidebar-card-btn-text')
	cardBtn.classList.add('sidebar-card-btn')
	cardBtnText.textContent = 'Убрать'
	cardBtnPlus.textContent = '-'

	cardBtn.append(cardBtnText)
	cardBtn.append(cardBtnPlus)

	cardDivText.append(cost)
	cardDivText.append(name)
	cardDivText.append(desc)
	cardDivText.append(cardBtn)

	cardDivImg.append(img)

	cardDiv.append(cardDivImg)
	cardDiv.append(cardDivText)

	arrBascet.append(cardDiv)

	cardBtn.addEventListener('click', function () {
		cardDiv.remove()
		let fafafa = document.querySelectorAll('.sidebar-card')
		bascet.textContent = fafafa.length
		sum -= card.cost
		buscetSum.textContent = `Итого : ${sum}`
		console.log(sum)
	})
}
let btnConfirm = document.querySelector('.modal-confirm')
btnConfirm.addEventListener('click', function () {
	if (bascetArr.length != 0) {
		alert('Корзина пуста!')
	} else {
		buscetModal.classList.remove('open')
		bascet.textContent = 0
		alert('Спасибо за покупку!')
	}
})
