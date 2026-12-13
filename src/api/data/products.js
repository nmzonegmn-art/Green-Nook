const IMG = {
  p01: "https://media.base44.com/images/public/6b1b84c2967ad8054bf255d0/83b411caccdc6fb90eb939aca51a5893_generated_image.png",
  p02: "https://media.base44.com/images/public/6b1b84c2967ad8054bf255d0/0a96ee3b07cd14062d8cb953e9d972b3_generated_image.png",
  p03: "https://media.base44.com/images/public/6b1b84c2967ad8054bf255d0/5a2346f6d5de910bd442797bd0808202_generated_image.png",
  p04: "https://media.base44.com/images/public/6b1b84c2967ad8054bf255d0/edd26272944c13392343aab47513aba2_generated_image.png",
  p05: "https://media.base44.com/images/public/6b1b84c2967ad8054bf255d0/0af905b3d5f4e5e46114af9b69f69177_generated_image.png",
  p06: "https://media.base44.com/images/public/6b1b84c2967ad8054bf255d0/6247ef99dbeff99b2986c9aae28280c8_generated_image.png",
  p07: "https://media.base44.com/images/public/6b1b84c2967ad8054bf255d0/0c2a39daa709b2af16dc6d61f90e6b4b_generated_image.png",
  p08: "https://media.base44.com/images/public/6b1b84c2967ad8054bf255d0/2d36dd92cb65e70b87950a4e5bbd01f1_generated_image.png",
  p09: "https://media.base44.com/images/public/6b1b84c2967ad8054bf255d0/33dc60139011356d7344b319a16396c2_generated_image.png",
  p10: "https://media.base44.com/images/public/6b1b84c2967ad8054bf255d0/6803f90147026fcffd59e0ec908ac441_generated_image.png",
  p11: "https://media.base44.com/images/public/6b1b84c2967ad8054bf255d0/28a79d37a1f82d994938d086a21db061_generated_image.png",
  p12: "https://media.base44.com/images/public/6b1b84c2967ad8054bf255d0/be7eca7c75dcc9a4f6b437a4191ee196_generated_image.png",
  p13: "https://media.base44.com/images/public/6b1b84c2967ad8054bf255d0/6247ef99dbeff99b2986c9aae28280c8_generated_image.png",
  p14: "https://media.base44.com/images/public/6b1b84c2967ad8054bf255d0/edd26272944c13392343aab47513aba2_generated_image.png",
  p15: "https://images.unsplash.com/photo-1604762512566-f0be0fd668ff?auto=format&fit=crop&w=900&q=85",
  p16: "https://images.unsplash.com/photo-1613372978247-de50228e8033?auto=format&fit=crop&w=900&q=85",
  p17: "https://media.base44.com/images/public/6b1b84c2967ad8054bf255d0/2d36dd92cb65e70b87950a4e5bbd01f1_generated_image.png",
  p18: "https://media.base44.com/images/public/6b1b84c2967ad8054bf255d0/0c2a39daa709b2af16dc6d61f90e6b4b_generated_image.png",
  p19: "https://images.unsplash.com/photo-1604762512566-f0be0fd668ff?auto=format&fit=crop&w=900&q=85",
  p20: "https://images.unsplash.com/photo-1613372978247-de50228e8033?auto=format&fit=crop&w=900&q=85",
};

export const HERO_IMAGE =
  "https://media.base44.com/images/public/6b1b84c2967ad8054bf255d0/a51498ad984197fb1161cd72a8348c3c_generated_image.png";
export const STUDIO_IMAGE =
  "https://media.base44.com/images/public/6b1b84c2967ad8054bf255d0/097688b5886fd7b92390b94b08291531_generated_image.png";
export const DESK_IMAGE =
  "https://media.base44.com/images/public/6b1b84c2967ad8054bf255d0/c747e2f1e38d0d446f765ff5f0295e9e_generated_image.png";
export const LOWLIGHT_IMAGE =
  "https://media.base44.com/images/public/6b1b84c2967ad8054bf255d0/8c2126204526a335b81d61af527ed960_generated_image.png";
export const WATERING_IMAGE =
  "https://media.base44.com/images/public/6b1b84c2967ad8054bf255d0/5207cda51949c0017fa7cb677e4e7b15_generated_image.png";

