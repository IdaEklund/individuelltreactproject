export const EditCardPopup = ({
  selectedCard,
  cardTitle,
  setCardTitle,
  description,
  setDescription,
  onHandleEditCardSubmit,
  onCloseCard,
  onDeleteCard,
}) => {



//När ett kort klickas på kan man redigera dess innehåll.
//Man kan även radera kortet.
  return (
    <div className="zoomed-card">
      <button className="close-popup-btn" onClick={() => onCloseCard()}>
        ❌
      </button>
      <form onSubmit={onHandleEditCardSubmit}>
        <input
          className="form-title"
          id="1"
          name="title"
          type="text"
          value={cardTitle}
          placeholder={selectedCard.cardTitle}
          onChange={(e) => {
            console.log(e.target);
            {
              setCardTitle(e.target.value);
            }
          }}
        ></input>
        <h5>{selectedCard.cardDate}</h5>
        <textarea
          className="form-description"
          id="2"
          rows={3}
          cols={80}
          name="descriptionField"
          type="text"
          value={description}
          placeholder={selectedCard.description || "Beskrivning..."}
          onChange={(e) => {
            console.log(e.target);
            setDescription(e.target.value);
          }}
        ></textarea>
        <button type="submit" style={{ display: "none" }}></button>
      </form>
      <div className="btn-box">
        <button className="delete-btn" onClick={() => onDeleteCard()}>
          Radera kort
        </button>
      </div>
    </div>
  );
};
