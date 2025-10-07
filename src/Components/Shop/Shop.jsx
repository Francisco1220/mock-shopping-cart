import { useState, useEffect, createContext} from "react";
import styles from "./Shop.module.css";
import Card from "./Card.jsx";
import AddToCartModal from "../AddToCart/AddToCartModal.jsx"
import { Link, Outlet } from "react-router-dom"

export const ShopContext = createContext();

const useProductInfo = () => {

    const [itemData, setItemData] = useState(null);
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchData () {
            try {
                const response = await fetch("https://fakestoreapi.com/products");
                const data = await response.json();
                const refinedList = [];
                data.map((item) => {
                    refinedList.push({
                        itemTitle: item.title,
                        itemPrice: item.price,
                        itemImageURL: item.image,
                        ID: crypto.randomUUID(),
                    })
                })
                setItemData(refinedList);
            }
            catch (error) {
                setError(error.message);
            }
            finally {
                setLoading(false);
            }
        }
        fetchData();
    }, [])

    return {itemData, loading, error}
}

function Shop () {

    const {itemData, loading, error} = useProductInfo();

    const [selectedItem, setSelectedItem] = useState(null);
    const [modal, setModal] = useState(false);
    const [shoppingCart, setShoppingCart] = useState([]);

    function toggleModal() {
        setModal(!modal);
    }

    function checkTotalInCart () {
        let total = 0;
        for (let i = 0; i < shoppingCart.length; i++) {
            total = shoppingCart[i].quantity + total;
        }
        return total;
    }

    return (
        <div className={loading ? styles.noBackgroundColor : styles.container}>
            <div className={styles.header}>
                <p>TheFakeStore</p>
                <Link to="cart">
                <div className={styles.shopCartIcon}>
                    {shoppingCart.length !== 0 && <p>{checkTotalInCart()}</p>}
                </div>
                </Link>
            </div>
            <div className={styles.mainContent}>
                <ShopContext.Provider value={{
                    itemData,
                    loading,
                    error,
                    toggleModal,
                    modal,
                    selectedItem,
                    setSelectedItem,
                    shoppingCart,
                    setShoppingCart,
                    checkTotalInCart,
                }}>
                    <Outlet/>
                </ShopContext.Provider>
            </div>
        </div>
    )
}

export default Shop;