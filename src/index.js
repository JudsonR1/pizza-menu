import React from 'react';
import ReactDOM from "react-dom/client";
import "./index.css";

// const pizzaData=[]
const pizzaData = [
    {
        name: "Focaccia",
        ingredients: "Bread with italian olive oil and rosemary",
        price: 90000,
        photoName: "pizzas/focaccia.jpg",
        soldOut: false,
    },
    {
        name: "Pizza Margherita",
        ingredients: "Tomato and mozarella",
        price: 100000,
        photoName: "pizzas/margherita.jpg",
        soldOut: false,
    },
    {
        name: "Pizza Spinaci",
        ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
        price: 120000,
        photoName: "pizzas/spinaci.jpg",
        soldOut: false,
    },
    {
        name: "Pizza Funghi",
        ingredients: "Tomato, mozarella, mushrooms, and onion",
        price: 120000,
        photoName: "pizzas/funghi.jpg",
        soldOut: false,
    },
    {
        name: "Pizza Salamino",
        ingredients: "Tomato, mozarella, and pepperoni",
        price: 150000,
        photoName: "pizzas/salamino.jpg",
        soldOut: true,
    },
    {
        name: "Pizza Prosciutto",
        ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
        price: 180000,
        photoName: "pizzas/prosciutto.jpg",
        soldOut: true,
    },
];



function App() {
    return (
        <div className="container">
            <Header />
            <Menu />
            <Footer />
        </div>
    )
}


function Header() {
    // const style = { color: "red", fontSize: "48x", textTransform: "uppercase" };
    const style = {};

    return (
        <header className='header'>
            <h1 style={style}>Pizza Hut </h1>
        </header>
    )
}


function Menu() {
    const pizzas = pizzaData;
    const numPizzas = pizzas.length;

    return (
        <main className='menu'>
            <h2>Our Menu</h2>



            {numPizzas > 0 ? (
                <>
                    <p>
                        Authentic Italian cuisine. 6 creative dishes to choose from. All from our stone oven, all organic, all delicious.
                    </p>
                    <ul className='pizzas'>
                        {pizzaData.map((pizza) => <Pizza pizzaObj={pizza} key={pizza.name} />)}
                    </ul>
                </>
            ) : <p> Were still working on our menu. Please come back later </p>
            }

            {/* <Pizza name='Pizza Spinacci' ingredients='Tomato, mozarella, spinach, and ricotta cheese'
                photoName="pizzas/spinaci.jpg" price={80000} />
            <Pizza name='Pizza Funghi' ingredients='Tomato, mushrooms'
                photoName="pizzas/funghi.jpg" price={75000} /> */}
        </main >
    )
}

function Pizza({ pizzaObj }) {
    console.log(pizzaObj);
    // if (pizzaObj.soldOut) return null;


    return (
        <li className={`pizza ${pizzaObj.soldOut ? 'sold-out' : ""}`}>

            <img src={pizzaObj.photoName} alt={pizzaObj.name} />
            <div>
                <h3>{pizzaObj.name} </h3>
                <p>{pizzaObj.ingredients} </p>
                <span>{
                    pizzaObj.soldOut ? "SOLD OUT " :
                        pizzaObj.price.toLocaleString("id-ID")}</span>
            </div>
        </li>
    )

}
function Footer() {
    const hour = new Date().getHours();
    const openHour = 12;
    const closedHour = 22;
    const isOpen = hour >= openHour && hour <= closedHour;

    // if (hour >= openHour && hour <= closeHour) {
    //     alert("We're currently open!");
    // } else {
    //     alert("Sorry we're closed!");
    // }
    return (
        <footer className='footer'>
            {isOpen ? (
                <Order openHour={openHour} closedHour={closedHour} />
            ) : (<p>We are currently closed. We're happy to welcome you between {openHour}:00 and {closedHour}:00</p>)

            }

        </footer >
    );
}

function Order({ openHour, closedHour }) {
    return (
        <div className='order'>
            <p>
                We're open from {openHour}:00 until {closedHour}:00. Come visit us or order Online.
            </p>
            <button className='btn'>Order</button>
        </div>
    )
}


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);