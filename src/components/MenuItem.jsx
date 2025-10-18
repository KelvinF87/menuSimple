import React from "react";

export const MenuItem = ({ nombre, imagen, precio, categoria }) => {
  return (
    <div className="menu-item">
      <img src={imagen} alt={nombre} />
      <div className="menu-info">
        <h3>{nombre}</h3>
        <p className="categoria">{categoria}</p>
        <p className="precio">{precio} €</p>
      </div>
    </div>
  );
};
