import { Column } from "../components/Column";
import { useNavigate } from "react-router-dom"; //För att kunna
//navigera genom att trycka på ett kort.

export const AllColumns = ({
  moveRight,
  moveLeft,
  handleCardClick,
  handleCreateNewTask,
}) => {
  const navigate = useNavigate(); ////För att kunna
  //navigera genom att trycka på ett kort.


  //Sidan med alla containrar på en sida. När man klickar på en container så 
  //visas den ensam på en egen sida med en egen URL.
  return (
    <div className="column-container">
      <div className="column-box" onClick={() => navigate("/todo")}>
        <Column
          title="Todo"
          columnNumber={1}
          onMoveRight={moveRight}
          onMoveLeft={moveLeft}
          onHandleCardClick={handleCardClick}
          onHandleCreateNewTask={handleCreateNewTask}
        />
      </div>

      <div className="column-box" onClick={() => navigate("/doing")}>
        <Column
          title="Doing"
          columnNumber={2}
          onMoveRight={moveRight}
          onMoveLeft={moveLeft}
          onHandleCardClick={handleCardClick}
          onHandleCreateNewTask={handleCreateNewTask}
        />
      </div>

      <div className="column-box" onClick={() => navigate("/done")}>
        <Column
          title="Done"
          columnNumber={3}
          onMoveRight={moveRight}
          onMoveLeft={moveLeft}
          onHandleCardClick={handleCardClick}
          onHandleCreateNewTask={handleCreateNewTask}
        />
      </div>
    </div>
  );
};
