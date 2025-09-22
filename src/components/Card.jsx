export const Card = ({
  card,
  columnNumber,
  onMoveLeft,
  onMoveRight,
  onHandleCardClick,
}) => {




    //Korten får olika knappar beroende på vilken kolumn korten ligger i.
  return (
    <div
      className="card"
      onClick={(e) => {
        e.stopPropagation();
        {
          onHandleCardClick(card.id);
        }
      }}
    >
      <h3>{card.cardTitle}</h3>
      <h5>{card.cardDate}</h5>

      {columnNumber === 1 && (
        <div className="btn-container">
          <button
            className="right-btn"
            onClick={(e) => {
              e.stopPropagation(); // Förhindra att kortet klickas när man trycker på knappen
              {
                onMoveRight(card.id);
              }
            }}
          >
            <p>➡️</p>
          </button>
        </div>
      )}

      {columnNumber === 2 && (
        <div className="btn-container">
          <button
            className="left-btn"
            onClick={(e) => {
              e.stopPropagation(); 
              {
                onMoveLeft(card.id);
              }
            }}
          >
            <p>⬅️</p>
          </button>
          <button
            className="right-btn"
            onClick={(e) => {
              e.stopPropagation(); 
              {
                onMoveRight(card.id);
              }
            }}
          >
            <p>➡️</p>
          </button>
        </div>
      )}
      {columnNumber === 3 && (
        <div className="btn-container">
          <button
            className="left-btn"
            onClick={(e) => {
              e.stopPropagation(); 
              {
                onMoveLeft(card.id);
              }
            }}
          >
            <p>⬅️</p>
          </button>
        </div>
      )}
    </div>
  );
};
