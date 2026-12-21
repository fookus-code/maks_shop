const cartWrapper = document.querySelector('#cart-items');
const totalPriceEl = document.querySelector('#total-price');

window.addEventListener('click', function (event) {
  let counter;

  if (event.target.dataset.action === 'plus' || event.target.dataset.action === 'minus') {
    const counterWrapper = event.target.closest('.counter-wrapper');
    counter = counterWrapper.querySelector('[data-counter]');
  }

  if (event.target.dataset.action === 'plus') {
    counter.innerText = ++counter.innerText;
  }

  if (event.target.dataset.action === 'minus') {
    if (parseInt(counter.innerText) > 1) {
      counter.innerText = --counter.innerText;
    } else if (event.target.closest('.cart-items') && parseInt(counter.innerText) === 1) {
      event.target.closest('.cart-item').remove();
      toggleCartStatus();
    }
  }

  if (event.target.hasAttribute('data-action') && event.target.closest('.cart-items')) {
    calcCartPrice();
  }

  // Наповнення кошика товарів (Завдання 2)
  if (event.target.hasAttribute('data-cart')) {
    const card = event.target.closest('.card');

    const productInfo = {
      id: card.dataset.id,
      imgSrc: card.querySelector('.card-img')?.innerText.trim() || '',
      title: card.querySelector('.item-title').innerText,
      price: card.querySelector('.price__currency').innerText,
      counter: card.querySelector('[data-counter]').innerText,
    };

    console.log(productInfo);

    const itemInCart = cartWrapper.querySelector(`[data-id="${productInfo.id}"]`);

    if (itemInCart) {
      const counterElement = itemInCart.querySelector('[data-counter]');
      counterElement.innerText = parseInt(counterElement.innerText) + parseInt(productInfo.counter);
    } else {
      const cartItemHTML = `
        <div class="cart-item" data-id="${productInfo.id}">
          <div class="cart-item-title">${productInfo.imgSrc} ${productInfo.title}</div>
          <div class="cart-item-row">
            <div class="items counter-wrapper">
              <div class="items_control" data-action="minus">-</div>
              <div class="items_current" data-counter>${productInfo.counter}</div>
              <div class="items_control" data-action="plus">+</div>
            </div>
            <div class="price"><span class="price__currency">${productInfo.price}</span> грн</div>
          </div>
        </div>
      `;
      cartWrapper.insertAdjacentHTML('beforeend', cartItemHTML);
    }

    // Скидаємо лічильник на картці товару назад на 1
    card.querySelector('[data-counter]').innerText = '1';

    toggleCartStatus();
    calcCartPrice();
  }
});

function toggleCartStatus() {
  const cartEmpty = document.querySelector('[data-cart-empty]');
  if (cartWrapper.querySelectorAll('.cart-item').length > 0) {
    if (cartEmpty) cartEmpty.style.display = 'none';
  } else {
    if (cartEmpty) cartEmpty.style.display = 'block';
  }
}

function calcCartPrice() {
  const cartItems = cartWrapper.querySelectorAll('.cart-item');
  let totalPrice = 0;

  cartItems.forEach(function (item) {
    const amount = parseInt(item.querySelector('[data-counter]').innerText);
    const price = parseInt(item.querySelector('.price__currency').innerText);
    totalPrice += amount * price;
  });

  totalPriceEl.innerText = totalPrice;
}
