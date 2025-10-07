import styles from "./Cart.module.css";
import { useState, useContext, useEffect} from "react";
import {ShopContext} from "../Shop/Shop.jsx";

function Cart () {
    const {shoppingCart, setShoppingCart} = useContext(ShopContext);

    function calcQuantity (array) {
        let total = 0;
        for (let i = 0; i < array.length; i++) {
            let prevItem = array[i].quantity * array[i].itemPrice
            total = total + prevItem;
        }
        return total;
    }

    function handleRemoveItem (item) {
        const newArray = [...shoppingCart];
        for (let i = 0; i < newArray.length; i++) {
            if (newArray[i].ID === item.ID) {
                newArray.splice(i, 1);
            }
        }
        setShoppingCart(newArray);
    }

    function changeCartItemQuantity(item, string) {
        const shoppingCartCopy = [...shoppingCart];
        shoppingCartCopy.forEach((itemCopy) => {
            if (itemCopy.ID === item.ID && string === "increment") {
                itemCopy.quantity += 1;
            } else if (itemCopy.ID === item.ID && string === "decrement" && itemCopy.quantity !== 1) {
                itemCopy.quantity -= 1;
            }
        })
        setShoppingCart(shoppingCartCopy);
    }

    return (
        <>
            <div className={styles.container}>
                <h1>CART</h1>
                <div className={styles.cartContainer}>
                    {shoppingCart.map((item) => (
                        <div className={styles.cartItem} key={item.ID}>
                            <img className={styles.cartImage}src={item.itemImageURL}/>
                            <div className={styles.text}>
                                <p>TheFakeStore</p>
                                <p>{item.itemTitle}</p>
                                <p>${item.itemPrice}</p>
                            </div>
                            <div className={styles.quantityParent}>
                                <div className="quantityContainer">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="incrementIcon" onClick={() => {changeCartItemQuantity(item, "increment")}}
                                    viewBox="0 -960 960 960">
                                        <path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z"/>
                                    </svg>
                                    <div className="quantity">{item.quantity}</div>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" className="decrementIcon" onClick={() => {changeCartItemQuantity(item, "decrement")}}>
                                        <path d="M240-440v-80h480v80H240Z"/>
                                    </svg>
                                </div>
                                <p onClick={() => handleRemoveItem(item)}>Remove</p>
                            </div>
                            <p>Total: {`$${item.itemPrice * item.quantity}`}</p>
                        </div>
                    ))}
                </div>
                {shoppingCart.length === 0 && <p className={styles.emptyCart}>Cart is Empty</p>}
                {shoppingCart.length !== 0 && <p className={styles.cartTotal}>Total: ${calcQuantity(shoppingCart).toFixed(2)}</p>}
            </div>
        </>
    )
}

export default Cart;


