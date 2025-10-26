import React, { useState } from 'react';
import { Accessibility, Biohazard, Construction } from 'lucide-react';
import { DiAndroid } from "react-icons/di";

// React components must be capitalized.
// We'll use 'App' as the main component.
export default function App() {
  // State hooks for form inputs
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [province, setProvince] = useState('');
  
   const handleShowProfileClick = (e) => {
    let profile = `ชื่อ-สกุล: ${name || "-"}\nอายุ: ${age || "-"}\nเพศ: ${gender || "-"}\nจังหวัด: ${province || "-"}`;
    setShowProfile(profile);
  }



  // Function to handle form submission (optional, but good practice)
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission
    console.log({
      name,
      age,
      gender,
      province
    });
    // You could show a success message here
  };

  return (
    <div className="bg-gray-50 min-h-screen p-4 sm:p-8 flex items-center justify-center font-sans">
      {/* We use a form tag for semantic HTML and handle submission
        with onSubmit.
        Added 'gap-4' for spacing between elements.
      */}
      <form 
        onSubmit={handleSubmit}
        className='w-full max-w-lg mx-auto bg-white border rounded-lg border-blue-500 p-6 sm:p-8 mt-10 sm:mt-20 shadow-2xl flex flex-col gap-4'
      >
        
        {/* Name Field */}
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="flex items-center gap-2 text-gray-700 font-medium">
            <Accessibility className='text-amber-500 h-5 w-5'/>
            ป้อนชื่อ-สกุล (Name)
          </label>
          <input 
            type="text" 
            id="name"
            className='border rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none' 
            // Corrected typo: 'alue' to 'value'
            value={name} 
            onChange={(e) => { setName(e.target.value) }}
            required
          />
        </div>

        {/* Age Field */}
        <div className="flex flex-col gap-2">
          <label htmlFor="age" className="flex items-center gap-2 text-gray-700 font-medium">
            <Biohazard className='text-blue-800 h-5 w-5'/>
            อายุ (Age)
          </label>
          <input 
            type="number" // Changed to 'number' for better validation
            id="age"
            className='border rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none' 
            value={age} 
            onChange={(e) => { setAge(e.target.value) }}
            required
          />
        </div>
        
        {/* Gender Field */}
        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-2 text-gray-700 font-medium">
            <DiAndroid className='text-green-600 h-6 w-6'/>
            เพศ (Gender)
          </label>
          {/* Added spacing and labels for better accessibility */}
          <div className='flex flex-wrap gap-x-4 gap-y-2 text-gray-600'>
            <label className="flex items-center gap-1 cursor-pointer">
              <input type='radio' onChange={(e) => { setGender(e.target.value) }} value="ชาย" name='sex' className="h-4 w-4"/>
              ชาย
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              <input type='radio' onChange={(e) => { setGender(e.target.value) }} value="หญิง" name='sex' className="h-4 w-4"/>
              หญิง
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              <input type='radio' onChange={(e) => { setGender(e.target.value) }} value="LGBTQ+" name='sex' className="h-4 w-4"/>
              LGBTQ+
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              {/* This 'email' value seems unusual, but kept as per original code */}
              <input type='radio' onChange={(e) => { setGender(e.target.value) }} value="email" name='sex' className="h-4 w-4"/>
              email
            </label>
          </div>
        </div>
        
        {/* Province Field */}
        <div className="flex flex-col gap-2">
          <label htmlFor="province" className="flex items-center gap-2 text-gray-700 font-medium">
            <Construction className='text-gray-600 h-5 w-5'/>
            จังหวัด (Province)
          </label>
          <select 
            id="province"
            value={province} 
            onChange={(e) => { setProvince(e.target.value) }} 
            name="province" 
            className='border rounded-md p-2 bg-white focus:ring-2 focus:ring-blue-400 focus:outline-none'
            required
          >
            <option value="">--------- กรุณาเลือกจังหวัด ---------</option>
            <option value="กรุงเทพมหานคร">กรุงเทพมหานคร</option>
            <option value="เชียงใหม่">เชียงใหม่</option>
            <option value="ภูเก็ต">ภูเก็ต</option>
            <option value="ขอนแก่น">ขอนแก่น</option>
            <option value="นครราชสีมา">นครราชสีมา</option>
          </select>
        </div>
        
        {/* Submit Button */}
        <button onClick={handleShowProfileClick}
          type="submit"
          className='bg-blue-600 text-white rounded-md px-4 py-2 mt-4 font-semibold hover:bg-blue-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2'
        >
          Submit
        </button>
        
        {/* This h1 tag seems like a test, kept it */}
        <h1 className="text-center text-gray-400 text-sm">
          !!!!!!
        </h1>
      </form>
    </div>
  );
}
