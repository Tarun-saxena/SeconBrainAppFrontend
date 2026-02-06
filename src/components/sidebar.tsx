import { PlusIcon } from "../icons/plus";

interface SidebarProps {
  onNewContent: () => void;
}

export function Sidebar({ onNewContent }: SidebarProps) {
  return (
    <aside className="w-64 bg-neutral-900/50 border-r border-neutral-800 flex flex-col">
      {/* Logo/Brand */}
      <div className="p-6 border-b border-neutral-800">
        <h2 className="text-lg font-semibold text-white">Second Brain</h2>
        <p className="text-xs text-neutral-400 mt-1">Your knowledge hub</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          <li>
            <button
              onClick={onNewContent}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-black text-white font-medium hover:bg-neutral-900 transition text-sm"
            >
              <PlusIcon size="md" />
              <span>New Content</span>
            </button>
          </li>
          <li>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-800/50 transition text-sm">
              <span>All Items</span>
            </button>
          </li>
          <li>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-800/50 transition text-sm">
              <span>Recent</span>
            </button>
          </li>
          <li>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-800/50 transition text-sm">
              <span>Favorites</span>
            </button>
          </li>
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-neutral-800">
        <div className="text-xs text-neutral-500">
          <p>© 2026 Second Brain</p>
        </div>
      </div>
    </aside>
  );
}
