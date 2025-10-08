import SideBarMenu from "../SideBarMenu/SideBarMenu";

export const Header = ({mes}: {mes: string}) => {
  return (
    <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between">
           <div className="flex items-center gap-4">
                <SideBarMenu />
                 <span className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xl">C</span>
                <span className="text-2xl font-bold text-gray-800 tracking-tight">CAVEM</span>
            </div>
            <div className="flex items-center gap-3">
               
                <span className="hidden sm:inline text-sm text-gray-500">{mes}</span>
            </div>
        </div>
    </header>
  );
}