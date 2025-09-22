import { Outlet } from "react-router-dom";


export const StartPage = () => {
  return (
    <div className="background">
      {/* Här visas antingen alla 3 kolumner eller den aktiva enskilda kolumnen */}
      <Outlet />
    </div>
  );
};
