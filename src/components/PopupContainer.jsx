import {EditCardPopup} from "./EditCardPopup";
import { AddNewCardPopup } from "./AddNewCardPopup";

//En container för båda popup:arna. När popup:arna är inaktiva är
//containern "hidden". Om Statesen för popup:arna är sanna så visas dom.
export const PopupContainer = ({
  selectedCard,
  cardTitle,
  setCardTitle,
  description,
  setDescription,
  onHandleEditCardSubmit,
  onCloseCard,
  onDeleteCard,
  isCardZoomed,
  newTaskPopup,
  setNewTaskPopup,
  setColumn1Cards,
}) => {
  return (
    <>
      {isCardZoomed ? (
        <div className="popup-container">
          <EditCardPopup
            selectedCard={selectedCard}
            cardTitle={cardTitle}
            setCardTitle={setCardTitle}
            description={description}
            setDescription={setDescription}
            onHandleEditCardSubmit={onHandleEditCardSubmit}
            onCloseCard={onCloseCard}
            onDeleteCard={onDeleteCard}
          ></EditCardPopup>
        </div>
      ) : (
        <div className="popup-container hidden"></div>
      )}

      {newTaskPopup ? (
        <div className="popup-container">
          <AddNewCardPopup
            setColumn1Cards={setColumn1Cards}
            setNewTaskPopup={setNewTaskPopup}
          ></AddNewCardPopup>
        </div>
      ) : (
        <div className="popup-container hidden"></div>
      )}
    </>
  );
};
