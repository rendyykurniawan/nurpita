import Card from "../components/fragments/Card";
import CardProject from "../components/fragments/CardProject";
import Navbar from "../components/fragments/Navbar";
import "../style/landing.css";

const LandingPage = () => {
  return (
    <div
      className="h-screen w-screen overflow-x-hidden overflow-y-auto scroll-smooth [&::-webkit-scrollbar]:w-1
  [&::-webkit-scrollbar]:h-1 
  [&::-webkit-scrollbar-background]:transparent
  [&::-webkit-scrollbar-track]:bg-gray-100 
  [&::-webkit-scrollbar-thumb]:bg-gray-400 
  [&::-webkit-scrollbar-thumb]:rounded-sm
  [&::-webkit-scrollbar-thumb]:hover:bg-gray-500
  [&::-webkit-scrollbar-thumb]:active:bg-gray-600"
    >
      <div className="relative">
        <img
          src="image/ellipse2.svg"
          alt=""
          className="rounded absolute"
          style={{
            width: "584px",
            height: "408px",
            right: "-10rem",
            top: "-3rem",
            zIndex: "-1",
          }}
        />
        <div className="relative">
          <img
            src="image/ellipse3.svg"
            alt=""
            className="absolute"
            style={{
              width: "631px",
              height: "552px",
              left: "-15rem",
              top: "3rem",
              zIndex: "-2",
              borderRadius: "631px",
            }}
          />
        </div>
      </div>
      <div className="flex flex-col gap-20">
        <div className="navbar-container fixed w-full z-50">
          <Navbar />
        </div>
        {/* introduce */}
        <div className="content-1 flex flex-col gap-7 h-screen justify-center">
          <div
            className="introduce flex flex-col items-center"
            style={{
              fontFamily: "Poppins",
              color: "#9B8D85",
              // fontSize: "74px",
              fontWeight: "700",
            }}
          >
            <p>Hi, It's me Pita.</p>
            <p>a UX Researcher</p>
          </div>
          <div
            className="deskripsi-container flex flex-col items-center"
            style={{ color: "#1E1E1E", fontWeight: "400" }}
          >
            <p className="deskripsi-teks">
              a professional UX Researcher with 2+ years experience in{" "}
              <b>Tech Company</b>
            </p>
            <p>Based in sunny Singkawang 🌤️, Indonesia</p>
          </div>
        </div>
        {/* work */}
        <div className="content-2 work" id="work">
          <p
            className="text-center"
            style={{
              fontSize: "32px",
              fontWeight: "600",
              fontFamily: "Poppins",
              color: "#1E1E1E",
            }}
          >
            Selected Work
          </p>
          <div className="flex flex-wrap p-11 relative gap-14 justify-center">
            <Card
              title="HRIS System Management"
              description="HR management system for employee company"
              mainImage="image/okr-image1.svg"
              overlayImage="image/iPhone6.svg"
            />
            <Card
              classname="flex justify-end"
              title="Learn Quran With AI Technology"
              description="Crafting experience learning Quran with Artificial
                  Intelligence technology"
              mainImage="image/iPhone14.svg"
              // overlayImage="image/iPhone14.svg"
            />
            <Card
              classname="flex justify-end"
              title="Lippo Homes Smart Cluster"
              description="Build smart application for home cluster for Lippo Karawaci"
              mainImage="image/LineGraph1.svg"
              overlayImage="image/DeepPurple.svg"
            />
            <Card
              classname="flex justify-end"
              title="Lippo Homes Smart Cluster"
              description="Build smart application for home cluster for Lippo Karawaci"
              mainImage="image/LineGraph1.svg"
              overlayImage="image/DeepPurple.svg"
            />
          </div>
        </div>
        {/* Work Experiences */}
        <div className="content-3 workExperience" id="workExperience">
          <div>
            <p
              className="text-center mb-10"
              style={{
                fontSize: "32px",
                fontWeight: "600",
                fontFamily: "Poppins",
                color: "#1E1E1E",
              }}
            >
              Work Experience
            </p>
          </div>
          <div className="relative min-h-screen flex flex-col gap-10">
            {/* hotama */}
            <div className="hotama-container flex justify-center sticky top-5 z-10">
              <div className="hotama p-10.5 border border-slate-300 rounded-2xl w-221.75 bg-white">
                <div className="hotama-header flex justify-between items-start">
                  <div className="tanggal rounded-[25px] bg-[#00AFBF] text-white py-1 px-2 w-fit h-fit">
                    <p className="text-[20px]">Oct 2022 - Oct 2024</p>
                  </div>
                  <div className="hotama-img">
                    <img src="image/hotama.svg" alt="Hotama Logo" />
                  </div>
                </div>
                <div className="hotama-body flex flex-col gap-28 mt-8">
                  <div>
                    <p className="hotama-title text-[36px] font-bold text-[#1E1E1E]">
                      UX Researcher
                    </p>
                    <p className="hotama-location text-[20px] font-semibold text-[#00AFBF]">
                      at PT Kreasi Putra Hotama
                    </p>
                  </div>
                  <div className="hotama-desc text-[#757575] max-w-180 text-[20px]">
                    <p>
                      Hotama is an software development includes creating
                      software, websites, and IT consulting company with trusted
                      partner for businesses seeking innovative technology
                      solutions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Card 2 - Qara'a (Sticky di posisi lebih bawah, menimpa bagian bawah Hotama) */}
            <div className="qoraa-container flex justify-center sticky top-30 z-20">
              <div className="qoraa p-10.5 border border-slate-300 rounded-2xl w-221.75 bg-white">
                <div className="qoraa-header flex justify-between items-start">
                  <div className="tanggal rounded-[25px] bg-[#9D5BDF] text-white py-1 px-2 w-fit h-fit">
                    <p className="text-[20px]">Oct 2022 - Oct 2024</p>
                  </div>
                  <div className="qoraa-img">
                    <img src="image/qoraa.svg" alt="Qara'a Logo" />
                  </div>
                </div>
                <div className="qoraa-body flex flex-col gap-28 mt-8">
                  <div>
                    <p className="qoraa-title text-[36px] font-bold text-[#1E1E1E]">
                      UX Researcher
                    </p>
                    <p className="qoraa-location text-[20px] font-semibold text-[#9D5BDF]">
                      at Qara'a
                    </p>
                  </div>
                  <div className="qoraa-desc text-[#757575] max-w-180 text-[20px]">
                    <p>
                      Qara'a is an edu-tech startup that develops a Quran
                      learning application with Artificial Intelligence
                      technology. Qara'a offers an interactive and personal
                      learning experience as well as supporting features for
                      Muslim.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Internship Project */}
        <div className="intership-project mt-39.75 flex flex-col items-center gap-10 flex-wrap">
          <div className="">
            <p
              className="text-[#1E1E1E] mb-10 text-center"
              style={{
                fontSize: "32px",
                fontWeight: "600",
                fontFamily: "Poppins",
                color: "#1E1E1E",
              }}
            >
              Internship Project
            </p>
          </div>
          {/* Card podcast */}
          <CardProject
            title="Podcast"
            titleImg="image/podcast.png"
            tanggal="Apr 2022 - Mar 2024"
            lokasiImg="image/calendar-2.svg"
            lokasi="Intern at Papon"
            preview="image/preview4.svg"
          />
          {/* card dashboard administrator */}
          <CardProject 
            title="Dashboard Administrator"
            titleImg="image/administrator.png"
            tanggal="Apr 2022 - Mar 2024"
            lokasiImg="image/calendar-2.svg"
            lokasi="Intern at Papon"
            preview="image/preview3.svg"
          />
        </div>
        {/* quality assurance */}
        <div className="quality-assurance mt-39.75 flex flex-col gap-10 items-center relative">
          <p
            className="qualityTitle text-[#1E1E1E] mb-10 text-center"
            style={{
              fontWeight: "600",
              fontFamily: "Poppins",
              color: "#1E1E1E",
            }}
          >
            Other than being a UX Researcher, I’m also a...
          </p>
          <div className="qualityContent px-10">
            <div className="flex items-center">
              <img src="image/phone.png" alt="" />
              <p
                className="font-semibold"
                style={{
                  fontFamily: "poppins",
                  latterSpacing: "0.72px",
                  color: "#1E1E1E",
                }}
              >
                Quality Assurance Tester
              </p>
            </div>
            <div className="qualityContent-img flex justify-center relative">
              <img src="image/quality2.svg" alt="" className="img1 absolute z-30 left-30" />
              <img src="image/quality1.svg" alt="" className="img2 absolute right-20 top-15" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
