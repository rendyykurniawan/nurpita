const Card = ({ title, description, mainImage, overlayImage, classname }) => {
  return (
    <div
      className="border border-slate-300 p-4 flex flex-col gap-10 px-10 w-134.5"
      style={{ borderRadius: "25px" }}
    >
      <div>
        <p
          className="font-semibold"
          style={{ fontSize: "24px", color: "#1E1E1E" }}
        >
          {title}
        </p>
        <p style={{ color: "#757575", fontSize: "16px" }}>
          {description}
        </p>
      </div>
      <div className={`relative overflow-hidden pb-20 ${classname}`}>
        <img src={mainImage} alt="" className="ml-30" />
        <img src={overlayImage} alt="" className="absolute top-30 left-0" />
      </div>
    </div>
  );
};
export default Card;
