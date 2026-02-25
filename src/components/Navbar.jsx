function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-neutral-200 px-8 py-4 flex items-center justify-between">

      {/* Logo */}
      <div className="text-xl font-semibold tracking-tight">
        <span className="text-neutral-900">Path</span>
        <span className="text-indigo-600">wise</span>
      </div>

      {/* Right Side */}
      <div className="text-sm text-neutral-500 hover:text-neutral-900 cursor-pointer transition">
        About
      </div>

    </nav>
  );
}

export default Navbar;