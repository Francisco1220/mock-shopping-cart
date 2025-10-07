import Card from "./Card.jsx";
import CartModal from "../CartModal/CartModal.jsx";
import {useContext, createContext, useState} from "react";
import {ShopContext} from "./Shop.jsx"
import styles from "./Shop.module.css";

function ShopItems() {
    const {loading, error, itemData} = useContext(ShopContext);
    return (
        <>
        {loading && (
        <p className={styles.loadingText}>Loading...</p>
        )}
        {error && <p className={styles.errorText}>ERROR: {error}</p>}
        {itemData && (
            <Card/>
        )}
        <CartModal/>
        </>

    )

}

export default ShopItems;