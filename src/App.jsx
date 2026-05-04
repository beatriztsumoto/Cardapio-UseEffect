import { useState, useEffect } from 'react';
import styles from './Cardapio.module.css';

function Cardapio() {
    // Estado para armazenar os pratos
    const [pratos, setPratos] = useState([]);
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        // Substitua 'Dessert' pela categoria que você escolheu
        fetch('https://www.themealdb.com/api/json/v1/1/filter.php?c=Dessert')
            .then((response) => response.json())
            .then((data) => {
                setPratos(data.meals);
                setCarregando(false);
            });
    }, []);

    if (carregando) {
        return <div className={styles.loading}>Carregando cardápio...</div>;
    }

    return (
        <div className={styles.container}>
            <h1>Cardápio de Sobremesas</h1> {/* Altere o título conforme sua categoria */}
            <div className={styles.grid}>
                {pratos.map((item) => (
                    <div key={item.idMeal} className={styles.card}>
                        <img src={item.strMealThumb} alt={item.strMeal} />
                        <h3>{item.strMeal}</h3>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Cardapio;
