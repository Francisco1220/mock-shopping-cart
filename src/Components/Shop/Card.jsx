import styles from "./Shop.module.css";
import { useState, useContext} from "react";
import {ShopContext} from "./Shop.jsx";

function Card () {
    const {itemData, toggleModal, setSelectedItem, shoppingCart} = useContext(ShopContext);
    
    const [hoverCardID, setHoverCardID] = useState(null);

    function handleHover(e, ID) {
        if (e.type === "mouseenter") {
            setHoverCardID(ID);
        } else if (e.type === "mouseleave") {
            setHoverCardID(ID);
        }
    }

    function handleClick(item) {
        setSelectedItem(item);
    }

    return (
        <>
            {itemData.map((item) => (
                <div className={styles.card} key={item.ID} onMouseEnter={(e) => handleHover(e, item.ID)} onMouseLeave={(e) => handleHover(e, item.ID)}>
                    <div className={styles.imgContainer}>
                        <img src={item.itemImageURL}/>
                        {hoverCardID !== null && hoverCardID === item.ID ? <div className={styles.addItemDiv} onClick={() => {handleClick(item); toggleModal()}}></div>: "" }
                    </div>
                    <div className={styles.cardTextContainer}>
                        <p>The Fake Store</p>
                        <p>{item.itemTitle}</p>
                        <p>${item.itemPrice}</p>
                    </div>
                </div>
            ))}
        </>
    );
}

export default Card;