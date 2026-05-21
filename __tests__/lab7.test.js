describe('Basic user flow for Website', () => {
  // First, visit the lab 7 website
  beforeAll(async () => {
    await page.goto('https://cse110-sp25.github.io/CSE110-Shop/');
  });

  // Each it() call is a separate test
  // Here, we check to make sure that all 20 <product-item> elements have loaded
  it('Initial Home Page - Check for 20 product items', async () => {
    console.log('Checking for 20 product items...');

    // Query select all of the <product-item> elements and return the length of that array
    const numProducts = await page.$$eval('product-item', (prodItems) => {
      return prodItems.length;
    });

    // Expect there that array from earlier to be of length 20, meaning 20 <product-item> elements where found
    expect(numProducts).toBe(20);
  });

  // Check to make sure that all 20 <product-item> elements have data in them
  it('Make sure <product-item> elements are populated', async () => {
    console.log('Checking to make sure <product-item> elements are populated...');

    // Start as true, if any don't have data, swap to false
    let allArePopulated = true;

    // Query select all of the <product-item> elements
    const prodItemsData = await page.$$eval('product-item', prodItems => {
      return prodItems.map(item => {
        // Grab all of the json data stored inside
        return data = item.data;
      });
    });

    // TODO - STEP 1: loop over every product item instead of just the first
    for (let i = 0; i < prodItemsData.length; i++) {
      console.log(`Checking product item ${i + 1}/${prodItemsData.length}`);
      if (prodItemsData[i].title.length == 0) { allArePopulated = false; }
      if (prodItemsData[i].price.length == 0) { allArePopulated = false; }
      if (prodItemsData[i].image.length == 0) { allArePopulated = false; }
    }

    // Expect allArePopulated to still be true
    expect(allArePopulated).toBe(true);

  }, 10000);

  // Check to make sure that when you click "Add to Cart" on the first <product-item> that
  // the button swaps to "Remove from Cart"
  it('Clicking the "Add to Cart" button should change button text', async () => {
    console.log('Checking the "Add to Cart" button...');

    // TODO - STEP 2: click the first product-item's button and verify the text changes
    const firstItem = await page.$('product-item');
    const shadowRoot = await firstItem.getProperty('shadowRoot');
    const button = await shadowRoot.$('button');
    await button.click();
    const innerText = await button.getProperty('innerText');
    const text = await innerText.jsonValue();
    expect(text).toBe('Remove from Cart');

  }, 2500);

  // Check to make sure that after clicking "Add to Cart" on every <product-item> that the Cart
  // number in the top right has been correctly updated
  it('Checking number of items in cart on screen', async () => {
    console.log('Checking number of items in cart on screen...');

    // TODO - STEP 3: click Add to Cart on the remaining product items (index 0 was done in STEP 2)
    // then verify #cart-count shows 20
    const prodItems = await page.$$('product-item');
    for (let i = 1; i < prodItems.length; i++) {
      await prodItems[i].evaluate(item => item.shadowRoot.querySelector('button').click());
    }
    const cartCount = await page.$eval('#cart-count', el => el.innerHTML);
    expect(cartCount).toBe('20');

  }, 10000);

  // Check to make sure that after you reload the page it remembers all of the items in your cart
  it('Checking number of items in cart on screen after reload', async () => {
    console.log('Checking number of items in cart on screen after reload...');

    // TODO - STEP 4: reload the page, verify every button says "Remove from Cart" and cart count is 20
    await page.reload();
    await page.waitForSelector('product-item');
    const prodItems = await page.$$('product-item');
    let allRemoveFromCart = true;
    for (let i = 0; i < prodItems.length; i++) {
      const text = await prodItems[i].evaluate(item => item.shadowRoot.querySelector('button').innerText);
      if (text !== 'Remove from Cart') { allRemoveFromCart = false; }
    }
    expect(allRemoveFromCart).toBe(true);
    const cartCount = await page.$eval('#cart-count', el => el.innerHTML);
    expect(cartCount).toBe('20');

  }, 10000);

  // Check to make sure that the cart in localStorage is what you expect
  it('Checking the localStorage to make sure cart is correct', async () => {

    // TODO - STEP 5: verify localStorage 'cart' equals the full list of 20 IDs
    const cart = await page.evaluate(() => localStorage.getItem('cart'));
    expect(cart).toBe('[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]');

  });

  // Checking to make sure that if you remove all of the items from the cart that the cart
  // number in the top right of the screen is 0
  it('Checking number of items in cart on screen after removing from cart', async () => {
    console.log('Checking number of items in cart on screen...');

    // TODO - STEP 6: click "Remove from Cart" on every product item, verify #cart-count is 0
    const prodItems = await page.$$('product-item');
    for (let i = 0; i < prodItems.length; i++) {
      await prodItems[i].evaluate(item => item.shadowRoot.querySelector('button').click());
    }
    const cartCount = await page.$eval('#cart-count', el => el.innerHTML);
    expect(cartCount).toBe('0');

  }, 10000);

  // Checking to make sure that it remembers us removing everything from the cart
  // after we refresh the page
  it('Checking number of items in cart on screen after reload', async () => {
    console.log('Checking number of items in cart on screen after reload...');

    // TODO - STEP 7: reload the page, verify every button says "Add to Cart" and cart count is 0
    await page.reload();
    await page.waitForSelector('product-item');
    const prodItems = await page.$$('product-item');
    let allAddToCart = true;
    for (let i = 0; i < prodItems.length; i++) {
      const text = await prodItems[i].evaluate(item => item.shadowRoot.querySelector('button').innerText);
      if (text !== 'Add to Cart') { allAddToCart = false; }
    }
    expect(allAddToCart).toBe(true);
    const cartCount = await page.$eval('#cart-count', el => el.innerHTML);
    expect(cartCount).toBe('0');

  }, 10000);

  // Checking to make sure that localStorage for the cart is as we'd expect for the
  // cart being empty
  it('Checking the localStorage to make sure cart is correct', async () => {
    console.log('Checking the localStorage...');

    // TODO - STEP 8: verify localStorage 'cart' is '[]'
    const cart = await page.evaluate(() => localStorage.getItem('cart'));
    expect(cart).toBe('[]');

  });
});
