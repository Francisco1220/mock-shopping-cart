import styles from './Homepage.module.css'
import { useEffect } from 'react';
import { Link } from 'react-router-dom';

function HomePage () {

    useEffect(() => {
        document.body.style.overflow = "clip";
        return () => {
            document.body.style.overflow = "";  
        }
    }, [])

    return (
        <div className={styles.container}>
            <p>TheFakeStore</p>
            <Link to="shop">
                <button className={styles.btn}>Shop</button>
            </Link>
        </div>
    )
}

export default HomePage;