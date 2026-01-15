/* config.template.js - FILE TEMPLATE
   App Electron sẽ replace 
*/
const WEDDING_CONFIG = {
  groomName: "Mạnh Hồng",
  brideName: "Hải Yến",

  weddingDate: "2026-01-28 11:00",
  location: "Trung tâm tiệc cưới trường Thanh Tra Chính Phủ (số 10, phố Đức Thắng, phường Đông Ngạc, TP. Hà Nội)",

  // link mở ngoài (mở app Google Maps trên điện thoại)
  mapUrl: "https://maps.app.goo.gl/ZEXrbiMmSa6F37kW9",

  // link embed hiển thị trực tiếp trong trang
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5148.069722888275!2d105.7771382!3d21.0767362!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31345533c2afa36b%3A0xb9fc4300e3356027!2zVHLGsOG7nW5nIEPDoW4gQuG7mSBUaGFuaCBUcmE!5e1!3m2!1svi!2s!4v1768462060014!5m2!1svi!2s",

  heroImage: "assets/hero.jpg",
  doorLeft: "assets/A.png",
  doorRight: "assets/B.png",

  music: "assets/Music.mp3",

  effectImage: "assets/effect.png",
  effectEnabled: true,

  videoUrl: "https://www.youtube.com/embed/FKgynAW_EZ4",

  gallery: [
    { src: "assets/g1.jpg" },
    { src: "assets/g2.jpg" },
    { src: "assets/g3.jpg" },
    { src: "assets/g4.jpg" },
    { src: "assets/g5.jpg" },
    { src: "assets/g6.jpg" },
    { src: "assets/g7.jpg" },
    { src: "assets/g8.jpg" },
    { src: "assets/g9.jpg" },
    { src: "assets/g10.jpg" }
  ],

  invitation: {
    groomSide: {
      avatar: "assets/g1.jpg",
      name: "Mạnh Hồng",
      address: "Địa chỉ: Thôn Đông Dũng, xã Đức Thịnh, tỉnh Hà Tĩnh"
    },
    brideSide: {
      avatar: "assets/g2.jpg",
      name: "Hải Yến",
      address: "Địa chỉ: Phố Triều, phường Đông Hoa Lư, tỉnh Ninh Bình"
    }
  },

  qr: [
    {
      src: "assets/QR01.jpg",
      title: "DAO MANH HONG",
      info: "Xin chân thành cảm ơn",
     },
    {
      src: "assets/QR02.jpg",
      title: "PHAM THI HAI YEN",
      info: "Xin chân thành cảm ơn"
    }
  ]
};
	