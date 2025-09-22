import { useState, useEffect } from "react";

export const AddNewCardPopup = ({ setNewTaskPopup, setColumn1Cards }) => {
  //State för card-titlar
  const [cardTitle, setCardTitle] = useState("");

  //State för card-descriptions
  const [description, setDescription] = useState("");

  //State för det nuvarande datumet
  const [currentDate, setCurrentDate] = useState(null);

  //Hämtar dagens datum
  const date = new Date();
  const dateFormatted = date.toLocaleString("default", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  //Det nuvarande datumet sätts och formateras.
  useEffect(() => {
    const date = new Date();
    const formatted = date.toLocaleString("default", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    setCurrentDate(formatted);
  }, []);

  //Funktion som körs när ett kort sparas
  function handleSubmit(e) {
    e.preventDefault(); //hindrar sidan att laddas om om man skriver in text t.ex. (Beteende från vanilla-JS)

    //Variabel för nytt kort. Dagens datum och det användaren fyllt i i
    //formuläret sparas i ett objekt.
    const newCard = {
      id: Date.now(),
      cardDate: dateFormatted,
      cardTitle,
      description,
    };

    //Det nya kortet läggs till i kolumn 1.
    setColumn1Cards((prevCards) => [...prevCards, newCard]); 

    //För att tömma input-fälten
    setDescription("");
    setCardTitle("");

    //Popupen stängs ner.
    setNewTaskPopup(false);
  }

  return (
    <div className="add-new-card-popup">
      <div className="todo-header">
        <h4>Todo</h4>
        <button
          className="close-popup-btn"
          onClick={() => {
            setNewTaskPopup(false);
          }}
        >
          ✖️
        </button>
      </div>
      <p>{currentDate}</p>
      <form className="task-form" onSubmit={handleSubmit}>
        <input
          name="cardTitle"
          type="text"
          placeholder="Rubrik..."
          value={cardTitle}
          required
          onChange={(e) => {
            console.log(e.target);
            setCardTitle(e.target.value);
          }}
        ></input>
        <textarea
          name="description"
          type="text"
          rows={3}
          placeholder="Beskrivning av själva uppgiften.."
          value={description}
          onChange={(e) => {
            console.log(e.target);
            setDescription(e.target.value);
          }}
        ></textarea>
        <button className="save-new-task-btn" type="submit">
          Spara
        </button>
      </form>
    </div>
  );
};