export const CATEGORIES = [
  { id: "all", label: "ทั้งหมด", labelEn: "All items" },
  { id: "plant", label: "ต้นไม้", labelEn: "Plants" },
  { id: "pot", label: "กระถางและอุปกรณ์", labelEn: "Pots & supplies" },
  { id: "kit", label: "Plant Kit", labelEn: "Plant Kits" },
];

export const LIGHT_OPTIONS = [
  { id: "low", label: "แสงน้อย", labelEn: "Low light" },
  { id: "mid", label: "ปานกลาง", labelEn: "Medium" },
  { id: "high", label: "แสงเยอะ", labelEn: "Bright" },
];

export const DIFFICULTY_OPTIONS = [
  { id: "easy-plus", label: "ง่ายมาก", labelEn: "Very easy" },
  { id: "easy", label: "ง่าย", labelEn: "Easy" },
  { id: "medium", label: "ปานกลาง", labelEn: "Medium" },
];

export const DIFFICULTY_LABEL = {
  "easy-plus": "ง่ายมาก",
  easy: "ง่าย",
  medium: "ปานกลาง",
};

export const DIFFICULTY_LABEL_EN = {
  "easy-plus": "Very easy",
  easy: "Easy",
  medium: "Medium",
};

export const LIGHT_LABEL = {
  low: "แสงน้อย",
  mid: "แสงปานกลาง",
  high: "แสงเยอะ",
};

export const LIGHT_LABEL_EN = {
  low: "Low light",
  mid: "Medium light",
  high: "Bright light",
};

