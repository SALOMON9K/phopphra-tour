
import React from 'react';
const places=[
['⛰️ Misty Mountain View','ชมทะเลหมอกยามเช้า / Sunrise sea of mist'],
['🌊 Hidden Waterfall','น้ำตกกลางป่า สดชื่น / Secret forest waterfall'],
['☕ Scenic Cafe','คาเฟ่วิวเขา ถ่ายรูปสวย / Mountain view cafe'],
['🏡 Local Culture','ชุมชน วิถีชีวิต อาหารพื้นบ้าน / Local lifestyle']
];
export default function App(){
return <>
<section className='hero'>
<h1 style={{fontSize:58,margin:'0 0 10px'}}>Misty Peaks of Phopphra</h1>
<p className='small'>Discover Nature, Culture & Hidden Beauty of Tak, Thailand</p>
<p style={{marginTop:25}}><a className='btn' href='#explore'>Explore Now</a></p>
</section>

<section className='wrap' id='explore'>
<h2>Top Attractions / จุดท่องเที่ยวเด่น</h2>
<div className='grid'>
{places.map(p=><div className='card' key={p[0]}><h3>{p[0]}</h3><p className='small'>{p[1]}</p></div>)}
</div>
</section>

<section className='wrap'>
<h2>Map / แผนที่</h2>
<iframe src='https://maps.google.com/maps?q=Phop%20Phra%20Tak&t=&z=10&ie=UTF8&iwloc=&output=embed'></iframe>
</section>

<section className='wrap'>
<h2>Why Visit?</h2>
<div className='grid'>
<div className='card'>🌿 Clean nature and cool weather</div>
<div className='card'>📸 Perfect for photos & content creators</div>
<div className='card'>🍜 Great local food and coffee spots</div>
<div className='card'>🚗 Easy road trip from Tak / Mae Sot</div>
</div>
</section>

<footer className='wrap small'>© 2026 Misty Peaks of Phopphra</footer>
</>
}
