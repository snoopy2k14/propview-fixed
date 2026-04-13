package com.propview.config;

import com.propview.model.*;
import com.propview.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;

@Slf4j @Component @RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final AgentRepository agentRepo;
    private final PropertyRepository propertyRepo;

    @Override
    public void run(String... args) {
        if (agentRepo.count() == 0) seedAgents();
        if (propertyRepo.count() == 0) seedProperties();
    }

    private void seedAgents() {
        List<Agent> agents = Arrays.asList(
            Agent.builder().name("Foxtons").slug("foxtons")
                .logoUrl("/assets/agents/foxtons.png")
                .description("One of London's leading estate agents with branches across the capital.")
                .phone("020 7893 6000").email("info@foxtons.co.uk").website("https://www.foxtons.co.uk")
                .addressLine1("400 Chiswick High Road").town("London").postcode("W4 5TF")
                .areasCovered(Arrays.asList("London","Kensington","Chelsea","Notting Hill","Islington"))
                .type(Agent.AgentType.BOTH).averageRating(4.2).totalReviews(1840)
                .featured(true).active(true).createdAt(LocalDateTime.now()).updatedAt(LocalDateTime.now()).build(),

            Agent.builder().name("Savills").slug("savills")
                .logoUrl("/assets/agents/savills.png")
                .description("Global real estate services provider with deep local expertise across the UK.")
                .phone("020 7499 8644").email("london@savills.com").website("https://www.savills.co.uk")
                .addressLine1("33 Margaret Street").town("London").postcode("W1G 0JD")
                .areasCovered(Arrays.asList("London","Surrey","Berkshire","Oxfordshire","Nationwide"))
                .type(Agent.AgentType.BOTH).averageRating(4.5).totalReviews(2100)
                .featured(true).active(true).createdAt(LocalDateTime.now()).updatedAt(LocalDateTime.now()).build(),

            Agent.builder().name("Purplebricks").slug("purplebricks")
                .logoUrl("/assets/agents/purplebricks.png")
                .description("Online estate agent offering fixed-fee sales and lettings across the UK.")
                .phone("0333 322 5568").email("help@purplebricks.co.uk").website("https://www.purplebricks.co.uk")
                .addressLine1("Suite 7 Cranmore Place").town("Solihull").postcode("B90 4RZ")
                .areasCovered(Arrays.asList("Nationwide","England","Wales","Scotland"))
                .type(Agent.AgentType.BOTH).averageRating(4.0).totalReviews(52000)
                .featured(true).active(true).createdAt(LocalDateTime.now()).updatedAt(LocalDateTime.now()).build(),

            Agent.builder().name("Knight Frank").slug("knight-frank")
                .logoUrl("/assets/agents/knightfrank.png")
                .description("International real estate consultancy specialising in prime and super-prime property.")
                .phone("020 3399 9900").email("info@knightfrank.com").website("https://www.knightfrank.co.uk")
                .addressLine1("55 Baker Street").town("London").postcode("W1U 8AN")
                .areasCovered(Arrays.asList("Prime London","Country Houses","International","Commercial"))
                .type(Agent.AgentType.BOTH).averageRating(4.6).totalReviews(980)
                .featured(true).active(true).createdAt(LocalDateTime.now()).updatedAt(LocalDateTime.now()).build()
        );
        agentRepo.saveAll(agents);
        log.info("Seeded {} agents", agents.size());
    }

    private void seedProperties() {
        Agent foxtons   = agentRepo.findBySlug("foxtons").orElse(null);
        Agent savills   = agentRepo.findBySlug("savills").orElse(null);
        Agent purplebricks = agentRepo.findBySlug("purplebricks").orElse(null);
        Agent knightfrank  = agentRepo.findBySlug("knight-frank").orElse(null);

        List<Property> properties = Arrays.asList(
            // FOR SALE – London Flat
            Property.builder()
                .title("2 bed flat for sale").slug("2-bed-flat-chelsea-sw3")
                .listingType(Property.ListingType.FOR_SALE).propertyType(Property.PropertyType.FLAT)
                .status(Property.PropertyStatus.ACTIVE)
                .price(new BigDecimal("895000")).priceQualifier(Property.PriceQualifier.GUIDE_PRICE).currency("GBP")
                .addressLine1("Apartment 14, Sloane Square Mansions").addressLine2("Holbein Place")
                .town("London").county("Greater London").postcode("SW3 4RB").country("England")
                .displayAddress("Holbein Place, Chelsea, London, SW3")
                .latitude(51.4876).longitude(-0.1583)
                .bedrooms(2).bathrooms(2).receptionRooms(1).floorAreaSqFt(945.0).floorAreaSqM(87.8)
                .epcRating(Property.EpcRating.C).councilTaxBand("F")
                .shortDescription("A beautifully presented 2-bedroom apartment in the heart of Chelsea.")
                .fullDescription("This stunning apartment occupies the 4th floor of a prestigious portered building moments from Sloane Square. The property benefits from a private balcony with views over the Chelsea rooftops, fully fitted kitchen, two en-suite bathrooms and underground parking.")
                .keyFeatures("Private balcony\nPortered building\nUnderground parking\nMoments from Sloane Square\nEn-suite to master bedroom\nContemporary kitchen")
                .thumbnailUrl("/assets/properties/chelsea-flat-1.jpg")
                .imageUrls(Arrays.asList("/assets/properties/chelsea-flat-1.jpg","/assets/properties/chelsea-flat-2.jpg","/assets/properties/chelsea-flat-3.jpg"))
                .features(Arrays.asList("balcony","concierge","lift","underground-parking","en-suite"))
                .parking(true).garden(false)
                .agentId(foxtons != null ? foxtons.getId() : "").agentName("Foxtons")
                .agentPhone("020 7893 6000").agentBranch("Chelsea")
                .featured(true).active(true).viewCount(0).savedCount(0)
                .listedAt(LocalDateTime.now().minusDays(5)).updatedAt(LocalDateTime.now()).build(),

            // FOR SALE – Surrey House
            Property.builder()
                .title("4 bed detached house for sale").slug("4-bed-detached-guildford-gu2")
                .listingType(Property.ListingType.FOR_SALE).propertyType(Property.PropertyType.DETACHED)
                .status(Property.PropertyStatus.ACTIVE)
                .price(new BigDecimal("1250000")).priceQualifier(Property.PriceQualifier.OFFERS_OVER).currency("GBP")
                .addressLine1("14 Merrow Lane").town("Guildford").county("Surrey").postcode("GU2 7QN").country("England")
                .displayAddress("Merrow Lane, Guildford, Surrey, GU2")
                .latitude(51.2473).longitude(-0.5476)
                .bedrooms(4).bathrooms(3).receptionRooms(2).floorAreaSqFt(2100.0).floorAreaSqM(195.0)
                .epcRating(Property.EpcRating.B).councilTaxBand("G").yearBuilt(2018).newBuild(false)
                .shortDescription("Immaculate 4-bedroom family home with south-facing garden in a sought-after Guildford location.")
                .fullDescription("A superb detached family home built in 2018, offering generous proportions throughout. The ground floor comprises an impressive open-plan kitchen/dining/family room, separate sitting room, study and utility room. On the first floor there are four double bedrooms, the master with en-suite and dressing room, plus a family bathroom.")
                .keyFeatures("South-facing garden\nDouble garage\nOpen-plan kitchen/dining/family room\nMaster with en-suite and dressing room\nExcellent school catchment\nClose to Guildford station")
                .thumbnailUrl("/assets/properties/guildford-house-1.jpg")
                .imageUrls(Arrays.asList("/assets/properties/guildford-house-1.jpg","/assets/properties/guildford-house-2.jpg"))
                .features(Arrays.asList("garden","double-garage","en-suite","study","utility-room"))
                .parking(true).garden(true).garage(true)
                .agentId(savills != null ? savills.getId() : "").agentName("Savills")
                .agentPhone("01483 796800").agentBranch("Guildford")
                .featured(true).active(true).viewCount(0).savedCount(0)
                .listedAt(LocalDateTime.now().minusDays(3)).updatedAt(LocalDateTime.now()).build(),

            // FOR SALE – Manchester Semi
            Property.builder()
                .title("3 bed semi-detached house for sale").slug("3-bed-semi-manchester-m20")
                .listingType(Property.ListingType.FOR_SALE).propertyType(Property.PropertyType.SEMI_DETACHED)
                .status(Property.PropertyStatus.ACTIVE)
                .price(new BigDecimal("385000")).priceQualifier(Property.PriceQualifier.OFFERS_IN_EXCESS_OF).currency("GBP")
                .addressLine1("47 Palatine Road").town("Manchester").county("Greater Manchester").postcode("M20 3LJ").country("England")
                .displayAddress("Palatine Road, Didsbury, Manchester, M20")
                .latitude(53.4142).longitude(-2.2347)
                .bedrooms(3).bathrooms(2).receptionRooms(2).floorAreaSqFt(1250.0).floorAreaSqM(116.0)
                .epcRating(Property.EpcRating.D).councilTaxBand("D")
                .shortDescription("Charming 3-bedroom semi in popular Didsbury village, close to excellent schools and transport links.")
                .fullDescription("A well-presented three bedroom semi-detached family home situated on a quiet residential road in the heart of Didsbury. The property has been extended to the rear to create a large open-plan kitchen diner that opens onto a private rear garden.")
                .keyFeatures("Extended open-plan kitchen diner\nPrivate rear garden\nDriveway parking\nClose to Didsbury village\nExcellent schools nearby\nMetrolink nearby")
                .thumbnailUrl("/assets/properties/manchester-semi-1.jpg")
                .imageUrls(Arrays.asList("/assets/properties/manchester-semi-1.jpg","/assets/properties/manchester-semi-2.jpg"))
                .features(Arrays.asList("garden","driveway","extended","open-plan"))
                .parking(true).garden(true)
                .agentId(purplebricks != null ? purplebricks.getId() : "").agentName("Purplebricks")
                .agentPhone("0333 322 5568").agentBranch("Manchester")
                .featured(true).active(true).viewCount(0).savedCount(0)
                .listedAt(LocalDateTime.now().minusDays(10)).updatedAt(LocalDateTime.now()).build(),

            // FOR SALE – New Build
            Property.builder()
                .title("2 bed new build apartment for sale").slug("2-bed-new-build-leeds-ls1")
                .listingType(Property.ListingType.FOR_SALE).propertyType(Property.PropertyType.FLAT)
                .status(Property.PropertyStatus.ACTIVE).newBuild(true)
                .price(new BigDecimal("295000")).priceQualifier(Property.PriceQualifier.FROM).currency("GBP")
                .addressLine1("The Brewery, Sovereign Square").town("Leeds").county("West Yorkshire").postcode("LS1 4BT").country("England")
                .displayAddress("Sovereign Square, Leeds City Centre, LS1")
                .latitude(53.7958).longitude(-1.5478)
                .bedrooms(2).bathrooms(2).receptionRooms(1).floorAreaSqFt(780.0).floorAreaSqM(72.5)
                .epcRating(Property.EpcRating.A)
                .shortDescription("Brand new 2-bedroom apartments in an award-winning Leeds city centre development. 10-year NHBC warranty.")
                .fullDescription("Part of an exciting new mixed-use development in the heart of Leeds city centre, these high-specification apartments feature floor-to-ceiling windows, integrated appliances, underfloor heating and a private balcony. The development includes a residents' gym, concierge and roof terrace.")
                .keyFeatures("10-year NHBC warranty\nPrivate balcony\nResidents gym and roof terrace\nConcierge service\nUnderfloor heating\nIntegrated Siemens appliances\nEV charging points")
                .thumbnailUrl("/assets/properties/leeds-newbuild-1.jpg")
                .imageUrls(Arrays.asList("/assets/properties/leeds-newbuild-1.jpg","/assets/properties/leeds-newbuild-2.jpg"))
                .features(Arrays.asList("balcony","gym","concierge","underfloor-heating","ev-charging","roof-terrace"))
                .parking(false).garden(false)
                .agentId(knightfrank != null ? knightfrank.getId() : "").agentName("Knight Frank")
                .agentPhone("0113 245 1233").agentBranch("Leeds")
                .featured(true).active(true).viewCount(0).savedCount(0)
                .listedAt(LocalDateTime.now().minusDays(1)).updatedAt(LocalDateTime.now()).build(),

            // TO RENT – London flat
            Property.builder()
                .title("1 bed flat to rent").slug("1-bed-flat-rent-islington-n1")
                .listingType(Property.ListingType.TO_RENT).propertyType(Property.PropertyType.FLAT)
                .status(Property.PropertyStatus.ACTIVE)
                .rentPcm(new BigDecimal("2200")).rentPpw(new BigDecimal("508")).currency("GBP")
                .billsIncluded(false).furnishing("FURNISHED").minimumTenancy("12 months").petsAllowed(false)
                .addressLine1("Flat 6, Barnsbury Estate").addressLine2("Hemingford Road")
                .town("London").county("Greater London").postcode("N1 1BZ").country("England")
                .displayAddress("Hemingford Road, Islington, London, N1")
                .latitude(51.5373).longitude(-0.1147)
                .bedrooms(1).bathrooms(1).receptionRooms(1).floorAreaSqFt(560.0).floorAreaSqM(52.0)
                .epcRating(Property.EpcRating.C)
                .shortDescription("Stylish furnished 1-bed flat in a sought-after Islington location, minutes from Angel tube station.")
                .fullDescription("A beautifully presented one bedroom flat situated on the second floor of this attractive period conversion. The property comprises a bright open-plan sitting/dining room, a modern fitted kitchen, double bedroom with ample storage and a contemporary bathroom. The property is fully furnished to a high standard.")
                .keyFeatures("Fully furnished\nPeriod conversion\nMinutes to Angel tube\nBright open-plan living\nModern fitted kitchen\nAvailable immediately")
                .thumbnailUrl("/assets/properties/islington-flat-1.jpg")
                .imageUrls(Arrays.asList("/assets/properties/islington-flat-1.jpg","/assets/properties/islington-flat-2.jpg"))
                .features(Arrays.asList("furnished","period-conversion","close-to-transport"))
                .parking(false).garden(false)
                .availableFrom(LocalDateTime.now().plusDays(7))
                .agentId(foxtons != null ? foxtons.getId() : "").agentName("Foxtons")
                .agentPhone("020 7893 6000").agentBranch("Islington")
                .featured(true).active(true).viewCount(0).savedCount(0)
                .listedAt(LocalDateTime.now().minusDays(2)).updatedAt(LocalDateTime.now()).build(),

            // TO RENT – Family home
            Property.builder()
                .title("4 bed house to rent").slug("4-bed-house-rent-richmond-tw10")
                .listingType(Property.ListingType.TO_RENT).propertyType(Property.PropertyType.DETACHED)
                .status(Property.PropertyStatus.ACTIVE)
                .rentPcm(new BigDecimal("5500")).rentPpw(new BigDecimal("1269")).currency("GBP")
                .billsIncluded(false).furnishing("UNFURNISHED").minimumTenancy("12 months").petsAllowed(true)
                .addressLine1("8 Cambrian Road").town("Richmond").county("Surrey").postcode("TW10 6JQ").country("England")
                .displayAddress("Cambrian Road, Richmond, Surrey, TW10")
                .latitude(51.4634).longitude(-0.3011)
                .bedrooms(4).bathrooms(3).receptionRooms(3).floorAreaSqFt(2400.0).floorAreaSqM(223.0)
                .epcRating(Property.EpcRating.D).councilTaxBand("H")
                .shortDescription("Substantial 4-bedroom family home with large garden, moments from Richmond Park and town centre.")
                .fullDescription("A superb four bedroom detached family home located moments from Richmond town centre, Richmond Park and excellent schools. The accommodation includes a large reception room, separate dining room, family kitchen/breakfast room, utility room, master bedroom with en-suite, and a beautifully landscaped rear garden with terrace.")
                .keyFeatures("Moments from Richmond Park\nPets considered\nLarge landscaped garden\nMaster with en-suite\nDouble garage\nExcellent school catchment")
                .thumbnailUrl("/assets/properties/richmond-house-1.jpg")
                .imageUrls(Arrays.asList("/assets/properties/richmond-house-1.jpg","/assets/properties/richmond-house-2.jpg"))
                .features(Arrays.asList("garden","garage","pets-allowed","unfurnished","en-suite"))
                .parking(true).garden(true).garage(true).petsAllowed(true)
                .availableFrom(LocalDateTime.now().plusDays(14))
                .agentId(savills != null ? savills.getId() : "").agentName("Savills")
                .agentPhone("020 8939 7700").agentBranch("Richmond")
                .featured(true).active(true).viewCount(0).savedCount(0)
                .listedAt(LocalDateTime.now().minusDays(4)).updatedAt(LocalDateTime.now()).build(),

            // TO RENT – Studio
            Property.builder()
                .title("Studio flat to rent").slug("studio-flat-rent-birmingham-b1")
                .listingType(Property.ListingType.TO_RENT).propertyType(Property.PropertyType.STUDIO)
                .status(Property.PropertyStatus.ACTIVE)
                .rentPcm(new BigDecimal("850")).rentPpw(new BigDecimal("196")).currency("GBP")
                .billsIncluded(true).furnishing("FURNISHED").minimumTenancy("6 months")
                .petsAllowed(false).studentFriendly(true)
                .addressLine1("Flat 2B, Centenary Court").addressLine2("Broad Street")
                .town("Birmingham").county("West Midlands").postcode("B1 2NE").country("England")
                .displayAddress("Broad Street, Birmingham City Centre, B1")
                .latitude(52.4780).longitude(-1.9097)
                .bedrooms(0).bathrooms(1).receptionRooms(0).floorAreaSqFt(380.0).floorAreaSqM(35.3)
                .epcRating(Property.EpcRating.B)
                .shortDescription("Modern furnished studio apartment in Birmingham city centre. Bills included. Student friendly.")
                .fullDescription("A contemporary studio apartment in the heart of Birmingham city centre. The property features an open-plan living/sleeping area, modern fitted kitchen with integrated appliances, and a stylish shower room. Bills included (gas, electric, water, broadband). Ideal for professionals or students.")
                .keyFeatures("All bills included\nFully furnished\nStudent friendly\nCity centre location\nSecure entry system\nClose to universities and transport")
                .thumbnailUrl("/assets/properties/birmingham-studio-1.jpg")
                .imageUrls(Arrays.asList("/assets/properties/birmingham-studio-1.jpg"))
                .features(Arrays.asList("furnished","bills-included","student-friendly","city-centre"))
                .parking(false).garden(false).petsAllowed(false).studentFriendly(true)
                .availableFrom(LocalDateTime.now())
                .agentId(purplebricks != null ? purplebricks.getId() : "").agentName("Purplebricks")
                .agentPhone("0333 322 5568").agentBranch("Birmingham")
                .featured(false).active(true).viewCount(0).savedCount(0)
                .listedAt(LocalDateTime.now().minusDays(7)).updatedAt(LocalDateTime.now()).build(),

            // FOR SALE – Cottage
            Property.builder()
                .title("3 bed cottage for sale").slug("3-bed-cottage-cotswolds-gl54")
                .listingType(Property.ListingType.FOR_SALE).propertyType(Property.PropertyType.COTTAGE)
                .status(Property.PropertyStatus.ACTIVE)
                .price(new BigDecimal("695000")).priceQualifier(Property.PriceQualifier.GUIDE_PRICE).currency("GBP")
                .addressLine1("Rose Cottage, High Street").town("Bourton-on-the-Water")
                .county("Gloucestershire").postcode("GL54 2AN").country("England")
                .displayAddress("High Street, Bourton-on-the-Water, Cotswolds, GL54")
                .latitude(51.8756).longitude(-1.7587)
                .bedrooms(3).bathrooms(2).receptionRooms(2).floorAreaSqFt(1480.0).floorAreaSqM(137.5)
                .epcRating(Property.EpcRating.E).councilTaxBand("E").yearBuilt(1760)
                .shortDescription("Quintessential Cotswold stone cottage with character features throughout, in the heart of this beautiful village.")
                .fullDescription("An enchanting three bedroom Cotswold stone cottage dating from circa 1760, offering a wealth of original features including exposed beams, stone fireplaces and flagstone floors. The property enjoys a delightful cottage garden to the rear and is located in the centre of one of the Cotswolds most visited villages.")
                .keyFeatures("Cotswold stone construction\nExposed beams and stone fireplaces\nFlagstone floors\nPrivate cottage garden\nVillage centre location\nFull of character")
                .thumbnailUrl("/assets/properties/cotswolds-cottage-1.jpg")
                .imageUrls(Arrays.asList("/assets/properties/cotswolds-cottage-1.jpg","/assets/properties/cotswolds-cottage-2.jpg"))
                .features(Arrays.asList("garden","period-features","beams","fireplaces","flagstone-floors"))
                .parking(false).garden(true)
                .agentId(savills != null ? savills.getId() : "").agentName("Savills")
                .agentPhone("01451 832832").agentBranch("Stow-on-the-Wold")
                .featured(true).active(true).viewCount(0).savedCount(0)
                .listedAt(LocalDateTime.now().minusDays(14)).updatedAt(LocalDateTime.now()).build()
        );

        propertyRepo.saveAll(properties);
        log.info("Seeded {} properties", properties.size());
    }
}
