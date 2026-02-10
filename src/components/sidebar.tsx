interface SidebarItem {
  label: string;
  icon?: React.ReactNode;
  onClick?: () => void;
};

interface SidebarProps {
  items: SidebarItem[];
  onNewContent?: () => void;
}



export function Sidebar({ items , onNewContent }: SidebarProps) {
  return (
    <div className="w-42 bg-neutral-900 border border-neutral-800 flex flex-col">
       
       {/* header */}
      <header className="p-4 ">
        <h1 className="text-xs font-medium tracking-[0.2em] text-neutral-500 uppercase">Second Brain</h1>
      </header>


      {/* sidebar_Elements */}
      
      <nav className="flex-1 p-1 space-y-1">
        {items.map((item) => (
          <button
           
            onClick={item.onClick}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg
                       text-sm text-neutral-300 hover:bg-neutral-800 hover:text-white
                       transition"
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>


    </div>
  );
}
