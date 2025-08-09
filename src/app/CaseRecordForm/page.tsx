"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CaseRecordForm() {
  const [consent, setConsent] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      alert("กรุณายอมรับเงื่อนไขก่อนเริ่มทำแบบสอบถาม");
      return;
    }

    router.push("/general-info");
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-100 via-white to-blue-100 px-4 py-10 flex flex-col items-center font-sans">
      <div
        className="max-w-md w-full space-y-8 bg-white/90 backdrop-blur-md rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.15)] 
          border border-blue-200 p-8"
      >
        <h1 className="text-center text-2xl font-extrabold text-blue-800 drop-shadow-md select-none">
          Case Record Form
        </h1>

        <div className="text-center font-semibold text-black leading-relaxed whitespace-pre-line select-none">
          แบบสอบถามข้อมูลการบริโภคและสุขภาพร่างกาย
          {"\n"}และสุขภาพจิตใจของนักศึกษาแพทย์ชั้นปีที่ 4-6
          {"\n"}ที่ศูนย์แพทย์ศึกษา ชั้นคลินิก โรงพยาบาลลำปาง
          {"\n"}ปีการศึกษา 2568
        </div>

        <section className="space-y-6">
          <h2 className="font-extrabold text-lg text-blue-700 select-none">
            ส่วนที่ 1 consent form
          </h2>

          <p className="text-sm leading-relaxed text-black select-text">
            แบบฟอร์มยินยอมเข้าร่วมการศึกษา โดยจะขอเก็บข้อมูลทั่วไป
            ข้อมูลพฤติกรรมการบริโภค ข้อมูลด้านความรู้ด้านโภชนาการ
            ข้อมูลด้านสุขภาพร่างกายและสุขภาพจิตใจ
            ซึ่งข้อมูลทั้งหมดนี้จะถูกเก็บไว้เป็นความลับและไม่สามารถระบุตัวตนของท่านได้
            และจะไม่มีการเผยแพร่ข้อมูลในรูปแบบที่สามารถระบุตัวตนของท่านได้
          </p>

          <p className="text-sm font-extrabold text-blue-700 select-none">
            วัตถุประสงค์ของการวิจัย
          </p>
          <ul className="text-sm list-decimal list-inside space-y-1 text-black">
            <li>
              เพื่อศึกษาปัจจัยด้านภาวะโภชนาการที่มีผลต่อสุขภาพทางกายของนักศึกษาแพทย์ชั้นคลินิกโรงพยาบาลลำปาง
            </li>
            <li>
              เพื่อศึกษาปัจจัยด้านภาวะโภชนาการที่มีผลต่อสุขภาพทางจิตใจของนักศึกษาแพทย์ชั้นคลินิกโรงพยาบาลลำปาง
            </li>
          </ul>

          <label className="flex items-center space-x-3 mt-6 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={consent}
              onChange={() => setConsent(!consent)}
              className="w-5 h-5 text-blue-600 border-blue-300 rounded shadow-md transition shadow-blue-300"
            />
            <span className="text-blue-900 text-base font-semibold">ยินยอม</span>
          </label>

          <button
            onClick={handleSubmit}
            className="w-full py-3 mt-6 text-white text-lg font-extrabold
              rounded-3xl
              bg-gradient-to-r from-blue-600 to-blue-800
              hover:from-blue-700 hover:to-blue-900
              active:from-blue-800 active:to-blue-950
              shadow-[0_8px_15px_rgba(59,130,246,0.5)]
              hover:shadow-[0_12px_25px_rgba(59,130,246,0.7)]
              transition-transform duration-200 ease-in-out
              hover:scale-105 active:scale-100
              select-none"
          >
            เริ่มทำแบบสอบถาม
          </button>
        </section>
      </div>
    </main>
  );
}