export const products = [
  {
    id: "p01",
    nameTh: "ลิ้นมังกร",
    nameEn: "Snake Plant",
    category: "plant",
    price: 290,
    difficulty: "easy-plus",
    light: ["low", "mid", "high"],
    water: "ทุก 2–3 สัปดาห์",
    waterEn: "Every 2–3 weeks",
    petSafe: false,
    height: "สูงประมาณ 35 ซม.",
    heightEn: "About 35 cm tall",
    potSize: "กระถางพลาสติกสีขาว 12 ซม.",
    potSizeEn: "White plastic pot, 12 cm",
    description:
      "ใบตั้งตรงลายเขียวสลับเหลือง วางหัวเตียงหรือมุมแคบก็ดูเรียบร้อย ทนทั้งห้องแอร์และห้องที่แสงไม่ค่อยเข้า รดน้ำน้อยแต่ต้องระวังไม่ให้ดินแฉะ",
    descriptionEn:
      "Upright leaves banded in green and yellow. Neat beside a bed or in a narrow corner, and it copes with air-conditioning and rooms that get little light. Water rarely, and never leave the soil soggy.",
    reason: "ทนแสงได้ทุกระดับ รดน้ำสองสามสัปดาห์ครั้ง",
    reasonEn: "Happy at any light level and needs water only every few weeks.",
    images: [IMG.p01],
    bestseller: true,
  },
  {
    id: "p02",
    nameTh: "พลูด่าง",
    nameEn: "Golden Pothos",
    category: "plant",
    price: 190,
    difficulty: "easy-plus",
    light: ["low", "mid"],
    water: "สัปดาห์ละครั้ง เมื่อดินแห้ง",
    waterEn: "Weekly, once the soil is dry",
    petSafe: false,
    height: "เถายาวประมาณ 30 ซม.",
    heightEn: "Vines about 30 cm long",
    potSize: "กระถางพลาสติกสีขาว 12 ซม.",
    potSizeEn: "White plastic pot, 12 cm",
    description:
      "เถาเลื้อยสวย วางบนชั้นหรือโต๊ะทำงานแล้วปล่อยให้ห้อยลงมาก็เข้ากับห้องมินิมอล เลี้ยงง่ายมากจนเป็นต้นไม้เริ่มต้นยอดนิยม รอให้ดินแห้งก่อนรดทุกครั้ง",
    descriptionEn:
      "A pretty trailing vine: put it on a shelf or desk and let it spill over the edge in a minimal room. It is one of the easiest plants going, so it is the classic first plant. Let the soil dry before every watering.",
    reason: "เลี้ยงง่าย อยู่ได้ทั้งห้องแอร์และมุมอับแสง",
    reasonEn: "Easy to grow and happy in air-conditioning or a dim corner.",
    images: [IMG.p02],
    bestseller: true,
  },
  {
    id: "p03",
    nameTh: "ซีซีแซท",
    nameEn: "ZZ Plant",
    category: "plant",
    price: 390,
    difficulty: "easy-plus",
    light: ["low"],
    water: "ทุก 2–3 สัปดาห์",
    waterEn: "Every 2–3 weeks",
    petSafe: false,
    height: "สูงประมาณ 40 ซม.",
    heightEn: "About 40 cm tall",
    potSize: "กระถางพลาสติกสีขาว 14 ซม.",
    potSizeEn: "White plastic pot, 14 cm",
    description:
      "ใบมันวาวสีเขียวเข้ม อยู่ได้ในห้องที่แทบไม่มีแสงธรรมชาติ เหมาะกับห้องนอนที่ปิดม่านหรือห้องทำงานในคอนโด อย่ารดน้ำบ่อยเพราะรากเก็บน้ำได้ดี",
    descriptionEn:
      "Glossy, deep green leaves that cope with rooms with almost no natural light. Ideal for a bedroom with the curtains closed or a condo workspace. Do not water often; the roots store water well.",
    reason: "ต้นไม้สำหรับห้องที่แทบไม่มีแสง",
    reasonEn: "The plant for rooms with almost no light.",
    images: [IMG.p03],
    bestseller: true,
  },
  {
    id: "p04",
    nameTh: "เฟิร์นบอสตัน",
    nameEn: "Boston Fern",
    category: "plant",
    price: 250,
    difficulty: "medium",
    light: ["mid"],
    water: "2–3 ครั้ง/สัปดาห์ ชอบความชื้น",
    waterEn: "2–3 times a week, likes humidity",
    petSafe: true,
    height: "สูงประมาณ 30 ซม.",
    heightEn: "About 30 cm tall",
    potSize: "กระถางพลาสติกสีขาว 14 ซม.",
    potSizeEn: "White plastic pot, 14 cm",
    description:
      "ใบฟูเป็นกระจุกสีเขียวอ่อน ให้ความรู้สึกสดชื่นเหมือนยกสวนเล็ก ๆ เข้ามาไว้ในห้อง ชอบแดดอ้อมและความชื้น จึงควรวางใกล้หน้าต่างที่มีแสงนุ่ม",
    descriptionEn:
      "Fluffy clusters of pale green fronds that feel like bringing a little garden indoors. It likes indirect light and humidity, so place it near a window with soft light.",
    reason: "ปลอดภัยกับสัตว์เลี้ยง และชอบแสงอ้อม",
    reasonEn: "Pet-safe, and it loves soft indirect light.",
    images: [IMG.p04],
    bestseller: false,
  },
  {
    id: "p05",
    nameTh: "ยางอินเดียใบแดง",
    nameEn: "Burgundy Rubber Plant",
    category: "plant",
    price: 450,
    difficulty: "easy",
    light: ["mid", "high"],
    water: "สัปดาห์ละครั้ง",
    waterEn: "Once a week",
    petSafe: false,
    height: "สูงประมาณ 50 ซม.",
    heightEn: "About 50 cm tall",
    potSize: "กระถางพลาสติกสีขาว 16 ซม.",
    potSizeEn: "White plastic pot, 16 cm",
    description:
      "ใบใหญ่สีแดงเข้มเกือบดำ เป็นจุดเด่นให้มุมห้องทันที ชอบแสงสว่างแต่ไม่ควรโดนแดดตรงนาน ๆ เช็ดใบด้วยผ้าหมาด ๆ บ้างใบจะเงาสวย",
    descriptionEn:
      "Big, near-black burgundy leaves that anchor a corner instantly. It likes bright light but not hours of direct sun; wipe the leaves with a damp cloth now and then to keep them glossy.",
    reason: "ชอบแสงสว่าง ใบสีเข้มเด่นในห้องโทนครีม",
    reasonEn: "A bright-light plant whose dark leaves stand out in cream rooms.",
    images: [IMG.p05],
    bestseller: false,
  },
  {
    id: "p06",
    nameTh: "ไทรใบสัก",
    nameEn: "Fiddle-leaf Fig",
    category: "plant",
    price: 590,
    difficulty: "medium",
    light: ["high"],
    water: "สัปดาห์ละครั้ง ไม่ให้น้ำขัง",
    waterEn: "Weekly, never let water sit",
    petSafe: false,
    height: "สูงประมาณ 70 ซม.",
    heightEn: "About 70 cm tall",
    potSize: "กระถางพลาสติกสีขาว 18 ซม.",
    potSizeEn: "White plastic pot, 18 cm",
    description:
      "ต้นสูงทรงสวยสำหรับมุมริมหน้าต่างหรือระเบียงที่มีแดดรำไร ต้องการแสงเยอะและไม่ชอบย้ายที่บ่อย ตรวจน้ำในจานรองก่อนรดทุกครั้ง",
    descriptionEn:
      "A tall, shapely tree for a bright window or a balcony with dappled sun. It wants plenty of light and dislikes being moved around; check the saucer before each watering.",
    reason: "ต้องการแสงเยอะ เหมาะกับริมหน้าต่าง",
    reasonEn: "Needs plenty of light; best right by a window.",
    images: [IMG.p06],
    bestseller: false,
  },
  {
    id: "p07",
    nameTh: "กระถางเซรามิกขาวด้าน",
    nameEn: "Matte Ceramic Pot",
    category: "pot",
    price: 220,
    difficulty: null,
    light: [],
    water: "",
    waterEn: "",
    petSafe: null,
    height: "ขนาด 14 ซม.",
    heightEn: "14 cm",
    potSize: "เซรามิกผิวด้าน สีขาวนวล",
    potSizeEn: "Matte ceramic, off-white",
    description:
      "กระถางเซรามิกผิวด้านสีขาวนวล ขอบเรียบ ใส่ต้นไม้ได้ทั้งแบบมีกระถางในหรือปลูกลงดิน รองจานไว้กันน้ำเลอะโต๊ะ",
    descriptionEn:
      "A soft white matte ceramic pot with a clean rim. Use it with a nursery pot inside or plant straight into it, and keep a saucer underneath.",
    reason: "",
    reasonEn: "",
    images: [IMG.p07],
    bestseller: false,
  },
  {
    id: "p08",
    nameTh: "กระถางปูนเปลือยทรงกลม",
    nameEn: "Round Concrete Pot",
    category: "pot",
    price: 180,
    difficulty: null,
    light: [],
    water: "",
    waterEn: "",
    petSafe: null,
    height: "ขนาด 13 ซม.",
    heightEn: "13 cm",
    potSize: "ปูนเปลือย ทรงกลม สีเทาธรรมชาติ",
    potSizeEn: "Bare concrete, natural grey",
    description:
      "ปูนเปลือยทรงกลมให้ผิวสัมผัสดิบ ๆ เนื้อหนา ถ่วงน้ำหนักดี วางบนโต๊ะแล้วไม่ล้มง่าย เข้ากับห้องโทนครีมและไม้ธรรมชาติ",
    descriptionEn:
      "A round bare-concrete pot with a raw, thick-walled feel and enough weight to stay put on a desk. It pairs well with cream and natural wood.",
    reason: "",
    reasonEn: "",
    images: [IMG.p08],
    bestseller: false,
  },
  {
    id: "p09",
    nameTh: "ดินปลูกสูตรห้องเล็ก 2 ลิตร",
    nameEn: "Indoor Potting Mix 2L",
    category: "pot",
    price: 99,
    difficulty: null,
    light: [],
    water: "",
    waterEn: "",
    petSafe: null,
    height: "บรรจุ 2 ลิตร",
    heightEn: "2 litre bag",
    potSize: "ถุงคราฟต์ ปากถุงมีซิปรีซีล",
    potSizeEn: "Kraft bag with a resealable zip",
    description:
      "ดินปลูกผสมมะพร้าวสับและเพอร์ไลต์ให้โปร่ง ระบายน้ำดี เหมาะกับการย้ายต้นไม้ในกระถางเล็ก ปริมาณ 2 ลิตร ใช้กับกระถาง 12–14 ซม. ได้ประมาณสองกระถาง",
    descriptionEn:
      "A light mix of coco chips and perlite that drains well, made for repotting small plants. Two litres fills roughly two 12–14 cm pots.",
    reason: "",
    reasonEn: "",
    images: [IMG.p09],
    bestseller: false,
  },
  {
    id: "p10",
    nameTh: 'Plant Kit "มุมทำงาน"',
    nameEn: 'Plant Kit "Desk Corner"',
    category: "kit",
    price: 449,
    difficulty: "easy-plus",
    light: ["low", "mid"],
    water: "สัปดาห์ละครั้ง เมื่อดินแห้ง",
    waterEn: "Weekly, once the soil is dry",
    petSafe: false,
    height: "สูงประมาณ 25 ซม.",
    heightEn: "About 25 cm tall",
    potSize: "เซรามิกขาว 12 ซม.",
    potSizeEn: "White ceramic, 12 cm",
    description:
      "ชุดพร้อมวางสำหรับโต๊ะทำงาน ประกอบด้วยพลูด่าง กระถางเซรามิกขาว และดินปลูก 2 ลิตร ไม่ต้องหาอุปกรณ์เพิ่ม แกะกล่องแล้วจัดได้เลย",
    descriptionEn:
      "A ready-to-place set for your desk: a golden pothos, a white ceramic pot and a 2 litre bag of potting mix. Nothing else to buy, just unbox and arrange.",
    reason: "ครบชุดสำหรับมุมทำงาน เลี้ยงง่าย",
    reasonEn: "A complete set for a desk corner, easy to grow.",
    images: [IMG.p10],
    bestseller: true,
    kitItems: ["พลูด่าง (p02)", "กระถางเซรามิกขาว 12 ซม.", "ดินปลูก 2 ลิตร"],
    kitItemsEn: ["Golden Pothos (p02)", "White ceramic pot, 12 cm", "Potting mix, 2 litres"],
  },
  {
    id: "p11",
    nameTh: 'Plant Kit "หัวเตียง"',
    nameEn: 'Plant Kit "Bedside"',
    category: "kit",
    price: 549,
    difficulty: "easy-plus",
    light: ["low", "mid", "high"],
    water: "ทุก 2–3 สัปดาห์",
    waterEn: "Every 2–3 weeks",
    petSafe: false,
    height: "สูงประมาณ 35 ซม.",
    heightEn: "About 35 cm tall",
    potSize: "เซรามิกขาว 14 ซม.",
    potSizeEn: "White ceramic, 14 cm",
    description:
      "ชุดสำหรับวางข้างหัวเตียง ประกอบด้วยลิ้นมังกร กระถางเซรามิกขาว และดินปลูก 2 ลิตร ต้นไม้ที่ทนแสงน้อยและไม่ต้องรดบ่อย เหมาะกับห้องนอนที่เปิดแอร์ทุกคืน",
    descriptionEn:
      "A set for the bedside: a snake plant, a white ceramic pot and 2 litres of potting mix. Low light and rare watering, made for a bedroom with the air-conditioning on every night.",
    reason: "ทนแสงน้อย รดน้ำน้อย เหมาะกับห้องนอน",
    reasonEn: "Low light, little water, made for bedrooms.",
    images: [IMG.p11],
    bestseller: false,
    kitItems: ["ลิ้นมังกร (p01)", "กระถางเซรามิกขาว 14 ซม.", "ดินปลูก 2 ลิตร"],
    kitItemsEn: ["Snake Plant (p01)", "White ceramic pot, 14 cm", "Potting mix, 2 litres"],
  },
  {
    id: "p12",
    nameTh: 'Plant Kit "ห้องไม่มีแสง"',
    nameEn: 'Plant Kit "No Light"',
    category: "kit",
    price: 599,
    difficulty: "easy-plus",
    light: ["low"],
    water: "ทุก 2–3 สัปดาห์",
    waterEn: "Every 2–3 weeks",
    petSafe: false,
    height: "สูงประมาณ 40 ซม.",
    heightEn: "About 40 cm tall",
    potSize: "เซรามิกขาว 14 ซม.",
    potSizeEn: "White ceramic, 14 cm",
    description:
      "สำหรับห้องที่ไม่มีหน้าต่างหรือแสงเข้าแทบทั้งวัน ประกอบด้วยซีซีแซท กระถางเซรามิกขาว และดินปลูก 2 ลิตร ทนอยู่ได้แม้มุมที่มืดที่สุดในคอนโด",
    descriptionEn:
      "For rooms with no window or hardly any daylight: a ZZ plant, a white ceramic pot and 2 litres of potting mix. It copes even with the darkest corner of a condo.",
    reason: "สำหรับห้องที่แทบไม่มีแสงธรรมชาติ",
    reasonEn: "For rooms with almost no natural light.",
    images: [IMG.p12],
    bestseller: false,
    kitItems: ["ซีซีแซท (p03)", "กระถางเซรามิกขาว 14 ซม.", "ดินปลูก 2 ลิตร"],
    kitItemsEn: ["ZZ Plant (p03)", "White ceramic pot, 14 cm", "Potting mix, 2 litres"],
  },
  {
    id: "p13",
    nameTh: "ไทรใบสักต้นใหญ่",
    nameEn: "Large Fiddle-leaf Fig",
    category: "plant",
    price: 790,
    difficulty: "medium",
    light: ["high"],
    water: "สัปดาห์ละครั้ง เมื่อดินเริ่มแห้ง",
    waterEn: "Weekly, once the soil starts to dry",
    petSafe: false,
    height: "สูงประมาณ 90 ซม.",
    heightEn: "About 90 cm tall",
    potSize: "กระถางพลาสติกสีขาว 22 ซม.",
    potSizeEn: "White plastic pot, 22 cm",
    description:
      "ไทรใบสักทรงสูงสำหรับเติมพื้นที่ว่างข้างหน้าต่าง ใบใหญ่ช่วยสร้างจุดเด่นในห้องที่มีแสงสว่าง รดน้ำเมื่อหน้าดินเริ่มแห้งและวางให้พ้นสัตว์เลี้ยง",
    descriptionEn:
      "A taller fiddle-leaf fig for an open spot beside a bright window. Its large leaves make a clear statement; water when the surface starts to dry and keep it away from pets.",
    reason: "ต้นทรงสูง เหมาะกับมุมที่มีแสงสว่าง",
    reasonEn: "A taller statement plant for a bright corner.",
    images: [IMG.p13],
    bestseller: false,
  },
  {
    id: "p14",
    nameTh: "เฟิร์นบอสตันพุ่มใหญ่",
    nameEn: "Large Boston Fern",
    category: "plant",
    price: 360,
    difficulty: "medium",
    light: ["mid"],
    water: "2–3 ครั้ง/สัปดาห์ ชอบความชื้น",
    waterEn: "2–3 times a week, likes humidity",
    petSafe: true,
    height: "สูงประมาณ 40 ซม.",
    heightEn: "About 40 cm tall",
    potSize: "กระถางพลาสติกสีขาว 16 ซม.",
    potSizeEn: "White plastic pot, 16 cm",
    description:
      "เฟิร์นบอสตันพุ่มแน่นสำหรับวางบนโต๊ะหรือชั้นที่มีแสงอ้อม ชอบความชื้นและปลอดภัยกับแมวและสุนัข ควรรดน้ำสม่ำเสมอโดยไม่ให้น้ำขัง",
    descriptionEn:
      "A fuller Boston fern for a shelf or table with indirect light. It enjoys humidity and is pet-safe; water regularly without leaving it in standing water.",
    reason: "พุ่มใหญ่ ชอบความชื้นและปลอดภัยกับสัตว์เลี้ยง",
    reasonEn: "A fuller, humidity-loving plant that is pet-safe.",
    images: [IMG.p14],
    bestseller: false,
  },
  {
    id: "p15",
    nameTh: "หมากเหลือง",
    nameEn: "Areca Palm",
    category: "plant",
    price: 420,
    difficulty: "medium",
    light: ["mid", "high", "direct"],
    water: "สัปดาห์ละครั้ง รักษาดินให้ชื้นเล็กน้อย",
    waterEn: "Weekly, keeping the soil lightly moist",
    petSafe: true,
    height: "สูงประมาณ 45 ซม.",
    heightEn: "About 45 cm tall",
    potSize: "กระถางพลาสติกสีขาว 16 ซม.",
    potSizeEn: "White plastic pot, 16 cm",
    description:
      "ใบเรียวยาวแผ่ออกเป็นพุ่มโปร่ง ชอบมุมสว่างและดินชื้นสม่ำเสมอ เป็นตัวเลือกที่ปลอดภัยกับแมวและสุนัขเมื่อวางในตำแหน่งที่เหมาะสม",
    descriptionEn:
      "A light, feathery palm for a bright corner with evenly moist soil. A pet-safe choice for cats and dogs when placed in a suitable spot.",
    reason: "ใบพุ่มโปร่งและปลอดภัยกับสัตว์เลี้ยง",
    reasonEn: "Airy foliage and safe around pets.",
    images: [IMG.p15],
    bestseller: false,
  },
  {
    id: "p16",
    nameTh: "ว่านหางจระเข้",
    nameEn: "Aloe Vera",
    category: "plant",
    price: 240,
    difficulty: "easy-plus",
    light: ["high", "direct"],
    water: "ทุก 2–3 สัปดาห์ ปล่อยดินให้แห้งก่อน",
    waterEn: "Every 2–3 weeks, letting the soil dry first",
    petSafe: false,
    height: "สูงประมาณ 20 ซม.",
    heightEn: "About 20 cm tall",
    potSize: "กระถางพลาสติกสีขาว 12 ซม.",
    potSizeEn: "White plastic pot, 12 cm",
    description:
      "ทรงกะทัดรัด ใบอวบน้ำ เหมาะกับขอบหน้าต่างที่มีแดดและคนที่ไม่อยากรดน้ำบ่อย ระวังอย่าให้น้ำขังและวางให้พ้นสัตว์เลี้ยง",
    descriptionEn:
      "A compact, sculptural succulent for a sunny sill and infrequent watering. Avoid soggy soil and keep it out of reach of pets.",
    reason: "ชอบแสงเยอะและรดน้ำน้อย",
    reasonEn: "Loves bright light and needs little watering.",
    images: [IMG.p16],
    bestseller: false,
  },
  {
    id: "p17",
    nameTh: "กระถางปูนเปลือยทรงกลมไซซ์ใหญ่",
    nameEn: "Large Round Concrete Pot",
    category: "pot",
    price: 230,
    difficulty: null,
    light: [],
    water: "",
    waterEn: "",
    petSafe: null,
    height: "ขนาด 15 ซม.",
    heightEn: "15 cm",
    potSize: "ปูนเปลือย ทรงกลม สีเทาธรรมชาติ",
    potSizeEn: "Natural grey round concrete",
    description:
      "กระถางปูนเปลือยทรงกลมขนาดใหญ่ขึ้น ผิวสีเทาธรรมชาติและเนื้อหนา วางบนโต๊ะได้มั่นคง เหมาะกับต้นไม้กระถาง 15 ซม.",
    descriptionEn:
      "A larger round concrete pot with a natural grey finish and sturdy weight, sized for plants in a 15 cm nursery pot.",
    reason: "",
    reasonEn: "",
    images: [IMG.p17],
    bestseller: false,
  },
  {
    id: "p18",
    nameTh: "กระถางเซรามิกขาวพร้อมจานรอง",
    nameEn: "Matte Ceramic Pot with Saucer",
    category: "pot",
    price: 290,
    difficulty: null,
    light: [],
    water: "",
    waterEn: "",
    petSafe: null,
    height: "ขนาด 16 ซม.",
    heightEn: "16 cm",
    potSize: "เซรามิกผิวด้าน สีขาวนวล พร้อมจานรอง",
    potSizeEn: "Matte off-white ceramic with saucer",
    description:
      "กระถางเซรามิกผิวด้านสีขาวนวลขนาดใหญ่ขึ้น พร้อมจานรองสำหรับกันน้ำเลอะโต๊ะ เหมาะกับต้นไม้ใบเขียวและห้องโทนมินิมอล",
    descriptionEn:
      "A larger matte off-white ceramic pot with a matching saucer to protect surfaces, suited to leafy plants and minimal rooms.",
    reason: "",
    reasonEn: "",
    images: [IMG.p18],
    bestseller: false,
  },
  {
    id: "p19",
    nameTh: 'Plant Kit "มุมปลอดภัย"',
    nameEn: 'Plant Kit "Pet-Friendly Corner"',
    category: "kit",
    price: 699,
    difficulty: "medium",
    light: ["mid", "high", "direct"],
    water: "สัปดาห์ละครั้ง รักษาดินให้ชื้นเล็กน้อย",
    waterEn: "Weekly, keeping the soil lightly moist",
    petSafe: true,
    height: "สูงประมาณ 45 ซม.",
    heightEn: "About 45 cm tall",
    potSize: "กระถางเซรามิกขาว 16 ซม.",
    potSizeEn: "White ceramic pot, 16 cm",
    description:
      "ชุดเริ่มต้นพร้อมหมากเหลือง กระถางเซรามิก และดินปลูก เหมาะกับมุมสว่างและบ้านที่มีแมวหรือสุนัข",
    descriptionEn:
      "A starter set with an areca palm, a ceramic pot and potting mix, made for a bright corner and homes with cats or dogs.",
    reason: "ชุดเริ่มต้นปลอดภัยกับสัตว์เลี้ยง",
    reasonEn: "A ready-to-grow starter set that is pet-safe.",
    images: [IMG.p19],
    bestseller: false,
    kitItems: ["หมากเหลือง (p15)", "กระถางเซรามิกขาว 16 ซม.", "ดินปลูก 2 ลิตร"],
    kitItemsEn: ["Areca Palm (p15)", "White ceramic pot, 16 cm", "Potting mix, 2 litres"],
  },
  {
    id: "p20",
    nameTh: 'Plant Kit "ขอบหน้าต่าง"',
    nameEn: 'Plant Kit "Sunny Sill"',
    category: "kit",
    price: 499,
    difficulty: "easy-plus",
    light: ["high", "direct"],
    water: "ทุก 2–3 สัปดาห์ ปล่อยดินให้แห้งก่อน",
    waterEn: "Every 2–3 weeks, letting the soil dry first",
    petSafe: false,
    height: "สูงประมาณ 20 ซม.",
    heightEn: "About 20 cm tall",
    potSize: "กระถางเซรามิกสีขาว 12 ซม.",
    potSizeEn: "White ceramic pot, 12 cm",
    description:
      "ชุดว่านหางจระเข้พร้อมกระถางสีขาวและดินระบายน้ำดี จัดวางได้ทันทีบนขอบหน้าต่างที่มีแสงเยอะ",
    descriptionEn:
      "An aloe vera with a white pot and quick-draining mix, ready to place on a bright windowsill.",
    reason: "ชุดต้นไม้สำหรับมุมแดดและคนไม่ค่อยมีเวลา",
    reasonEn: "A sunny-sill set for people who prefer low-maintenance plants.",
    images: [IMG.p20],
    bestseller: false,
    kitItems: ["ว่านหางจระเข้ (p16)", "กระถางเซรามิกขาว 12 ซม.", "ดินปลูก 2 ลิตร"],
    kitItemsEn: ["Aloe Vera (p16)", "White ceramic pot, 12 cm", "Potting mix, 2 litres"],
  },
];

