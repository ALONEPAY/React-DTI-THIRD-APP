import React, { useState } from 'react';

export default function PageE() {
  const [money, setMoney] = useState('');
  const [person, setPerson] = useState('');
  const [moneyS, setMoneyS] = useState('');

  const handlePersonChange = (e) => {
    setPerson(e.target.value);
  };

  const handleMoneyChange = (e) => {
    setMoney(e.target.value);
  };

  const handleMoneyShareClick = () => {
    if (money === '' || person === '') {
      alert('กรุณาป้อนข้อมูลให้ครบถ้วน');
      return;
    }

    if (parseFloat(person) === 0) {
      alert('กรุณาป้อนจำนวนคนใหม่ (ห้ามเป็น 0)');
      return;
    }

    let result = parseFloat(money) / parseFloat(person);
    // ✅ แก้ตำแหน่งวงเล็บ toLocaleString ให้ถูก
    setMoneyS(result.toLocaleString("th-TH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }));
  };

  const handleClear = () => {
    setMoney('');
    setPerson('');
    setMoneyS('');
    alert('ล้างข้อมูลสำเร็จ ✅');
  };

  return (
    <div className='w-8/12 mx-auto border rounded border-blue-500 p-5 mt-20 shadow-2xl flex flex-col'>
      <h1 className='mx-auto text-2xl font-bold mb-5 text-blue-700'>Money Share</h1>

      <label htmlFor="money" className='mt-5'>ป้อนเงิน</label>
      <input
        id="money"
        type="number"
        className='border rounded p-2'
        value={money}
        onChange={handleMoneyChange}
      />

      <label htmlFor="person" className='mt-5'>ป้อนคน</label>
      <input
        id="person"
        type="number"
        className='border rounded p-2'
        value={person}
        onChange={handlePersonChange}
      />

      <button
        onClick={handleMoneyShareClick}
        className='p-2 bg-amber-700 mt-5 rounded-2xl text-amber-50'
      >
        click
      </button>

      <button
        onClick={handleClear}
        className='p-2 bg-red-500 mt-5 rounded-2xl text-amber-50'
      >
        here
      </button>

      <h1 className='mx-auto text-5xl font-bold mt-5 text-green-500'>
        {moneyS || '0.00'}
      </h1>
    </div>
  );
}
