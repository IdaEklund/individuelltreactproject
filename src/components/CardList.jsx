import { Card } from "./Card";

export const CardList = ({
  cardArray,
  columnNumber,
  onMoveRight,
  onMoveLeft,
  onHandleCardClick,
}) => {


    //Korten mappas ut i en kortlista.
  return (
    <div className="card-list">
      {cardArray.map((card) => (
        <Card
          className="card"
          key={card.id}
          columnNumber={columnNumber}
          card={card}
          onMoveLeft={onMoveLeft}
          onMoveRight={onMoveRight}
          onHandleCardClick={onHandleCardClick}
        ></Card>
      ))}
    </div>
  );
};