export const getProduct = (id) => products.find((p) => p.id === id);

export const bestsellers = () => products.filter((p) => p.bestseller);

export const relatedProducts = (product) => {
  if (!product) return [];
  const sameCategory = products.filter((p) => p.id !== product.id && p.category === product.category);
  const kits = products.filter(
    (p) => p.id !== product.id && p.category === "kit" && p.light.some((l) => product.light.includes(l))
  );
  return [...sameCategory, ...kits].slice(0, 3);
};

export const formatPrice = (value, lang = "th") =>
  lang === "en"
    ? `฿${Number(value).toLocaleString("en-US")}`
    : `${Number(value).toLocaleString("th-TH")} บาท`;

export const PLANT_PRODUCTS = products.filter((p) => p.category === "plant");

/* ---------- เงื่อนไขร้าน ---------- */
export const SHIPPING_FEE = 50;
export const FREE_SHIPPING_MIN = 700;
export const DISCOUNT_CODE = "NOOK10";
export const DISCOUNT_RATE = 0.1;

export const calcDiscount = (items, code) => {
  if (code.trim().toUpperCase() !== DISCOUNT_CODE) return 0;
  const kitTotal = items
    .filter((line) => line.product.category === "kit")
    .reduce((sum, line) => sum + line.product.price * line.qty, 0);
  return Math.round(kitTotal * DISCOUNT_RATE);
};