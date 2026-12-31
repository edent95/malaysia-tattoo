// Artists and studios shown on /artists/. Every fact here comes from a public page listed in `src`; nothing is guessed.
// checked: true only after all seven rules were checked. Until then the card says "public info, not checked".
// work: real pieces, never copied into this repo. img = the studio's own site, shown from there; ig = account/post, shown with Instagram's own embed; h = height of its photo when 326px wide, so the card can crop to the photo alone.
// A post that Instagram will not embed means the owner turned embedding off: do not use it. styles on a piece are our own reading of the picture.
// draft = a profile page that still has blanks: published with noindex so it can be sent to the artist, not linked from the lists. Rename to page once it is filled in.
// styles use the family slugs: the card lights one small drawing for each. price: [zh, en] exactly as published, or null.
export const CITIES = [
  { slug: 'kuala-lumpur', name: ['吉隆坡与巴生谷', 'Kuala Lumpur & Klang Valley'], short: ['吉隆坡', 'KL'] },
  { slug: 'penang', name: ['槟城', 'Penang'], short: ['槟城', 'Penang'] },
];
export const READ = '2026-12-31';
const TM = 'https://tattoomalaysia.com/tattoo-shops-malaysia/', DV = 'https://my.dailyvanity.com/beauty-reviews/tattoo-price-malaysia/', SAYS = 'https://says.com/my/lifestyle/tattoo-parlours-klang-valley', BURO = 'https://www.buro247.my/beauty/buro-loves/fine-line-tattoos-in-kl.html';
const ig = (n) => `https://www.instagram.com/${n}/`;
export const ARTISTS = [
  { name: 'Nick Tattoo Studio', city: 'kuala-lumpur', area: 'Pandan Perdana', styles: ['fine-line', 'oriental'], says: ['细线、花卉、Brushwork、Freehand', 'Fine line, floral, brushwork, freehand'], url: 'https://nick.tattoo/', price: null, src: ['https://nick.tattoo/'], draft: 'nick',
    work: [{ img: 'https://nick.tattoo/assets/work/peony-leg.jpg', styles: ['fine-line'], alt: ['牡丹，腿', 'Peonies, leg'] },
      { img: 'https://nick.tattoo/assets/work/brush-arm.jpg', styles: ['oriental'], alt: ['抽象笔触，手臂', 'Abstract brushwork, arm'] }] },
  { name: 'Yang Lee Tattoo', city: 'kuala-lumpur', area: 'SS2, Petaling Jaya', styles: ['oriental', 'western-traditional', 'black-and-grey', 'colour', 'fine-line'], says: ['日式、Old school、黑灰、全彩、细线', 'Japanese, old school, black and grey, full colour, fine line'], url: 'https://www.yangleetattoo.com/', price: ['Flash RM 888 – 1,688', 'Flash RM 888 – 1,688'], src: ['https://www.yangleetattoo.com/'],
    work: [{ img: 'https://www.yangleetattoo.com/wp-content/uploads/2025/01/featured-work-2.jpg', styles: ['oriental'], alt: ['水墨山水，上臂', 'Ink landscape, upper arm'] },
      { img: 'https://www.yangleetattoo.com/wp-content/uploads/2025/01/featured-work-3.jpg', styles: ['colour'], alt: ['彩色花臂', 'Colour sleeve'] },
      { img: 'https://www.yangleetattoo.com/wp-content/uploads/2025/01/featured-work-1.jpg', styles: ['black-and-grey'], alt: ['黑灰狮子，上臂', 'Black and grey lion, upper arm'] }] },
  { name: 'Yanbing Tattoo Studio', city: 'kuala-lumpur', area: 'SS2, Petaling Jaya', styles: ['fine-line', 'black-and-grey', 'colour', 'oriental'], says: ['细线、黑灰写实、彩色、日式', 'Fine line, black and grey realism, colour, Japanese-inspired'], url: 'https://www.yanbingtattoo.com/', price: ['细线小图 RM 200 – 500', 'Small fine line RM 200 – 500'], src: ['https://www.yanbingtattoo.com/', 'https://www.yanbingtattoo.com/fine-line-tattoo'],
    work: [{ img: 'https://www.yanbingtattoo.com/artists/lee/cherub.jpg', styles: ['black-and-grey'], alt: ['黑灰写实，小臂', 'Black and grey realism, forearm'] },
      { img: 'https://www.yanbingtattoo.com/artists/tess/floral-lettering.jpg', styles: ['fine-line'], alt: ['花卉与字样，侧身', 'Floral and lettering, side'] },
      { img: 'https://www.yanbingtattoo.com/artists/yanbing/joker-collage.jpg', styles: ['colour'], alt: ['彩色小丑肖像', 'Colour joker portrait'] },
      { img: 'https://www.yanbingtattoo.com/artists/gengjio/daruma.jpg', styles: ['oriental'], alt: ['达摩，上臂', 'Daruma, upper arm'] }] },
  { name: 'Replayink Tattoo', city: 'kuala-lumpur', area: 'Bukit Jalil', styles: ['fine-line', 'black-and-grey', 'colour'], says: ['细线、Blackwork、几何、写实、水彩', 'Fine line, blackwork, geometric, realism, watercolour'], url: 'https://www.replayinktattoo.com/', price: null, src: ['https://www.replayinktattoo.com/', TM + 'kuala-lumpur/'],
    work: [{ img: 'https://www.replayinktattoo.com/wp-content/uploads/2025/04/Bird-300x300.webp', styles: ['black-and-grey'], alt: ['飞鸟图稿', 'Bird design'], flash: true },
      { img: 'https://www.replayinktattoo.com/wp-content/uploads/2025/04/Painting-Flower-Vase-300x300.webp', styles: ['fine-line'], alt: ['花瓶图稿', 'Flower vase design'], flash: true }] },
  { name: 'Cheer Ink Tattoo Studio', city: 'kuala-lumpur', area: 'Kepong', styles: ['fine-line', 'colour'], says: ['细线、彩色、可爱角色', 'Fine line, colour, cute characters'], url: ig('cheerinktattoo'), price: null, src: [TM + 'kuala-lumpur/', BURO],
    work: [{ ig: 'cheerinktattoo/CdIkeLpvGrq', h: 408, styles: ['fine-line'], alt: ['细线人像，手臂', 'Fine line figure, arm'] },
      { ig: 'soofangtattoo/Cw_0JSJxmea', h: 326, styles: ['colour'], alt: ['彩色卡通，手臂', 'Colour cartoon, arm'] }] },
  { name: 'Blanc Art Studio', city: 'kuala-lumpur', area: 'Bangsar', styles: ['fine-line'], says: ['细线', 'Fine line'], url: ig('blancart.studio'), price: null, src: [TM + 'kuala-lumpur/', BURO],
    work: [{ ig: 'blancart.studio/CwtuDmpSHis', h: 408, styles: ['fine-line'], alt: ['鸽子与百合，肩后', 'Dove and lily, shoulder'] }] },
  { name: 'Inktime Studio', city: 'kuala-lumpur', area: 'Sri Petaling', styles: ['black-and-grey', 'fine-line'], says: ['黑灰写实、Blackwork、细线', 'Black and grey realism, blackwork, fine line'], url: ig('inktime_studio'), price: null, src: [TM + 'kuala-lumpur/'],
    work: [{ ig: 'inktime_studio/CpmHhpryD2h', h: 408, styles: ['black-and-grey'], alt: ['狼与玫瑰，小臂', 'Wolf and rose, forearm'] },
      { ig: 'inktime_studio/CnEkE5eycKH', h: 408, styles: ['fine-line'], alt: ['花卉，上臂', 'Floral, upper arm'] }] },
  { name: 'Tattoo Family Kuala Lumpur', city: 'kuala-lumpur', area: 'Bukit Bintang', styles: ['black-and-grey', 'colour'], says: ['黑灰、全彩、曼陀罗', 'Black and grey, full colour, mandala'], url: 'https://tattoofamily.com.my/', price: null, src: [TM + 'kuala-lumpur/', SAYS],
    work: [{ img: 'https://tattoofamily.com.my/assets/media/IMG_4533-1400x1400.jpg', styles: ['colour'], alt: ['马来西亚主题老虎，小腿', 'Malaysia-themed tiger, calf'] },
      { img: 'https://tattoofamily.com.my/assets/media/kai-2026-04-16-DXLhZOVkRks-900x1200.jpg', styles: ['black-and-grey'], alt: ['狮子与几何，手臂', 'Lion with geometry, arm'] }] },
  { name: 'Borneo Ink Tattoo', city: 'kuala-lumpur', area: 'Mont Kiara', styles: ['handwork', 'black-and-grey', 'oriental'], says: ['Iban 手敲、Blackwork、新日式', 'Iban hand-tapping, blackwork, neo-Japanese'], url: 'https://www.borneoink.com/', price: ['3 寸内 RM 250 – 350（2023）', 'Within 3 in, RM 250 – 350 (2023)'], src: [TM + 'kuala-lumpur/', DV],
    work: [{ ig: 'borneo_ink_tat2/CazskwTJgwS', h: 407, styles: ['black-and-grey'], alt: ['云浪菱形，颈后', 'Clouds in a diamond, nape'] },
      { ig: 'borneo_ink_tat2/C_-Y-gyyU2r', h: 408, styles: ['handwork'], alt: ['手敲 Buah Klauh，影片', 'Hand-tapped Buah Klauh, video'] }] },
  { name: 'Electric Dreams Tattoo Collective', city: 'kuala-lumpur', area: 'Section 13, Petaling Jaya', styles: ['handwork', 'black-and-grey', 'western-traditional'], says: ['婆罗洲与 Iban 手敲、几何、美式传统', 'Bornean and Iban hand-tapping, geometric, American traditional'], url: ig('electricdreamscollective'), price: ['RM 250 起（2023）', 'From RM 250 (2023)'], src: [TM + 'selangor/', SAYS],
    work: [{ ig: 'cereayl_/CnEIY-hSaUF', h: 372, styles: ['western-traditional'], alt: ['燕子与玫瑰，手臂', 'Swallow and rose, arm'] }] },
  { name: 'Wayang Kulit Tatu', city: 'kuala-lumpur', area: 'SS15, Subang Jaya', styles: ['western-traditional', 'black-and-grey', 'oriental', 'fine-line'], says: ['传统、Neo-traditional、点刺、日式、细线', 'Traditional, neo-traditional, dotwork, Japanese-style, fine line'], url: ig('wayangkulittatu'), price: ['小图 RM 250 起（2023）', 'Tiny pieces from RM 250 (2023)'], src: [TM + 'selangor/', SAYS],
    work: [{ ig: 'wayangkulittatu/CqKAr2OPwbf', h: 406, styles: ['oriental'], alt: ['老虎，大腿', 'Tiger, thigh'] },
      { ig: 'wayangkulittatu/Cj9S8NGpd6w', h: 404, styles: ['western-traditional', 'black-and-grey'], alt: ['女子头像，上臂', 'Woman’s head, upper arm'] }] },
  { name: 'The Tattoo Parlor Malaysia', city: 'kuala-lumpur', area: 'Kelana Jaya, Petaling Jaya', styles: ['western-traditional', 'black-and-grey', 'colour'], says: ['Neo-traditional、点刺、几何、水彩', 'Neo-traditional, dotwork, geometric, watercolour'], url: ig('thetattooparlormalaysia'), price: ['RM 250 起（2023）', 'From RM 250 (2023)'], src: [TM + 'selangor/', DV],
    work: [{ ig: 'thetattooparlormalaysia/CoTtidjL519', h: 326, styles: ['black-and-grey'], alt: ['小老虎，小腿', 'Small tiger, calf'] }] },
  { name: 'THRIL LAB', city: 'penang', area: 'Jalan C.Y. Choy, George Town', styles: ['fine-line', 'oriental', 'black-and-grey', 'colour', 'handwork'], says: ['细线、中式与日式、Blackwork、插画、Hand-poke', 'Fine line, Chinese and Japanese, blackwork, illustration, hand-poke'], url: 'https://thril-lab.com/', price: null, src: ['https://thril-lab.com/'],
    work: [{ ig: 'alisontviolet/DfeRQI-GD50', h: 434, styles: ['fine-line'], alt: ['花卉邮票，手臂', 'Floral stamp, arm'] },
      { ig: 'teohehe_/DfMo78VlLl5', h: 434, styles: ['black-and-grey'], alt: ['猫头鹰，小臂', 'Owl, forearm'] },
      { ig: 'teohehe_/DdiUbnBmj_M', h: 434, styles: ['oriental'], alt: ['和服女子', 'Woman in kimono'] },
      { ig: 'teohehe_/DfZjwF8GkfV', h: 412, styles: ['colour'], alt: ['枫叶，肩', 'Maple leaves, shoulder'] },
      { ig: 'attentionseeeker/DfXD8Itk8Al', h: 434, styles: ['handwork'], alt: ['Hand-poke 树枝，手臂', 'Hand-poked branch, arm'] }] },
  { name: 'Ink &amp; Needles Tattoo Studio', city: 'penang', area: 'Lebuh Keng Kwee, George Town', styles: ['black-and-grey', 'oriental', 'colour', 'western-traditional'], says: ['Blackwork、写实、日式与神像、水彩、Neo-traditional', 'Blackwork, realism, Japanese and deities, watercolour, neo-traditional'], url: 'https://ink-and-needles.com/', price: ['RM 200 起（2023）', 'From RM 200 (2023)'], src: ['https://ink-and-needles.com/index.php/contact-us/', TM + 'penang/', DV],
    work: [{ ig: 'jasonwong_tattooist/DfhWs3yEkrP', h: 434, styles: ['oriental'], alt: ['玄天上帝的龟蛇，小腿', 'Tortoise and serpent, calf'] },
      { ig: 'yan_tattooss/DhXdkMjSsB-', h: 326, styles: ['black-and-grey'], alt: ['花豹与莲花，上臂', 'Leopard and lotus, upper arm'] },
      { ig: 'jasonwong_tattooist/DhkmYX8SPDO', h: 434, styles: ['colour'], alt: ['日式菊花，小臂', 'Japanese chrysanthemums, forearm'] }] },
  { name: 'Pitt&#39;s Tattoo and Piercing', city: 'penang', area: 'Jalan Dr. Lim Chwee Leong, George Town', styles: ['black-and-grey', 'oriental'], says: ['黑灰、写实、日式、字体', 'Black and grey, realism, Japanese, lettering'], url: 'https://www.pittstattoo.com/', price: null, src: ['https://www.pittstattoo.com/', TM + 'penang/'],
    work: [{ img: 'https://www.pittstattoo.com/wp-content/uploads/photo-gallery/IMG_4582.jpg', styles: ['black-and-grey'], alt: ['老虎写实，上臂', 'Realistic tiger, upper arm'] },
      { img: 'https://www.pittstattoo.com/wp-content/uploads/photo-gallery/f22adf21-2064-454d-adba-bf9db8f59850.jpg', styles: ['oriental'], alt: ['黑灰满背', 'Black and grey back piece'] }] },
  { name: 'Lostchild Tattoo &amp; Piercing', city: 'penang', area: 'Prangin Mall, George Town', styles: ['oriental', 'black-and-grey'], says: ['日式、Blackwork、写实', 'Japanese, blackwork, realism'], url: 'https://www.lostchildstudio.com/', price: null, src: ['https://www.lostchildstudio.com/', TM + 'penang/'],
    work: [{ img: 'https://static.wixstatic.com/media/945572_6527b7e48e5f4f0192c79a220a710cf5~mv2.jpg/v1/fit/w_720,h_960,q_90,enc_avif,quality_auto/945572_6527b7e48e5f4f0192c79a220a710cf5~mv2.jpg', styles: ['black-and-grey'], alt: ['老虎写实，小臂', 'Realistic tiger, forearm'] },
      { img: 'https://static.wixstatic.com/media/945572_ee603ec8144a442086901c7b423bac57~mv2.jpg/v1/fit/w_720,h_960,q_90,enc_avif,quality_auto/945572_ee603ec8144a442086901c7b423bac57~mv2.jpg', styles: ['oriental'], alt: ['日式武士，上臂', 'Japanese-inspired sleeve'] }] },
];
