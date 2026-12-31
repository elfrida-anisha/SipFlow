
import { useState } from 'react';
import './App.css';
import { beverages } from './data/beverages';


type CartItem = {
  name: string;
  quantity: number;
};

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState<CartItem[]>([]);

  const categories = ['All', 'Coffee', 'Tea', 'Juices'];

  const filteredBeverages =
    selectedCategory === 'All'
      ? beverages
      : beverages.filter(
          (beverage) => beverage.category === selectedCategory
        );

  const addToCart = (name: string) => {
  setCart((currentCart) => {
    const existingItem = currentCart.find(
      (item) => item.name === name
    );

    if (existingItem) {
      return currentCart.map((item) =>
        item.name === name
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [...currentCart, { name, quantity: 1 }];
  });
};

  const updateQuantity = (name: string, change: number) => {
  setCart((currentCart) =>
    currentCart
      .map((item) =>
        item.name === name
          ? { ...item, quantity: item.quantity + change }
          : item
      )
      .filter((item) => item.quantity > 0)
  );
};

  const itemCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="app">
      
<header className="header">
  <div className="brand">
    <img
      src="/images/sjeclogo.gif"
      alt="SJEC Logo"
      className="sjec-logo"
    />

    <h1>SipFlow</h1>

    <span className="sjec-tag">SJEC</span>
  </div>

  <div className="header-actions">
    <span className="delivery-tag">
        Complimentary · Staff Delivered
    </span>

    <button
      className="home-button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Go to top">
      ⌂
    </button>
  </div>
      </header>

      <main className="main-content">
        <div className="ordering-layout">
          <section className="menu-section">
            <div className="section-heading">
  <div>
    <p className="small-heading">MADE FRESH FOR YOU</p>
    <h2>Beverage Menu</h2>
    <span className="drink-count">
      {filteredBeverages.length} drinks
    </span>
  </div>

  <div className="categories">
    {categories.map((category) => (
      <button
        key={category}
        className={`category ${
          selectedCategory === category ? 'active' : ''
        }`}
        onClick={() => setSelectedCategory(category)}
      >
        {category}
      </button>
    ))}
  </div>
</div>

            <div className="beverage-grid">
              {filteredBeverages.map((beverage) => (
                <article className="beverage-card" key={beverage.name}>
                  <div className="beverage-image">
<img src={beverage.image} alt={beverage.name}/>

<span className={
beverage.available ? 'availability available' : 'availability unavailable'
}>
{beverage.available ? 'Available' : 'Unavailable'}
</span>
</div>

                  <div className="beverage-details">
                    <p className="beverage-category">{beverage.category}</p>
                    <h3>{beverage.name}</h3>
                    <p className="description">{beverage.description}</p>

                    

                    <button
                      className="add-button"
                      disabled={!beverage.available}
                      onClick={() => addToCart(beverage.name)}
                    >
                      {beverage.available ? '+ Add to Tray' : 'Currently Unavailable'}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <aside className="order-tray">
            <div className="tray-heading">
              <div>
                <p className="small-heading">YOUR SELECTION</p>
                <h2>Order Tray</h2>
              </div>
              <span className="tray-count">{itemCount}</span>
            </div>

            {cart.length === 0 ? (
              <div className="empty-tray">
                <span>🛍️</span>
                <h3>Your tray is empty</h3>
                <p>Choose your favourite beverages to get started.</p>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div
                      className="cart-item"
                      key={item.name}
                    >
                      <div className="cart-item-info">
                        <h3>{item.name}</h3>
                        
                      </div>

                      <div className="quantity-control">
                        <button
                          onClick={() =>
                            updateQuantity(item.name, -1)
                          }
                          aria-label={`Decrease ${item.name} quantity`}
                        >
                          −
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() =>
                            updateQuantity(item.name, 1)
                          }
                          aria-label={`Increase ${item.name} quantity`}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="tray-summary">
                  <p>{itemCount} item(s) selected</p>
                  <button
                    className="clear-button"
                    onClick={() => setCart([])}
                  >
                    Clear tray
                  </button>
                </div>

                <button className="place-order-button" disabled>
                  Place Order
                </button>
                <p className="order-note">
                  Order submission will be connected later.
                </p>
              </>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
}

export default App;
