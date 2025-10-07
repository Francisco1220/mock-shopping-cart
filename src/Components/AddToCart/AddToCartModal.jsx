import styles from "./AddToCart.module.css";
import { useState, useEffect } from "react";

function AddToCartModal ({selectedItem, toggleModal, modal, shoppingCart, setShoppingCart, checkTotalInCart}) {
    const [quantity, setQuantity] = useState(1);

    function handleQuantityChange (string) {
        if (string === "increment") {
            setQuantity(prev => prev + 1);
        } else if (string === "decrement" && quantity !== 1) {
            setQuantity(prev => prev - 1);
        }
    }

    function handleAddToCart () {
        const itemWithQuantity = {...selectedItem, quantity: quantity}
        setShoppingCart([...shoppingCart, itemWithQuantity]);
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
                            <div className={styles.closeBtn} onClick={toggleModal}></div>
                            <div className={styles.modalText}>
                                <p>TheFakeStore</p>
                                <p>{selectedItem.itemTitle}</p>
                                <p>${selectedItem.itemPrice}</p>
                                <hr />
                            </div>
                            <div className={styles.quantityContainer}>
                                <svg xmlns="http://www.w3.org/2000/svg" className={styles.incrementIcon} onClick={() => handleQuantityChange("increment")}
                                viewBox="0 -960 960 960">
                                    <path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z"/>
                                </svg>
                                <div className={styles.quantity}>{quantity}</div>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" className={styles.decrementIcon} onClick={() => handleQuantityChange("decrement")}>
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

export default AddToCartModal;