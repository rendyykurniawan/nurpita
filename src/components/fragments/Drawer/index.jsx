const Drawer = ({ isOpen, onClose }) => {
  const menuItems = [
    { label: "", href: "/" },
    { label: "Work", href: "#work" },
    { label: "Experiments", href: "#workExperience" },
    { label: "About Me", href: "#about" },
  ];

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-opacity-50 z-40" onClick={onClose} />
      )}
      <div
        className={`fixed top-0 w-full pt-3 z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="bg-white rounded-full shadow-lg flex justify-center w-[90%]">
          <div className="flex items-center justify-between py-1 px-2">
            <img src="image/NS.svg" alt="" />
          </div>
          <div className="px-2 py-1 flex gap-3">
            {menuItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="block py-2 text-lg font-semibold text-[#1E1E1E]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Drawer;
