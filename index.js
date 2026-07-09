import { getStockData } from './fakeStockAPI.js'
let previousPrice = null

function renderStockTicker(stockData) {
  const stockDisplayName = document.getElementById('name')
  const stockDisplaySymbol = document.getElementById('symbol')
  const stockDisplayPrice = document.getElementById('price')
  const stockDisplayPriceIcon = document.getElementById('price-icon')
  const stockDisplayTime = document.getElementById('time')
  let imgElement = document.createElement('img')
  stockDisplayName.textContent = stockData.name
  stockDisplaySymbol.textContent = stockData.sym
  stockDisplayPrice.textContent = stockData.price
  stockDisplayTime.textContent = stockData.time
  stockDisplayPriceIcon.textContent = '';
  stockDisplayPriceIcon.appendChild(imgElement)

  if (stockData.price > previousPrice) {
    imgElement.src = './svg/green.svg'
  } else if (stockData.price < previousPrice) {
    imgElement.src = './svg/red.svg'
  } else {
    imgElement.src = './svg/grey.svg'
  }
  previousPrice = stockData.price
}

renderStockTicker(getStockData())

setInterval(() => {
  renderStockTicker(getStockData())
}, 1500)
