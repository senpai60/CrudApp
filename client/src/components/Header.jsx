import React from "react";
import Button from "./Button";

function Header() {
  return (
    <nav className="fixed z-10 top-0 left-0 text-white w-full">
      <div className="wrapepr flex items-center justify-between w-full main-px py-4">
        <h1 className="text-3xl uppercase font-semibold">Crud</h1>
        <div className="navlinks flex items-center justify-between gap-10">
          <a href="/">Home</a>
          <a href="/list">MyList</a>
          <a href="/create">Create</a>
        </div>
        <div className="right">
            <Button targetLink={'/auth'} textContent={'Login'} />
        </div>
      </div>
    </nav>
  );
}

export default Header;
