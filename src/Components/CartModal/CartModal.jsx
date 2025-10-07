import styles from "./CartModal.module.css";
import { useState, useContext, useEffect } from "react";
import {ShopContext} from "../Shop/Shop.jsx"

function CartModal () {

    const {modal, toggleModal, selectedItem, shoppingCart, setShoppingCart, checkTotalInCart} = useContext(ShopContext);

    const [quantity, setQuantity] = useState(1);

    function handleQuantityChange (string) {
        if (string === "increment") {
            setQuantity(prev => prev + 1);
        } else if (string === "decrement" && quantity !== 1) {
            setQuantity(prev => prev - 1);
        }
    }

    function handleAddToCart () {
        // If item already exists in ShoppingCart, then just update the quantity, otherwise, add to ShoppingCart
        
        const newList = [...shoppingCart];
        const itemWithQuantity = {...selectedItem, quantity: quantity}
        // First item in cart. Add to cart
        if (newList.length === 0) {
            setShoppingCart([...shoppingCart, itemWithQuantity]);
        } else {
            for (let i = 0; i < newList.length; i++) {
                // Item already in Cart. Just update quantity
                if (newList[i].ID === selectedItem.ID) {
                    newList[i].quantity += quantity;
                    setShoppingCart(newList);
                } else if (newList.length === i + 1) {
                    // End of list reached. Item not in Cart. Add to cart
                    setShoppingCart([...shoppingCart, itemWithQuantity]);
                }
            }
        }
        setQuantity(1);
    }

    return (
        <>
        { modal &&
            <div className={styles.overlay}>
                <div className={styles.modal}>
                    <div className={styles.modalContent}>
                        <img src={selectedItem.itemImageURL}/>
                        <div className={styles.mainContentContainer}>
                            <div className={styles.closeBtn} onClick={() => {toggleModal(); setQuantity(1)}}></div>
                            <div className={styles.modalText}>
                                <p>TheFakeStore</p>
                                <p>{selectedItem.itemTitle}</p>
                                <p>${selectedItem.itemPrice}</p>
                                <hr />
                            </div>
                            <div className="quantityContainer">
                                <svg xmlns="http://www.w3.org/2000/svg" className="incrementIcon" onClick={() => handleQuantityChange("increment")}
                                viewBox="0 -960 960 960">
                                    <path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z"/>
                                </svg>
                                <div className="quantity">{quantity}</div>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" className="decrementIcon" onClick={() => handleQuantityChange("decrement")}>
                                    <path d="M240-440v-80h480v80H240Z"/>
                                </svg>
                            </div>
                            <button className={styles.addBtn} onClick={() => {handleAddToCart(); toggleModal(); checkTotalInCart()}}>ADD TO CART</button>
                        </div>
                    </div>
                </div>
            </div>
        }
        </>
    )
    
}

export default CartModal;