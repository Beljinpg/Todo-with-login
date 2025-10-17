import icon from "../assets/react.svg"

const Header = ({checkLogin}) => {
  const storedData = JSON.parse(localStorage.getItem("userInfo"))

  return (
    <header className="flex justify-center">
      <div className="bg-indigo-400 w-[60%] h-[60px] p-4 mx-10 flex justify-between items-center gap-2 rounded-md">
        <div>
          <img src={icon} alt="" className="w-6 h-6 inline" />
        <span className="text-white text-lg font-semibold">MyTaskmate</span>
        </div>
        <div>
          <span className="mx-2 text-xl uppercase font-medium text-white">{storedData.name}</span>
          <button onClick={()=>{localStorage.clear();checkLogin()}} className= "text-white py-1 px-2 font-medium bg-red-500 rounded-sm">Logout</button>
      </div>
      </div>
      
    </header>
  );
};


export default Header