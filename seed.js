// ─────────────────────────────────────────────────────────────────────────────
// PropView MongoDB Seed Script
// Run with: mongosh propview seed.js
// Or via Docker: docker exec -i propview-mongodb mongosh propview < seed.js
// ─────────────────────────────────────────────────────────────────────────────

db.agents.deleteMany({});
db.properties.deleteMany({});
print("Cleared collections. Seeding...");

const now = new Date();

const agents = db.agents.insertMany([
  { name:"Foxtons", slug:"foxtons", logoUrl:"/assets/agents/foxtons.png",
    description:"One of London's leading estate agents.", phone:"020 7893 6000",
    email:"info@foxtons.co.uk", website:"https://www.foxtons.co.uk",
    addressLine1:"400 Chiswick High Road", town:"London", postcode:"W4 5TF",
    areasCovered:["London","Kensington","Chelsea","Islington"],
    type:"BOTH", averageRating:4.2, totalReviews:1840, featured:true, active:true,
    createdAt:now, updatedAt:now },

  { name:"Savills", slug:"savills", logoUrl:"/assets/agents/savills.png",
    description:"Global real estate services with deep local expertise.",
    phone:"020 7499 8644", email:"london@savills.com",
    website:"https://www.savills.co.uk", addressLine1:"33 Margaret Street",
    town:"London", postcode:"W1G 0JD",
    areasCovered:["London","Surrey","Berkshire","Oxfordshire"],
    type:"BOTH", averageRating:4.5, totalReviews:2100, featured:true, active:true,
    createdAt:now, updatedAt:now },

  { name:"Purplebricks", slug:"purplebricks", logoUrl:"/assets/agents/purplebricks.png",
    description:"Online estate agent offering fixed-fee sales across the UK.",
    phone:"0333 322 5568", email:"help@purplebricks.co.uk",
    website:"https://www.purplebricks.co.uk", addressLine1:"Suite 7 Cranmore Place",
    town:"Solihull", postcode:"B90 4RZ",
    areasCovered:["Nationwide","England","Wales","Scotland"],
    type:"BOTH", averageRating:4.0, totalReviews:52000, featured:true, active:true,
    createdAt:now, updatedAt:now },

  { name:"Knight Frank", slug:"knight-frank", logoUrl:"/assets/agents/knightfrank.png",
    description:"International real estate consultancy specialising in prime property.",
    phone:"020 3399 9900", email:"info@knightfrank.com",
    website:"https://www.knightfrank.co.uk", addressLine1:"55 Baker Street",
    town:"London", postcode:"W1U 8AN",
    areasCovered:["Prime London","Country Houses","International"],
    type:"BOTH", averageRating:4.6, totalReviews:980, featured:true, active:true,
    createdAt:now, updatedAt:now }
]);

const foxtonsId    = db.agents.findOne({slug:"foxtons"})._id.toString();
const savillsId    = db.agents.findOne({slug:"savills"})._id.toString();
const purpleId     = db.agents.findOne({slug:"purplebricks"})._id.toString();
const knightfId    = db.agents.findOne({slug:"knight-frank"})._id.toString();

