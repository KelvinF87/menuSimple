import { useState, useEffect } from "react";
import "./App.css";
import { MenuList } from "./components/MenuList";

function App() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Error al cargar los datos");
        }
        return response.json();
      })
      .then((json) => {
        const mealsConPrecio = json.meals.map((item) => ({
          ...item,
          price: (Math.random() * 20 + 5).toFixed(2), 
          category: "Seafood",
        }));
        setMeals(mealsConPrecio);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="app-container">
      <h1>🍽️ Menú de Platos</h1>
      {loading && <span class="loader"></span>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && <MenuList meals={meals} />}
    </div>
  );
}

export default App;
