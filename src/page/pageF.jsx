import React, { useState } from 'react';

// นี่คือคอมโพเนนต์หลักของคุณ
// ในโปรเจกต์ React จริง คุณจะต้อง import ไฟล์นี้และนำไปใช้
export default function App() {
  
  // --- State สำหรับเก็บข้อมูลจาก Input ---
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [province, setProvince] = useState("");

  // --- State สำหรับเก็บข้อมูลที่จะแสดงผล ---
  // เริ่มต้นด้วย "-" ตามที่กำหนด
  const [displayedInfo, setDisplayedInfo] = useState({
    name: "-",
    age: "-",
    gender: "-",
    province: "-",
  });

  // --- รายชื่อจังหวัด ---
  const provinces = [
    "กรุงเทพมหานคร",
    "เชียงใหม่",
    "ชลบุรี",
    "ภูเก็ต",
    "นครราชสีมา",
  ];

  // --- Event Handlers ---

  /**
   * 6. เมื่อคลิกปุ่ม "แสดงข้อมูล"
   * นำข้อมูลจาก state ของ input (name, age, gender, province)
   * ไปอัปเดต state ที่ใช้แสดงผล (displayedInfo)
   * ถ้า input เป็นค่าว่าง ให้แสดง "-" แทน
   */
  const handleShowData = (e) => {
    e.preventDefault(); // ป้องกันการ submit ฟอร์มแบบดั้งเดิม
    setDisplayedInfo({
      name: name || "-",
      age: age || "-",
      gender: gender || "-",
      province: province || "-",
    });
  };

  /**
   * 5. เมื่อคลิกปุ่ม "ล้างข้อมูล"
   * รีเซ็ต state ของ input ทั้งหมดให้เป็นค่าว่าง
   * และรีเซ็ต state ที่แสดงผลกลับไปเป็น "-"
   */
  const handleClearData = (e) => {
    e.preventDefault(); // ป้องกันการ submit ฟอร์ม
    
    // ล้างข้อมูลในฟอร์ม
    setName("");
    setAge("");
    setGender("");
    setProvince("");
    
    // ล้างข้อมูลที่แสดงผล
    setDisplayedInfo({
      name: "-",
      age: "-",
      gender: "-",
      province: "-",
    });
  };

  // --- Render JSX ---
  return (
    // พื้นหลังและ layout โดยรวม
    <div className="min-h-screen bg-gray-100 p-4 sm:p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
          แบบฟอร์มข้อมูลส่วนตัว
        </h1>
        
        {/* จัด layout ให้เป็น 2 ส่วน (ฟอร์ม, แสดงผล) 
            - มือถือ: เรียงแนวตั้ง (flex-col)
            - จอใหญ่: เรียงแนวนอน (lg:flex-row)
        */}
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* --- 1. การ์ดสำหรับกรอกข้อมูล --- */}
          <div className="w-full lg:w-1/2 bg-white p-6 sm:p-8 rounded-2xl shadow-xl">
            <form>
              <div className="space-y-6">
              
                {/* 1. ชื่อ-สกุล */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    ชื่อ-สกุล
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="กรอกชื่อและนามสกุล"
                  />
                </div>
                
                {/* 2. อายุ */}
                <div>
                  <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-1">
                    อายุ
                  </label>
                  <input
                    type="number"
                    id="age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="กรอกอายุ"
                  />
                </div>
                
                {/* 3. เพศ (Radio) */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    เพศ
                  </label>
                  <div className="mt-2 flex flex-col sm:flex-row sm:space-x-6 space-y-2 sm:space-y-0">
                    {/* ใช้ .map() เพื่อสร้าง radio buttons */}
                    {['ชาย', 'หญิง', 'LGBTQ+', 'nigger'].map((gen) => (
                      <label key={gen} className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="gender"
                          value={gen}
                          checked={gender === gen} // ตรวจสอบว่า state 'gender' ตรงกับค่านี้หรือไม่
                          onChange={(e) => setGender(e.target.value)} // อัปเดต state เมื่อเลือก
                          className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                        />
                        <span className="ml-2 text-gray-700">{gen}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                {/* 4. จังหวัด (Select Option) */}
                <div>
                  <label htmlFor="province" className="block text-sm font-medium text-gray-700 mb-1">
                    จังหวัด
                  </label>
                  <select
                    id="province"
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  >
                    <option value="">-- กรุณาเลือกจังหวัด --</option>
                    {/* ใช้ .map() เพื่อสร้าง options จาก array 'provinces' */}
                    {provinces.map((prov) => (
                      <option key={prov} value={prov}>{prov}</option>
                    ))}
                  </select>
                </div>
                
                {/* 5. ปุ่ม */}
                <div className="flex flex-col sm:flex-row justify-end sm:space-x-4 space-y-2 sm:space-y-0 pt-4 border-t border-gray-200">
                  <button
                    onClick={handleClearData}
                    className="w-full sm:w-auto px-6 py-2 bg-gray-200 text-gray-800 rounded-md font-semibold shadow-sm hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 transition duration-150 order-2 sm:order-1"
                  >
                    ล้างข้อมูล
                  </button>
                  <button
                    onClick={handleShowData}
                    className="w-full sm:w-auto px-6 py-2 bg-blue-600 text-white rounded-md font-semibold shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150 order-1 sm:order-2"
                  >
                    แสดงข้อมูล
                  </button>
                </div>
                
              </div>
            </form>
          </div>
          
          {/* --- 2. การ์ดสำหรับแสดงผล --- */}
          <div className="w-full lg:w-1/2 bg-white p-6 sm:p-8 rounded-2xl shadow-xl">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 pb-3 border-b border-gray-300">
              ข้อมูลที่แสดงผล
            </h2>
            <div className="space-y-4">
              
              {/* ใช้ font-mono (monospace) เพื่อให้ตัวอักษร "-" เรียงกันสวยงาม */}
              
              <div className="flex justify-between items-start text-lg">
                <span className="font-medium text-gray-600 whitespace-nowrap">ชื่อ-สกุล:</span>
                <span className="text-gray-900 font-mono text-right break-all ml-4">
                  {displayedInfo.name}
                </span>
              </div>
              <div className="flex justify-between items-start text-lg">
                <span className="font-medium text-gray-600 whitespace-nowrap">อายุ:</span>
                <span className="text-gray-900 font-mono text-right break-all ml-4">
                  {displayedInfo.age}
                </span>
              </div>
              <div className="flex justify-between items-start text-lg">
                <span className="font-medium text-gray-600 whitespace-nowrap">เพศ:</span>
                <span className="text-gray-900 font-mono text-right break-all ml-4">
                  {displayedInfo.gender}
                </span>
              </div>
              <div className="flex justify-between items-start text-lg">
                <span className="font-medium text-gray-600 whitespace-nowrap">จังหวัด:</span>
                <span className="text-gray-900 font-mono text-right break-all ml-4">
                  {displayedInfo.province}
                </span>
              </div>
              
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