db.properties.insertMany([
  { title:"2 bed flat for sale", slug:"2-bed-flat-chelsea-sw3",
    listingType:"FOR_SALE", propertyType:"FLAT", status:"ACTIVE",
    price:NumberDecimal("895000"), priceQualifier:"GUIDE_PRICE", currency:"GBP",
    addressLine1:"Apartment 14, Sloane Square Mansions", addressLine2:"Holbein Place",
    town:"London", county:"Greater London", postcode:"SW3 4RB", country:"England",
    displayAddress:"Holbein Place, Chelsea, London, SW3",
    latitude:51.4876, longitude:-0.1583,
    bedrooms:2, bathrooms:2, receptionRooms:1, floorAreaSqFt:945.0, floorAreaSqM:87.8,
    epcRating:"C", councilTaxBand:"F",
    shortDescription:"Beautifully presented 2-bedroom apartment in the heart of Chelsea.",
    fullDescription:"This stunning apartment occupies the 4th floor of a prestigious portered building moments from Sloane Square. The property benefits from a private balcony, fully fitted kitchen, two en-suite bathrooms and underground parking.",
    keyFeatures:"Private balcony\nPortered building\nUnderground parking\nMoments from Sloane Square\nEn-suite to master bedroom",
    thumbnailUrl:"/assets/properties/chelsea-flat-1.jpg",
    imageUrls:["/assets/properties/chelsea-flat-1.jpg","/assets/properties/chelsea-flat-2.jpg"],
    features:["balcony","concierge","lift","underground-parking","en-suite"],
    parking:true, garden:false,
    agentId:foxtonsId, agentName:"Foxtons", agentPhone:"020 7893 6000", agentBranch:"Chelsea",
    featured:true, active:true, viewCount:0, savedCount:0,
    listedAt:new Date(Date.now()-5*86400000), updatedAt:now },

  { title:"4 bed detached house for sale", slug:"4-bed-detached-guildford-gu2",
    listingType:"FOR_SALE", propertyType:"DETACHED", status:"ACTIVE",
    price:NumberDecimal("1250000"), priceQualifier:"OFFERS_OVER", currency:"GBP",
    addressLine1:"14 Merrow Lane", town:"Guildford", county:"Surrey",
    postcode:"GU2 7QN", country:"England",
    displayAddress:"Merrow Lane, Guildford, Surrey, GU2",
    latitude:51.2473, longitude:-0.5476,
    bedrooms:4, bathrooms:3, receptionRooms:2, floorAreaSqFt:2100.0, floorAreaSqM:195.0,
    epcRating:"B", councilTaxBand:"G", yearBuilt:2018, newBuild:false,
    shortDescription:"Immaculate 4-bedroom family home with south-facing garden.",
    fullDescription:"A superb detached family home built in 2018. The ground floor comprises an impressive open-plan kitchen/dining/family room, separate sitting room, study and utility room. Four double bedrooms on first floor, master with en-suite and dressing room.",
    keyFeatures:"South-facing garden\nDouble garage\nOpen-plan kitchen/dining/family room\nMaster with en-suite and dressing room\nExcellent school catchment",
    thumbnailUrl:"/assets/properties/guildford-house-1.jpg",
    imageUrls:["/assets/properties/guildford-house-1.jpg"],
    features:["garden","double-garage","en-suite","study"],
    parking:true, garden:true, garage:true,
    agentId:savillsId, agentName:"Savills", agentPhone:"01483 796800", agentBranch:"Guildford",
    featured:true, active:true, viewCount:0, savedCount:0,
    listedAt:new Date(Date.now()-3*86400000), updatedAt:now },

  { title:"3 bed semi-detached house for sale", slug:"3-bed-semi-manchester-m20",
    listingType:"FOR_SALE", propertyType:"SEMI_DETACHED", status:"ACTIVE",
    price:NumberDecimal("385000"), priceQualifier:"OFFERS_IN_EXCESS_OF", currency:"GBP",
    addressLine1:"47 Palatine Road", town:"Manchester", county:"Greater Manchester",
    postcode:"M20 3LJ", country:"England",
    displayAddress:"Palatine Road, Didsbury, Manchester, M20",
    latitude:53.4142, longitude:-2.2347,
    bedrooms:3, bathrooms:2, receptionRooms:2, floorAreaSqFt:1250.0, floorAreaSqM:116.0,
    epcRating:"D", councilTaxBand:"D",
    shortDescription:"Charming 3-bedroom semi in popular Didsbury village.",
    fullDescription:"A well-presented three bedroom semi-detached family home in the heart of Didsbury. Extended to create a large open-plan kitchen diner opening onto a private rear garden.",
    keyFeatures:"Extended open-plan kitchen diner\nPrivate rear garden\nDriveway parking\nClose to Didsbury village\nMetrolink nearby",
    thumbnailUrl:"/assets/properties/manchester-semi-1.jpg",
    imageUrls:["/assets/properties/manchester-semi-1.jpg"],
    features:["garden","driveway","extended","open-plan"],
    parking:true, garden:true,
    agentId:purpleId, agentName:"Purplebricks", agentPhone:"0333 322 5568", agentBranch:"Manchester",
    featured:true, active:true, viewCount:0, savedCount:0,
    listedAt:new Date(Date.now()-10*86400000), updatedAt:now },

  { title:"3 bed cottage for sale", slug:"3-bed-cottage-cotswolds-gl54",
    listingType:"FOR_SALE", propertyType:"COTTAGE", status:"ACTIVE",
    price:NumberDecimal("695000"), priceQualifier:"GUIDE_PRICE", currency:"GBP",
    addressLine1:"Rose Cottage, High Street", town:"Bourton-on-the-Water",
    county:"Gloucestershire", postcode:"GL54 2AN", country:"England",
    displayAddress:"High Street, Bourton-on-the-Water, Cotswolds, GL54",
    latitude:51.8756, longitude:-1.7587,
    bedrooms:3, bathrooms:2, receptionRooms:2, floorAreaSqFt:1480.0, floorAreaSqM:137.5,
    epcRating:"E", councilTaxBand:"E", yearBuilt:1760,
    shortDescription:"Quintessential Cotswold stone cottage with character features throughout.",
    fullDescription:"An enchanting Cotswold stone cottage dating from circa 1760, offering exposed beams, stone fireplaces and flagstone floors. Delightful cottage garden to the rear in the centre of one of the Cotswolds most visited villages.",
    keyFeatures:"Cotswold stone construction\nExposed beams and stone fireplaces\nFlagstone floors\nPrivate cottage garden\nVillage centre location",
    thumbnailUrl:"/assets/properties/cotswolds-cottage-1.jpg",
    imageUrls:["/assets/properties/cotswolds-cottage-1.jpg"],
    features:["garden","period-features","beams","fireplaces"],
    parking:false, garden:true,
    agentId:savillsId, agentName:"Savills", agentPhone:"01451 832832", agentBranch:"Stow-on-the-Wold",
    featured:true, active:true, viewCount:0, savedCount:0,
    listedAt:new Date(Date.now()-14*86400000), updatedAt:now },

  { title:"1 bed flat to rent", slug:"1-bed-flat-rent-islington-n1",
    listingType:"TO_RENT", propertyType:"FLAT", status:"ACTIVE",
    rentPcm:NumberDecimal("2200"), rentPpw:NumberDecimal("508"), currency:"GBP",
    billsIncluded:false, furnishing:"FURNISHED", minimumTenancy:"12 months", petsAllowed:false,
    addressLine1:"Flat 6, Barnsbury Estate", addressLine2:"Hemingford Road",
    town:"London", county:"Greater London", postcode:"N1 1BZ", country:"England",
    displayAddress:"Hemingford Road, Islington, London, N1",
    latitude:51.5373, longitude:-0.1147,
    bedrooms:1, bathrooms:1, receptionRooms:1, floorAreaSqFt:560.0, floorAreaSqM:52.0, epcRating:"C",
    shortDescription:"Stylish furnished 1-bed flat minutes from Angel tube.",
    fullDescription:"A beautifully presented one bedroom flat in an attractive period conversion. Open-plan sitting/dining room, modern fitted kitchen, double bedroom with ample storage and contemporary bathroom. Fully furnished to a high standard.",
    keyFeatures:"Fully furnished\nPeriod conversion\nMinutes to Angel tube\nBright open-plan living\nAvailable immediately",
    thumbnailUrl:"/assets/properties/islington-flat-1.jpg",
    imageUrls:["/assets/properties/islington-flat-1.jpg"],
    features:["furnished","period-conversion","close-to-transport"],
    parking:false, garden:false, petsAllowed:false,
    availableFrom:new Date(Date.now()+7*86400000),
    agentId:foxtonsId, agentName:"Foxtons", agentPhone:"020 7893 6000", agentBranch:"Islington",
    featured:true, active:true, viewCount:0, savedCount:0,
    listedAt:new Date(Date.now()-2*86400000), updatedAt:now },

  { title:"4 bed house to rent", slug:"4-bed-house-rent-richmond-tw10",
    listingType:"TO_RENT", propertyType:"DETACHED", status:"ACTIVE",
    rentPcm:NumberDecimal("5500"), rentPpw:NumberDecimal("1269"), currency:"GBP",
    billsIncluded:false, furnishing:"UNFURNISHED", minimumTenancy:"12 months", petsAllowed:true,
    addressLine1:"8 Cambrian Road", town:"Richmond", county:"Surrey",
    postcode:"TW10 6JQ", country:"England",
    displayAddress:"Cambrian Road, Richmond, Surrey, TW10",
    latitude:51.4634, longitude:-0.3011,
    bedrooms:4, bathrooms:3, receptionRooms:3, floorAreaSqFt:2400.0, floorAreaSqM:223.0,
    epcRating:"D", councilTaxBand:"H",
    shortDescription:"Substantial 4-bedroom family home moments from Richmond Park.",
    fullDescription:"A superb four bedroom detached family home moments from Richmond town centre and Richmond Park. Includes large reception room, dining room, family kitchen, utility room, master with en-suite and beautifully landscaped rear garden.",
    keyFeatures:"Moments from Richmond Park\nPets considered\nLarge landscaped garden\nMaster with en-suite\nDouble garage",
    thumbnailUrl:"/assets/properties/richmond-house-1.jpg",
    imageUrls:["/assets/properties/richmond-house-1.jpg"],
    features:["garden","garage","pets-allowed","unfurnished","en-suite"],
    parking:true, garden:true, garage:true, petsAllowed:true,
    availableFrom:new Date(Date.now()+14*86400000),
    agentId:savillsId, agentName:"Savills", agentPhone:"020 8939 7700", agentBranch:"Richmond",
    featured:true, active:true, viewCount:0, savedCount:0,
    listedAt:new Date(Date.now()-4*86400000), updatedAt:now },

  { title:"Studio flat to rent", slug:"studio-flat-rent-birmingham-b1",
    listingType:"TO_RENT", propertyType:"STUDIO", status:"ACTIVE",
    rentPcm:NumberDecimal("850"), rentPpw:NumberDecimal("196"), currency:"GBP",
    billsIncluded:true, furnishing:"FURNISHED", minimumTenancy:"6 months",
    petsAllowed:false, studentFriendly:true,
    addressLine1:"Flat 2B, Centenary Court", addressLine2:"Broad Street",
    town:"Birmingham", county:"West Midlands", postcode:"B1 2NE", country:"England",
    displayAddress:"Broad Street, Birmingham City Centre, B1",
    latitude:52.4780, longitude:-1.9097,
    bedrooms:0, bathrooms:1, receptionRooms:0, floorAreaSqFt:380.0, floorAreaSqM:35.3, epcRating:"B",
    shortDescription:"Modern furnished studio in Birmingham city centre. Bills included. Student friendly.",
    fullDescription:"A contemporary studio apartment in the heart of Birmingham city centre. Open-plan living/sleeping area, modern fitted kitchen with integrated appliances, stylish shower room. All bills included. Ideal for professionals or students.",
    keyFeatures:"All bills included\nFully furnished\nStudent friendly\nCity centre location\nSecure entry system",
    thumbnailUrl:"/assets/properties/birmingham-studio-1.jpg",
    imageUrls:["/assets/properties/birmingham-studio-1.jpg"],
    features:["furnished","bills-included","student-friendly","city-centre"],
    parking:false, garden:false, petsAllowed:false, studentFriendly:true,
    availableFrom:new Date(),
    agentId:purpleId, agentName:"Purplebricks", agentPhone:"0333 322 5568", agentBranch:"Birmingham",
    featured:false, active:true, viewCount:0, savedCount:0,
    listedAt:new Date(Date.now()-7*86400000), updatedAt:now }
]);

// Indexes
db.agents.createIndex({slug:1},{unique:true});
db.agents.createIndex({active:1});
db.properties.createIndex({slug:1},{unique:true,sparse:true});
db.properties.createIndex({listingType:1,active:1});
db.properties.createIndex({featured:1,active:1});
db.properties.createIndex({town:1,active:1});
db.properties.createIndex({price:1});
db.properties.createIndex({rentPcm:1});
db.properties.createIndex({listedAt:-1});
db.enquiries.createIndex({propertyId:1});
db.enquiries.createIndex({status:1});
db.enquiries.createIndex({createdAt:-1});

print("✅ Seeded " + db.agents.countDocuments() + " agents and " + db.properties.countDocuments() + " properties.");
