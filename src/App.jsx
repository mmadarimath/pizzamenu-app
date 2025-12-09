import React from "react";
import "./index.css"; // make sure this path matches your project

function Header() {
  return (
    <header className="brand">
      <h1>Papa John's Pizza Co</h1>
    </header>
  );
}

function Menu() {
  const pizzas = [
    {
      name: "Pizza Focaccia",
      ingredients: "Bread with italian olive oil and rosemary",
      price: 6,
      photoName: "pizzas/focaccia.jpg",
      soldOut: false
    },
    {
      name: "Pizza Margherita",
      ingredients: "Tomato and mozzarella",
      price: 10,
      photoName: "pizzas/margherita.jpg",
      soldOut: false
    },
    {
      name: "Pizza Spinaci",
      ingredients: "Tomato, mozzarella, spinach, and ricotta cheese",
      price: 12,
      photoName: "pizzas/spinaci.jpg",
      soldOut: false
    },
    {
      name: "Pizza Funghi",
      ingredients: "Tomato, mozzarella, mushrooms, and onion",
      price: 12,
      photoName: "pizzas/funghi.jpg",
      soldOut: false
    },
    {
      name: "Pizza Salamino",
      ingredients: "Tomato, mozzarella, and pepperoni",
      price: 15,
      photoName: "pizzas/salamino.jpg",
      soldOut: true
    },
    {
      name: "Pizza Prosciutto",
      ingredients: "Tomato, mozzarella, ham, arugula, and burrata cheese",
      price: 18,
      photoName: "pizzas/prosciutto.jpg",
      soldOut: false
    }
  ];

  return (
    <section>
      <div className="menu-heading">
        <h2>Our Menu</h2>
      </div>

      <div className="pizza-list" role="list">
        {pizzas.map((p) => (
          <Pizza
            key={p.name}
            name={p.name}
            ingredients={p.ingredients}
            price={`$${p.price}`}
            photoName={p.photoName}
            soldOut={p.soldOut}
          />
        ))}
      </div>
    </section>
  );
}

function Closed() {
  const openHours = 12;
  return (
    <div className="closed-message" aria-live="polite">
      <p>{`We're currently closed! Come back tomorrow at ${openHours}:00.`}</p>
      <p>
        <span style={{ fontSize: "15px", verticalAlign: "middle" }}>&copy;</span>{" "}
        Papa John's Pizza - since 1990
      </p>
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>Papa John's Pizza - since 1990</p>
    </footer>
  );
}

function Pizza({ name, ingredients, price, photoName, soldOut }) {
  return (
    <article className={`pizza-item ${soldOut ? "sold-out" : ""}`} role="listitem">
      {photoName && (
        <img
          src={photoName}
          alt={name}
          className="pizza-photo"
          onError={(e) => {
            // fallback for missing images
            e.currentTarget.style.opacity = 0.6;
          }}
        />
      )}

      <div className="pizza-info">
        <h3>{name}</h3>
        <p className="ingredients">{ingredients}</p>
      </div>

      <div className="price" aria-hidden={soldOut}>
        {soldOut ? "Sold out" : price}
      </div>
    </article>
  );
}

function App() {
  // const hour = new Date().getHours();
  // const openHour = 12;
  // const closeHour = 24;

  // const isOpen = hour >= openHour && hour < closeHour;

  return (
    <div className="container">
      <Header />
      {/* {isOpen ? <Menu /> : <Closed />} */}
      <Menu />
      <Footer />
    </div>
  );
}

export default App;
