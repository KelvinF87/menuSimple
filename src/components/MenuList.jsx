import React from "react";
import { MenuItem } from "./MenuItem";

export const MenuList = ({ meals }) => {
  return (
    <div className="menu-list">
      {meals.map((meal) => (
        <MenuItem
          key={meal.idMeal}
          nombre={meal.strMeal}
          imagen={meal.strMealThumb}
          precio={meal.price}
          categoria={meal.category}
        />
      ))}
    </div>
  );
};
