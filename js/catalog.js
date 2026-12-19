const namesByCategory = {
  tops: ["Cable Knit", "Ribbed Tank", "Oxford Shirt", "Rose Cardigan",
    "Tailored Blazer", "Cotton Tee", "Silk Cami", "Linen Vest",
    "Boxy Denim Jacket", "Merino Turtleneck", "Ballet Wrap Top", "Poplin Blouse",
    "Striped Breton Tee", "Crochet Polo", "Halter Top", "Satin Shirt",
    "Suede Jacket", "Ribbed Henley", "Organza Blouse", "Boatneck Sweater"],
  bottoms: ["Pleated Trousers", "Straight-Leg Jeans", "Linen Trousers", "Satin Midi Skirt",
    "Cargo Trousers", "Pleated Mini Skirt", "Wide-Leg Jeans", "Tailored Shorts",
    "Corduroy Trousers", "Denim Maxi Skirt", "Pinstripe Slacks", "Knit Midi Skirt",
    "Cropped Chinos", "Faux-Leather Pants", "Twill Bermuda Shorts", "Bias-Cut Skirt",
    "Seamed Leggings", "Wool Pencil Skirt", "Linen Drawstring Pants", "Wrap Mini Skirt"],
  shoes: ["Oxblood Loafers", "Retro Runners", "Ballet Flats", "Suede Ankle Boots",
    "Slingback Heels", "Flat Sandals", "Patent Mary Janes", "Chelsea Boots",
    "Kitten-Heel Mules", "Canvas Sneakers", "Espadrille Wedges", "Mesh Flats",
    "Knee-High Boots", "Strappy Heels", "Driving Loafers", "Platform Sandals",
    "Pointed Pumps", "Court Trainers", "Lace-Up Brogues", "Suede Clogs"],
  bags: ["East-West Shoulder Bag", "Canvas Tote", "Crescent Bag", "Raffia Tote",
    "Top-Handle Box Bag", "Suede Hobo", "Drawstring Bucket Bag", "Satin Clutch",
    "Mini Bowling Bag", "Leather Shopper", "Quilted Crossbody", "Beaded Pouch",
    "Denim Shoulder Bag", "Woven Basket Bag", "Frame Bag", "Envelope Clutch",
    "Saddle Bag", "Soft Leather Backpack", "Chain-Strap Mini", "Nylon Sling"]
};

const moods = {
  "Old Money": ["The Sunday Edit", "Oat knit, soft tailoring & oxblood leather.", [1, 1, 1, 1]],
  Streetwear: ["Off Duty", "A cotton tee, cargo trousers & retro runners.", [6, 5, 2, 4]],
  "Soft Girl": ["In Bloom", "Rose knit, a pleated skirt & ballet flats.", [4, 6, 3, 3]],
  "Minimal Chic": ["Clean Lines", "An Oxford shirt, cream linen & flat sandals.", [3, 3, 6, 2]],
  "Date Night": ["After Hours", "A ribbed tank, satin skirt & slingbacks.", [2, 4, 5, 5]]
};

const categories = Object.keys(namesByCategory);
const catalog = categories.flatMap(category =>
  namesByCategory[category].map((name, index) => ({
    id: `${category}-${index + 1}`, name, category, image: `assets/${category}-${index + 1}.webp`
  }))
);
