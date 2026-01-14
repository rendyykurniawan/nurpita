import './cardProject.css'
const CardProject = (props) => {
    const { title, titleImg, tanggal, lokasiImg, lokasi, preview } = props;
    return (
      <div className="cardProject-container border border-slate-300 rounded-2xl w-260 border-radius-[25px] p-10 flex flex-col gap-10">
        <div className="cardProject-header flex justify-between items-center">
          <div
            className="cardProject-title flex text-[24px] gap-2 items-center "
            style={{ fontWeight: "500px", fontFamily: "poppins" }}
          >
            <img src={titleImg} alt="" />
            <p>{title}</p>
          </div>
          <div className="cardProject-tanggal flex gap-7 w-1/2 justify-end">
            <div className="flex gap-2">
              <img
                src="image/company.svg"
                alt=""
                style={{ width: "20px", height: "20px" }}
              />
              <p className="text-slate-600 text-[16px]">{lokasi}</p>
            </div>
            <div className="flex gap-2">
              <img
                src={lokasiImg}
                alt=""
                style={{ width: "20px", height: "20px" }}
              />
              <p className="tanggalText text-[16px] text-slate-600">{tanggal}</p>
            </div>
          </div>
        </div>
        <div>
          <img src={preview} alt="" />
        </div>
      </div>
    );
}
export default CardProject