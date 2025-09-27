function Modal({onClose}) {
  return (
    <div className="modal-overlay">
        <div className="modal-content">
            <h2>Luvr muzeyi haqida</h2>
            <p>Luvr — jahondagi eng yirik muzeylardan. Parijdagi mashhur meʼmoriy yodgorlik — sobiq qirollik qarorgohi binosida joylashgan. 1791-yilda Inqilobiy Konvent dekreti bilan milliy badiiy muzey sifatida asos solingan va 1793-yil 8 noyabrdan omma uchun ochilgan. Louvre fondini sobiq qirollik toʻplami, shuningdek, monastir, cherkov va aslzoda oilalarning musodara qilingan toʻplamlari tashkil qildi; Napoleon yurishlarida qoʻlga kiritilgan, turli davlatlardan sotib olingan, koʻplab hadya qilingan sanʼat asarlari bilan boyib bordi. Muzey 6 boʻlimdan iborat: tasviriy va amaliy sanʼat, qaykaltaroshlik oʻrta asrlar, Uygʻonish davri, keyingi davr, Yunon va Rim yodgorliklari, Kad. Sharq yodgorliklari, Qad. Misr yodgorliklari. Bular orasida Sharq yodgorliklari dunyo boʻyicha muhim ahamiyatga ega; fransuz sanʼati ayniqsa, kartinalar galereyasi juda mukammal. Louvreda jahonga mashhur Mikelanjelo, Leonardo da Vinchi, Rafael, Titsian, Rembrandt, Rubens va boshqalar nodir sanʼat asarlari toʻplangan. Muzey ekspozitsiyasi xronologik tartibda va milliy maktablar tarzida, hadya etilgan yirik xususiy toʻplamlar alohida joylashtirilgan.</p>
            <button className="close" onClick={onClose}>Close Content</button>
        </div>
    </div>
  )
}

export default Modal