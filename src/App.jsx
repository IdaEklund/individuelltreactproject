import "./index.css";
//Importerar React Router-komponenter
import { Route, Routes } from "react-router-dom";
import { useState } from "react";
import { Header } from "./components/Header";
import { Body } from "./pages/Body";
import { StartPage } from "./pages/StartPage";
import { Column } from "./components/Column";
import { CardContext } from "./contexts/CardContext";
import { AllColumns } from "./pages/AllColumns";
import { PopupContainer } from "./components/PopupContainer";

function App() {

  //State för listorna med kort i varje kolumn.
  //Listorna är tomma som utgångspunkt.
  const [column1Cards, setColumn1Cards] = useState([]);
  const [column2Cards, setColumn2Cards] = useState([]);
  const [column3Cards, setColumn3Cards] = useState([]);

  //cardContent innehåller all data från ContextValue
  const cardContent = {
    column1Cards,
    setColumn1Cards,
    column2Cards,
    setColumn2Cards,
    column3Cards,
    setColumn3Cards,
  };

  /*---------------STATES---------------------*/

  //State för "lägga till nytt kort"-popup. När den är true visas popupen.
  const [newTaskPopup, setNewTaskPopup] = useState(false);

  //State för "redigera ett kort"-popup. När den är true visas popupen.
  const [isCardZoomed, setIsCardZoomed] = useState(false);

  //State för om ett kort klickas på
  const [selectedCard, setSelectedCard] = useState({});

  //State för card-titlar
  const [cardTitle, setCardTitle] = useState("");

  //State för card-descriptions
  const [description, setDescription] = useState("");


  /*------------FUNKTIONER-------------------------*/

  //Funktion för när man klickar på "Skapa ny uppgift"-knappen.
  //"newTaskPopup" blir sann och popup:en visas.
  function handleCreateNewTask() {
    setNewTaskPopup(true);
  }

  //Funktion för att flytta kortet till höger
  function moveRight(id) {

    //Hittar det klickade kortet i column 1
    let clickedCardColumn1 = column1Cards.find((card) => card.id === id);
    //Alternativt, hittar det klickade kortet i column 2
    let clickedCardColumn2 = column2Cards.find((card) => card.id === id);

    //Om det klickade kortet fanns i kolumn 1:
    if (clickedCardColumn1) {
      //Det klickade kortet i kolumn 1 läggs till i kolumn 2
      setColumn2Cards([...column2Cards, clickedCardColumn1]);
      //Tar bort det flyttade kortet från kolumn 1
      const column1AfterMovedCard = column1Cards.filter(
        (card) => card.id !== clickedCardColumn1.id
      );
      setColumn1Cards(column1AfterMovedCard);
    }

    //Om det klickade kortet fanns i kolumn 2:
    if (clickedCardColumn2) {
      //Det klickade kortet i kolumn 2 läggs till i kolumn 3
      setColumn3Cards([...column3Cards, clickedCardColumn2]);
      //Tar bort det flyttade kortet från kolumn 2
      const column2AfterMovedCard = column2Cards.filter(
        (card) => card.id !== clickedCardColumn2.id
      );
      setColumn2Cards(column2AfterMovedCard);
    }
  }

  //Funktions som flyttar kortet till vänster*/

  function moveLeft(id) {
    //Hittar det klickade kortet i column 2
    let clickedCardColumn2 = column2Cards.find((card) => card.id === id);
    //Alternativt, hittar det klickade kortet i column 3
    let clickedCardColumn3 = column3Cards.find((card) => card.id === id);

    //Om det klickade kortet fanns i kolumn 2:
    if (clickedCardColumn2) {
      //Det klickade kortet i kolumn 2 läggs till i kolumn 1
      setColumn1Cards([...column1Cards, clickedCardColumn2]);
      //Tar bort det flyttade kortet från kolumn 2
      const column2AfterMovedCard = column2Cards.filter(
        (card) => card.id !== clickedCardColumn2.id
      );
      setColumn2Cards(column2AfterMovedCard);
    }

    //Om det klickade kortet fanns i kolumn 3:
    if (clickedCardColumn3) {
      //Det klickade kortet i kolumn 3 läggs till i kolumn 2
      setColumn2Cards([...column2Cards, clickedCardColumn3]);
      //Tar bort det flyttade kortet från kolumn 3
      const column3AfterMovedCard = column3Cards.filter(
        (card) => card.id !== clickedCardColumn3.id
      );
      setColumn3Cards(column3AfterMovedCard);
    }
  }

  //**********Funktion för när man klickat på ett kort.**************
  //Alla arrayer gås igenom tills det klickade kortets id är likadant
  //som ett kort i arrayens id. Av det kortet skapas en ny variabel.
  //När det klickade kortet i arrayen har lokaliserats blir
  //setIsCardZoomed sann.
  function handleCardClick(id) {
    //Slog ihop alla arrayer till en array för att förkorta koden.
    const allCardsArrays = [...column1Cards, ...column2Cards, ...column3Cards];

    const clickedCard = allCardsArrays.find((card) => card.id === id);
    if (clickedCard) {
      setSelectedCard(clickedCard);
      setIsCardZoomed(true);
    }
  }


  //Funktion som körs när ett kort redigeras och sparas
  function handleEditCardSubmit(e) {
    e.preventDefault(); //hindrar sidan att laddas om om man skriver in text t.ex.

    //Variabel för nytt kort. Det användaren fyllt i i
    //formuläret sparas i ett objekt.
    const updatedCard = {
      id: selectedCard.id,
      cardDate: selectedCard.cardDate,
      cardTitle,
      description,
    };

    //Om titeln lämnas tom så blir titeln likadan som den var innan.
    if (cardTitle === "") {
      updatedCard.cardTitle = selectedCard.cardTitle;
    }

    //Det kort som användaren har klickat på uppdaters med uppgifterna
    //som användaren nyss fyllde i. (Listorna gås igenom för att hitta rätt kort som ska uppdateras.)
    const column1AfterUpdate = column1Cards.map((card) =>
      card.id === selectedCard.id ? updatedCard : card
    );

    const column2AfterUpdate = column2Cards.map((card) =>
      card.id === selectedCard.id ? updatedCard : card
    );

    const column3AfterUpdate = column3Cards.map((card) =>
      card.id === selectedCard.id ? updatedCard : card
    );

    //Arrayerna uppdateras.
    setColumn1Cards(column1AfterUpdate);
    setColumn2Cards(column2AfterUpdate);
    setColumn3Cards(column3AfterUpdate);

    console.log(column1Cards);
    console.log(column2Cards);
    console.log(column3Cards);

    //Input-fälten töms tills nästa gång ett kort ska editeras.
    setDescription("");
    setCardTitle("");
    setIsCardZoomed(false);
  }

  //Knapp som stänger ner det inzoomade kortet
  function closeCard() {
    setIsCardZoomed(false);
  }


  //Funktion för knapp som raderar det inzoomade/valda kortet
  function deleteCard() {
    const cardsAfterDeletedCard = column1Cards.filter(
      (card) => card.id !== selectedCard.id
    );

    const column2AfterDeletion = column2Cards.filter(
      (card) => card.id !== selectedCard.id
    );

    const column3AfterDeletion = column3Cards.filter(
      (card) => card.id !== selectedCard.id
    );

    //Arrayerna uppdateras
    setColumn1Cards(cardsAfterDeletedCard);
    setColumn2Cards(column2AfterDeletion);
    setColumn3Cards(column3AfterDeletion);
    setIsCardZoomed(false);
  }

  return (
    //cardContent blir tillgänglig för alla Column-komponenter via CardContext.Provider.
    <>
      <Header></Header>

      {/*Alla funktioner och värden skickas vidare in i de komponenter som behöver som. */}
      <CardContext.Provider value={cardContent}>
        <Body>
          <PopupContainer
            newTaskPopup={newTaskPopup}
            setNewTaskPopup={setNewTaskPopup}
            setColumn1Cards={setColumn1Cards}
            selectedCard={selectedCard}
            cardTitle={cardTitle}
            setCardTitle={setCardTitle}
            description={description}
            setDescription={setDescription}
            isCardZoomed={isCardZoomed}
            onHandleEditCardSubmit={handleEditCardSubmit}
            onCloseCard={closeCard}
            onDeleteCard={deleteCard}
          ></PopupContainer>
          <Routes>
            <Route path="/" element={<StartPage></StartPage>}></Route>

            {/* Startvyn - alla kolumner */}
            <Route
              index
              element={
                <AllColumns
                  moveRight={moveRight}
                  moveLeft={moveLeft}
                  handleCardClick={handleCardClick}
                  handleCreateNewTask={handleCreateNewTask}
                ></AllColumns>
              }
            ></Route>

            {/* Varje kolumn har även en egen sida och en egen URL*/}
            <Route
              path="/todo"
              element={
                <Column
                  title="Todo"
                  columnNumber={1}
                  onMoveRight={moveRight}
                  onMoveLeft={moveLeft}
                  onHandleCardClick={handleCardClick}
                  onHandleCreateNewTask={handleCreateNewTask}
                ></Column>
              }
            ></Route>
            <Route
              path="/doing"
              element={
                <Column
                  title="Doing"
                  columnNumber={2}
                  onMoveRight={moveRight}
                  onMoveLeft={moveLeft}
                  onHandleCardClick={handleCardClick}
                  onHandleCreateNewTask={handleCreateNewTask}
                ></Column>
              }
            ></Route>
            <Route
              path="/done"
              element={
                <Column
                  title="Done"
                  columnNumber={3}
                  onMoveRight={moveRight}
                  onMoveLeft={moveLeft}
                  onHandleCardClick={handleCardClick}
                  onHandleCreateNewTask={handleCreateNewTask}
                ></Column>
              }
            ></Route>
          </Routes>
        </Body>
      </CardContext.Provider>
    </>
  );
}

export default App;
