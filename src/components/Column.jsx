import { useContext } from "react";
import { CardContext } from "../contexts/CardContext";
import { CardList } from "./CardList";
import { useNavigate } from "react-router-dom"; //För att kunna
//navigera genom att trycka på ett kort.

export const Column = ({
  title,
  columnNumber,
  onMoveRight,
  onMoveLeft,
  onHandleCardClick,
  onHandleCreateNewTask,
}) => {
  // useContext används för att få tillgång till korten i alla tre kolumner
  // från det globala CardContext. 
  const { column1Cards, column2Cards, column3Cards } = useContext(CardContext);

//Kolumnkort kopplas till rätt kolumn
  let cardArray;
  if (columnNumber === 1) {
    cardArray = column1Cards;
  } else if (columnNumber === 2) {
    cardArray = column2Cards;
  } else if (columnNumber === 3) {
    cardArray = column3Cards;
  }

  const navigate = useNavigate(); ////För att kunna
  //navigera genom att trycka på ett kort.

  return (
    <div className="one-column-page" onClick={() => navigate("/")}>
      <div className="column">
        <div className="column-title">{title}</div>
        <CardList
          cardArray={cardArray}
          columnNumber={columnNumber}
          onMoveLeft={onMoveLeft}
          onMoveRight={onMoveRight}
          onHandleCardClick={onHandleCardClick}
          onHandleCreateNewTask={onHandleCreateNewTask}
        ></CardList>
        {columnNumber === 1 && (
          <button
            className="new-card-button"
            onClick={(e) => {
              e.stopPropagation();
              onHandleCreateNewTask();
            }}
          >
            Skapa ny uppgift
          </button>
        )}
      </div>
    </div>
  );
};
