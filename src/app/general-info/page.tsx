"use client";
import { useState, useEffect, useRef } from "react";
import { ExclamationTriangleIcon } from "@heroicons/react/24/solid";

export default function GeneralInfoPage() {
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState("");
  const [bmiStatus, setBmiStatus] = useState("");
  const [surgeryHistory, setSurgeryHistory] = useState("");
  const [yearLevel, setYearLevel] = useState("");
  const [diseases, setDiseases] = useState<string[]>([]);
  const [medications, setMedications] = useState<string[]>([]);
  const [departments, setDepartments] = useState<string[]>([]);
  const [otherMedication, setOtherMedication] = useState("");
  const [otherDisease, setOtherDisease] = useState("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const inputRefs: { [key: string]: React.RefObject<HTMLInputElement | null> } =
    {
      age: useRef(null),
      height: useRef(null),
      weight: useRef(null),
    };

  useEffect(() => {
    const h = parseFloat(height);
    const w = parseFloat(weight);
    if (h > 0 && w > 0) {
      const heightInMeters = h / 100;
      const calculatedBmi = (w / (heightInMeters * heightInMeters)).toFixed(2);
      setBmi(calculatedBmi);

      const bmiVal = parseFloat(calculatedBmi);
      if (bmiVal < 18.5) setBmiStatus("น้ำหนักน้อย");
      else if (bmiVal < 23) setBmiStatus("น้ำหนักปกติ");
      else if (bmiVal < 25) setBmiStatus("น้ำหนักเกิน");
      else setBmiStatus("อ้วน");
    } else {
      setBmi("");
      setBmiStatus("");
    }
  }, [height, weight]);

  useEffect(() => {
    if (!diseases.includes("อื่นๆ")) setOtherDisease("");
  }, [diseases]);

  useEffect(() => {
    if (!medications.includes("อื่นๆ")) setOtherMedication("");
  }, [medications]);

  const [bsa, setBsa] = useState("");

  useEffect(() => {
    const h = parseFloat(height);
    const w = parseFloat(weight);
    if (h > 0 && w > 0) {
      // คำนวณ BSA ด้วยสูตร Mosteller: BSA = sqrt( (height_cm * weight_kg) / 3600 )
      const calculatedBsa = Math.sqrt((h * w) / 3600).toFixed(2);
      setBsa(calculatedBsa);
    } else {
      setBsa("");
    }
  }, [height, weight]);

  const handleCheckboxChange = (
    value: string,
    selectedItems: string[],
    setSelectedItems: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    if (selectedItems.includes(value)) {
      setSelectedItems(selectedItems.filter((item) => item !== value));
    } else {
      setSelectedItems([...selectedItems, value]);
    }
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!age) newErrors.age = "ป้อนอายุ";
    if (!gender) newErrors.gender = "เลือกเพศ";
    if (!yearLevel) newErrors.yearLevel = "เลือกชั้นปี";
    if (!height) newErrors.height = "ป้อนส่วนสูง";
    if (!weight) newErrors.weight = "ป้อนน้ำหนัก";
    if (!surgeryHistory) newErrors.surgeryHistory = "เลือกประวัติการผ่าตัด";
    if (diseases.length === 0) newErrors.diseases = "เลือกอย่างน้อย 1 รายการ";
    if (medications.length === 0)
      newErrors.medications = "เลือกอย่างน้อย 1 รายการ";
    if (departments.length === 0)
      newErrors.departments = "เลือกอย่างน้อย 1 แผนก/วอร์ด";
    return newErrors;
  };

  const handleNext = () => {
    const foundErrors = validate();
    setErrors(foundErrors);

    if (Object.keys(foundErrors).length === 0) {
      alert("ส่งข้อมูลเรียบร้อย ✅");
      // ทำอย่างอื่นต่อ เช่น submit, ไปหน้าใหม่ ฯลฯ
    } else {
      const firstErrorField = Object.keys(foundErrors)[0];
      const el = document.querySelector(`[name="${firstErrorField}"]`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });

      inputRefs[firstErrorField]?.current?.focus();
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-100 via-white to-blue-100 px-4 py-10 flex justify-center font-sans">
      <div className="w-full max-w-lg bg-white/70 backdrop-blur-md rounded-2xl shadow-lg border border-blue-300 p-8">
        <h1 className="text-center text-3xl font-semibold text-blue-900 drop-shadow-sm select-none mb-10 tracking-wide">
          ส่วนที่ 2: ข้อมูลทั่วไป
        </h1>

        <div className="flex flex-col space-y-6">
          {/* อายุ */}
          <div
            className={`flex flex-col p-4 rounded-xl bg-white/90 shadow-sm border ${
              errors.age ? "border-red-400" : "border-blue-200"
            } transition-shadow duration-300`}
          >
            <label
              htmlFor="age"
              className="mb-2 font-medium text-blue-800 tracking-wide text-base"
            >
              อายุ
            </label>
            <input
              ref={inputRefs.age}
              type="number"
              id="age"
              name="age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="อายุ ... ปี"
              className={`p-3 rounded-lg border text-blue-900 text-lg focus:outline-none focus:ring-4 transition-all duration-200 ${
                errors.age
                  ? "border-red-500 focus:ring-red-400"
                  : "border-blue-300 focus:ring-blue-400"
              }`}
            />
            {errors.age && (
              <p className="text-red-600 text-sm mt-1 font-medium flex items-center gap-1">
                <ExclamationTriangleIcon className="w-4 h-4" />
                {errors.age}
              </p>
            )}
          </div>

          {/* เพศ */}
          <div
            className={`flex flex-col p-4 rounded-xl bg-white/90 shadow-sm border ${
              errors.gender ? "border-red-400" : "border-blue-200"
            } transition-shadow duration-300`}
          >
            <label className="mb-3 font-medium text-blue-800 select-none tracking-wide text-base">
              เพศ
            </label>
            <div className="flex gap-8 text-blue-900 justify-start">
              {["ชาย", "หญิง"].map((item) => (
                <label
                  key={item}
                  className="flex items-center space-x-3 cursor-pointer select-none"
                >
                  <input
                    type="radio"
                    name="gender"
                    value={item}
                    checked={gender === item}
                    onChange={(e) => setGender(e.target.value)}
                    className="accent-blue-600 w-7 h-7 cursor-pointer transition hover:scale-110"
                  />
                  <span className="text-lg">{item}</span>
                </label>
              ))}
            </div>
            {errors.gender && (
              <p className="text-red-600 text-sm mt-2 font-medium">
                {errors.gender}
              </p>
            )}
          </div>

          {/* ชั้นปี */}
          <div
            className={`flex flex-col p-4 rounded-xl bg-white/90 shadow-sm border ${
              errors.yearLevel ? "border-red-400" : "border-blue-200"
            } transition-shadow duration-300`}
          >
            <label className="mb-3 font-medium text-blue-800 select-none tracking-wide text-base">
              ชั้นปี
            </label>
            <div className="flex flex-col gap-3 text-blue-900">
              {["ชั้นปีที่ 4", "ชั้นปีที่ 5", "ชั้นปีที่ 6"].map((item) => (
                <label
                  key={item}
                  className="flex items-center space-x-3 cursor-pointer select-none"
                >
                  <input
                    type="radio"
                    name="yearLevel"
                    value={item}
                    checked={yearLevel === item}
                    onChange={(e) => setYearLevel(e.target.value)}
                    className="accent-blue-600 w-7 h-7 cursor-pointer transition hover:scale-110"
                  />
                  <span className="text-lg">{item}</span>
                </label>
              ))}
            </div>
            {errors.yearLevel && (
              <p className="text-red-600 text-sm mt-2 font-medium">
                {errors.yearLevel}
              </p>
            )}
          </div>

          {/* ส่วนสูง */}
          <div
            className={`flex flex-col p-4 rounded-xl bg-white/90 shadow-sm border ${
              errors.height ? "border-red-400" : "border-blue-200"
            } transition-shadow duration-300`}
          >
            <label
              htmlFor="height"
              className="mb-2 font-medium text-blue-800 tracking-wide text-base"
            >
              ส่วนสูง (ซม.)
            </label>
            <input
              ref={inputRefs.height}
              type="number"
              id="height"
              name="height"
              placeholder="ส่วนสูง (เซนติเมตร)"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className={`p-3 rounded-lg border text-blue-900 text-lg focus:outline-none focus:ring-4 transition-all duration-200 ${
                errors.height
                  ? "border-red-500 focus:ring-red-400"
                  : "border-blue-300 focus:ring-blue-400"
              }`}
            />
            {errors.height && (
              <p className="text-red-600 text-sm mt-1 font-medium flex items-center gap-1">
                <ExclamationTriangleIcon className="w-4 h-4" />
                {errors.height}
              </p>
            )}
          </div>

          {/* น้ำหนัก */}
          <div
            className={`flex flex-col p-4 rounded-xl bg-white/90 shadow-sm border ${
              errors.weight ? "border-red-400" : "border-blue-200"
            } transition-shadow duration-300`}
          >
            <label
              htmlFor="weight"
              className="mb-2 font-medium text-blue-800 tracking-wide text-base"
            >
              น้ำหนัก (กก.)
            </label>
            <input
              ref={inputRefs.weight}
              type="number"
              id="weight"
              name="weight"
              placeholder="น้ำหนัก (กิโลกรัม)"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className={`p-3 rounded-lg border text-blue-900 text-lg focus:outline-none focus:ring-4 transition-all duration-200 ${
                errors.weight
                  ? "border-red-500 focus:ring-red-400"
                  : "border-blue-300 focus:ring-blue-400"
              }`}
            />
            {errors.weight && (
              <p className="text-red-600 text-sm mt-1 font-medium flex items-center gap-1">
                <ExclamationTriangleIcon className="w-4 h-4" />
                {errors.weight}
              </p>
            )}
          </div>

          {/* BMI */}
          <div className="flex flex-col p-4 rounded-xl bg-blue-50 shadow-sm border border-blue-300">
            <label className="mb-2 font-medium text-blue-800 tracking-wide text-base">
              BMI
            </label>
            <input
              type="text"
              value={bmi}
              placeholder="ค่า BMI ของคุณคือ"
              readOnly
              className="p-3 rounded-lg border border-blue-300 bg-blue-100 text-blue-900 text-lg"
            />

            {/* เพิ่มข้อความแสดงสถานะ BMI ด้านล่าง */}
            {bmi && (
              <p className="mt-2 text-blue-700 text-sm font-medium">
                ระดับ: {bmiStatus}
              </p>
            )}
          </div>

          {/* BSA */}
          <div className="flex flex-col p-4 rounded-xl bg-green-50 shadow-sm border border-green-300">
            <label className="mb-2 font-medium text-green-800 tracking-wide text-base">
             BSA (ตารางเมตร)
            </label>
            <input
              type="text"
              value={bsa}
              placeholder="ค่า BSA ของคุณคือ"
              readOnly
              className="p-3 rounded-lg border border-green-300 bg-green-100 text-green-900 text-lg"
            />
          </div>

          {/* โรคประจำตัว */}
          <div
            className={`flex flex-col p-4 rounded-xl bg-white/90 shadow-sm border ${
              errors.diseases ? "border-red-400" : "border-blue-200"
            } transition-shadow duration-300`}
          >
            <label className="mb-4 font-medium text-blue-800 select-none tracking-wide text-base">
              โรคประจำตัว
            </label>
            <div className="grid grid-cols-2 gap-4 text-blue-900">
              {[
                "ไม่มี",
                "Diabetes",
                "Hypertension",
                "Dyslipidemia",
                "Obesity",
                "Allergy",
                "Asthma",
                "Epilepsy",
                "Depression",
                "Sleep Apnea",
                "อื่นๆ",
              ].map((disease) => (
                <label
                  key={disease}
                  className="flex items-center space-x-3 cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    className="accent-blue-600 w-6 h-6 cursor-pointer transition hover:scale-110"
                    checked={diseases.includes(disease)}
                    onChange={() =>
                      handleCheckboxChange(disease, diseases, setDiseases)
                    }
                  />
                  <span className="text-base">{disease}</span>
                </label>
              ))}
            </div>
            {diseases.includes("อื่นๆ") && (
              <input
                type="text"
                placeholder="กรุณาระบุโรคอื่นๆ"
                value={otherDisease}
                onChange={(e) => setOtherDisease(e.target.value)}
                className="mt-4 p-3 rounded-lg border border-blue-300 focus:outline-none focus:ring-4 focus:ring-blue-400 text-blue-900 transition text-lg"
              />
            )}
            {errors.diseases && (
              <p className="text-red-600 text-sm mt-3 font-medium">
                {errors.diseases}
              </p>
            )}
          </div>

          {/* ยาที่ใช้เป็นประจำ */}
          <div
            className={`flex flex-col p-4 rounded-xl bg-white/90 shadow-sm border ${
              errors.medications ? "border-red-400" : "border-blue-200"
            } transition-shadow duration-300`}
          >
            <label className="mb-4 font-medium text-blue-800 select-none tracking-wide text-base">
              ยาที่ใช้เป็นประจำ
            </label>
            <div className="grid grid-cols-2 gap-4 text-blue-900">
              {[
                "ไม่มี",
                "Insulin",
                "Lipid/cholesterol-lowering",
                "Anti-hypertensive",
                "Anti-histamine",
                "Anti-depressant",
                "อื่นๆ",
              ].map((med) => (
                <label
                  key={med}
                  className="flex items-center space-x-3 cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    className="accent-blue-600 w-6 h-6 cursor-pointer transition hover:scale-110"
                    checked={medications.includes(med)}
                    onChange={() =>
                      handleCheckboxChange(med, medications, setMedications)
                    }
                  />
                  <span className="text-base">{med}</span>
                </label>
              ))}
            </div>
            {medications.includes("อื่นๆ") && (
              <input
                type="text"
                placeholder="กรุณาระบุยาอื่นๆ"
                value={otherMedication}
                onChange={(e) => setOtherMedication(e.target.value)}
                className="mt-4 p-3 rounded-lg border border-blue-300 focus:outline-none focus:ring-4 focus:ring-blue-400 text-blue-900 transition text-lg"
              />
            )}
            {errors.medications && (
              <p className="text-red-600 text-sm mt-3 font-medium">
                {errors.medications}
              </p>
            )}
          </div>

          {/* ประวัติการผ่าตัด */}
          <div
            className={`flex flex-col p-4 rounded-xl bg-white/90 shadow-sm border ${
              errors.surgeryHistory ? "border-red-400" : "border-blue-200"
            } transition-shadow duration-300`}
          >
            <label className="mb-4 font-medium text-blue-800 select-none tracking-wide text-base">
              ประวัติการผ่าตัด
            </label>
            <div className="flex gap-8 text-blue-900 justify-start">
              {["มี", "ไม่มี"].map((option) => (
                <label
                  key={option}
                  className="flex items-center space-x-3 cursor-pointer select-none"
                >
                  <input
                    type="radio"
                    name="surgeryHistory"
                    value={option}
                    checked={surgeryHistory === option}
                    onChange={(e) => setSurgeryHistory(e.target.value)}
                    className="accent-blue-600 w-7 h-7 cursor-pointer transition hover:scale-110"
                  />
                  <span className="text-lg">{option}</span>
                </label>
              ))}
            </div>
            {errors.surgeryHistory && (
              <p className="text-red-600 text-sm mt-3 font-medium">
                {errors.surgeryHistory}
              </p>
            )}
          </div>

          {/* วอร์ดที่กำลังศึกษา */}
          <div
            className={`flex flex-col p-4 rounded-xl bg-white/90 shadow-sm border ${
              errors.departments ? "border-red-400" : "border-blue-200"
            } transition-shadow duration-300`}
          >
            <label className="mb-4 font-medium text-blue-800 select-none tracking-wide text-base">
              ขณะนี้กำลังศึกษาอยู่แผนก/วอร์ดใด?
            </label>
            <div className="grid grid-cols-3 gap-4 text-blue-900">
              {[
                "Med",
                "Surgery",
                "Pediatric",
                "Ob/Gyn",
                "Ortho",
                "ENT",
                "Eye",
                "ER",
                "Anes",
                "Rehab",
                "Radio",
                "Commed",
                "Fammed",
                "Psych",
                "Forensics",
              ].map((dept) => (
                <label
                  key={dept}
                  className="flex items-center space-x-3 cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    className="accent-blue-600 w-6 h-6 cursor-pointer transition hover:scale-110"
                    checked={departments.includes(dept)}
                    onChange={() =>
                      handleCheckboxChange(dept, departments, setDepartments)
                    }
                  />
                  <span className="text-base">{dept}</span>
                </label>
              ))}
            </div>
            {errors.departments && (
              <p className="text-red-600 text-sm mt-3 font-medium">
                {errors.departments}
              </p>
            )}
          </div>
        </div>

        {/* ปุ่ม */}
        <button
          onClick={handleNext}
          className="w-full py-3 mt-6 text-white text-lg font-extrabold rounded-3xl bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 active:from-blue-800 active:to-blue-950 shadow-[0_8px_15px_rgba(59,130,246,0.5)] hover:shadow-[0_12px_25px_rgba(59,130,246,0.7)] transition-transform duration-200 ease-in-out hover:scale-105 active:scale-100 select-none"
        >
          ถัดไป
        </button>
      </div>
    </main>
  );
}
